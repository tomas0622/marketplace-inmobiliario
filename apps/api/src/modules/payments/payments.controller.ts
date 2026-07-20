import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-link')
  async createPaymentLink(
    @Body()
    body: {
      amount: number;
      description: string;
      userId: string;
      propertyId?: string;
      type: 'publicacion' | 'suscripcion';
    },
  ) {
    return this.paymentsService.createPaymentLink(body);
  }

  @HttpCode(HttpStatus.OK)
  @Post('webhook/wompi')
  async handleWompiWebhook(@Body() body: any) {
    await this.paymentsService.handleWompiWebhook(body);
    return { received: true };
  }
}
