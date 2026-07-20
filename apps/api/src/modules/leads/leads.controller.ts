import { Controller, Post, Body } from '@nestjs/common';
import { LeadsService } from './leads.service';

@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  async create(@Body() body: { propertyId: string; buyerId?: string; contactMethod?: string }) {
    // Si queremos obligar a que el comprador esté logueado, usaríamos @UseGuards(JwtAuthGuard)
    // Para el MVP B2C permitiremos leads "anónimos" y también leads logueados (opcional)
    return this.leadsService.create(body.propertyId, body.buyerId || null, body.contactMethod);
  }
}
