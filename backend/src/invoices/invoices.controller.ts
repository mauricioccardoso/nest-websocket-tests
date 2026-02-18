import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { UserPayload } from '../auth/jwt.strategy';
import {
  bodyValidationPipe,
  type CreateInvoiceBody,
} from './dto/create-invoice.dto';
import {
  type PageQueryParam,
  queryValidationPipe,
} from './dto/find-all-invoices.dto';
import { InvoicesService } from './invoices.service';

@Controller('invoices')
@UseGuards(JwtAuthGuard)
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Post()
  create(
    @Body(bodyValidationPipe) body: CreateInvoiceBody,
    @CurrentUser() user: UserPayload,
  ) {
    const invoice = this.invoicesService.create(body, user);

    return { invoice };
  }

  @Get()
  findAll(@Query('page', queryValidationPipe) page: PageQueryParam) {
    const invoices = this.invoicesService.findAll(page);

    return { invoices };
  }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.invoicesService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateInvoiceDto: UpdateInvoiceDto) {
  //   return this.invoicesService.update(+id, updateInvoiceDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.invoicesService.remove(+id);
  // }
}
