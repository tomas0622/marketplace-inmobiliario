import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from './entities/lead.entity';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(Lead)
    private leadsRepository: Repository<Lead>,
  ) {}

  async create(
    propertyId: string,
    buyerId: string | null,
    contactMethod: string = 'whatsapp',
  ): Promise<Lead> {
    const lead = this.leadsRepository.create({
      property: { id: propertyId },
      buyer: buyerId ? { id: buyerId } : null,
      contact_method: contactMethod,
    });
    return this.leadsRepository.save(lead);
  }
}
