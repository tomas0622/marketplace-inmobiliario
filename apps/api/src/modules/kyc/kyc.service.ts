import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { KycVerification } from './entities/kyc-verification.entity';
import { KycStep, KycStatus } from '@marketplace-inmobiliario/shared-types';

@Injectable()
export class KycService {
  constructor(
    @InjectRepository(KycVerification)
    private kycRepository: Repository<KycVerification>,
  ) {}

  async submitStep(userId: string, step: KycStep): Promise<KycVerification> {
    // Verificar si ya completó este paso (opcional, en el mock simulamos que siempre se procesa de nuevo o se crea uno nuevo)
    const verification = this.kycRepository.create({
      user: { id: userId },
      step,
      status: KycStatus.APPROVED, // MOCK: Auto-aprobamos instantáneamente
      provider_reference: `mock_truora_${Date.now()}`,
      verified_at: new Date(),
    });

    return this.kycRepository.save(verification);
  }

  async getUserKycStatus(userId: string): Promise<KycVerification[]> {
    return this.kycRepository.find({
      where: { user: { id: userId } },
      order: { created_at: 'DESC' },
    });
  }
}
