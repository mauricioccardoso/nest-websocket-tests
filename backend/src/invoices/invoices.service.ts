import { Injectable } from '@nestjs/common';
import { UserPayload } from '../auth/jwt.strategy';
import { InvoiceStatus } from '../generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInvoiceBody } from './dto/create-invoice.dto';
import { Invoice } from './entities/invoice.entity';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  async create(body: CreateInvoiceBody, user: UserPayload): Promise<Invoice> {
    const { amount, dueDate } = body;
    const userId = user.sub;

    const invoice = await this.prisma.invoice.create({
      data: {
        amount,
        dueDate: new Date(dueDate),
        userId,
      },
    });

    return invoice;
  }

  async findAll(page: number = 1, perPage: number = 20): Promise<Invoice[]> {
    const invoices = await this.prisma.invoice.findMany({
      take: perPage,
      skip: (page - 1) * perPage,
      orderBy: {
        dueDate: 'desc',
      },
    });

    return invoices;
  }

  async getOutstandingAmount(user: UserPayload): Promise<number> {
    const result = await this.prisma.invoice.aggregate({
      where: {
        userId: user.sub,
        status: 'PENDING',
      },
      _sum: {
        amount: true,
      },
    });

    return result._sum.amount ?? 0;
  }

  async updateInvoiceStatus(
    id: string,
    status: InvoiceStatus,
  ): Promise<Invoice> {
    const invoice = await this.prisma.invoice.update({
      where: { id },
      data: { status },
    });

    return invoice;
  }

  async findOne(id: string): Promise<Invoice | null> {
    return await this.prisma.invoice.findUnique({
      where: { id },
    });
  }

  // update(id: number, updateInvoiceDto: UpdateInvoiceDto) {
  //   return `This action updates a #${id} invoice`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} invoice`;
  // }
}
