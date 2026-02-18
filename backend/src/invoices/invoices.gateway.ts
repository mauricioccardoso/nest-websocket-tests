import {
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  WsException,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { UserPayload } from '../auth/jwt.strategy';
import { InvoiceStatus } from '../generated/prisma/enums';
import type { CreateInvoiceBody } from './dto/create-invoice.dto';
import type { PayInvoiceBody } from './dto/pay-invoice.dto';
import { InvoicesService } from './invoices.service';
import type { AuthenticatedSocket } from './types/authenticated-socket';

@WebSocketGateway({ cors: { origin: '*' } })
export class InvoicesGateway {
  constructor(private invoicesService: InvoicesService) {}

  @WebSocketServer()
  socket!: Socket;

  // Retorna a lista de faturas para os usuários conectados
  async getInvoices() {
    const invoices = await this.invoicesService.findAll(1, 1000000);

    this.socket.emit('invoicesUpdated', {
      invoices,
    });
  }

  // Cria uma nova fatura, retorna a fatura criada, retorna o valor atualizado do total das faturas pendentes
  @SubscribeMessage('createInvoice')
  async createInvoice(client: AuthenticatedSocket, payload: CreateInvoiceBody) {
    const user: UserPayload = client.user;

    const invoice = await this.invoicesService.create(payload, user);

    const outstandingAmount =
      await this.invoicesService.getOutstandingAmount(user);

    client.emit('invoiceOutstandingAmountUpdated', { outstandingAmount });

    this.getInvoices();

    return { invoice };
  }

  // Marca uma fatura como paga, retorna o valor atualizado do total das faturas pendentes
  @SubscribeMessage('payInvoice')
  async payInvoice(client: AuthenticatedSocket, payload: PayInvoiceBody) {
    const user = client.user;
    const { id } = payload;

    let invoice = await this.invoicesService.findOne(id);

    if (!invoice) {
      throw new WsException('Invoice not found');
    }

    if (invoice.amount !== payload.amount) {
      throw new WsException('Invalid amount');
    }

    invoice = await this.invoicesService.updateInvoiceStatus(
      id,
      InvoiceStatus.PAID,
    );

    const outstandingAmount =
      await this.invoicesService.getOutstandingAmount(user);

    client.emit('invoiceOutstandingAmountUpdated', { outstandingAmount });

    return { invoice };
  }

  // Retorna o valor total das faturas pendentes para o usuário autenticado
  @SubscribeMessage('getInvoiceOutstandingAmount')
  async getOutstandingAmount(client: AuthenticatedSocket) {
    const user: UserPayload = client.user;

    const outstandingAmount =
      await this.invoicesService.getOutstandingAmount(user);

    return { outstandingAmount };
  }
}
