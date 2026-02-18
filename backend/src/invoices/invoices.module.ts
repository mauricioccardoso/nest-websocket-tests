import { Module } from '@nestjs/common';
import { InvoicesController } from './invoices.controller';
import { InvoicesGateway } from './invoices.gateway';
import { InvoicesService } from './invoices.service';

@Module({
  controllers: [InvoicesController],
  providers: [InvoicesService, InvoicesGateway],
})
export class InvoicesModule {}
