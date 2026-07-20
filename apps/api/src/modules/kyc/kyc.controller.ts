import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { KycService } from './kyc.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { KycStep } from '@marketplace-inmobiliario/shared-types';

@UseGuards(JwtAuthGuard)
@Controller('kyc')
export class KycController {
  constructor(private readonly kycService: KycService) {}

  @Get('status')
  async getStatus(@Request() req: any) {
    return this.kycService.getUserKycStatus(req.user.id);
  }

  @Post('verify')
  async submitStep(@Request() req: any, @Body() body: { step: KycStep }) {
    return this.kycService.submitStep(req.user.id, body.step);
  }
}
