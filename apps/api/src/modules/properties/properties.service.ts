import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from './entities/property.entity';
import { PropertyStatus } from '@marketplace-inmobiliario/shared-types';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private propertiesRepository: Repository<Property>,
  ) {}

  async create(ownerId: string, data: any): Promise<Property> {
    // Generar coordenadas mockeadas para el MVP basadas en la ciudad (o usar las enviadas)
    let lat = data.lat ? Number(data.lat) : 6.2442 + (Math.random() - 0.5) * 0.1; // Medellín aprox
    let lng = data.lng ? Number(data.lng) : -75.5812 + (Math.random() - 0.5) * 0.1;

    if (data.city && data.city.toLowerCase().includes('bogota')) {
      lat = 4.711 + (Math.random() - 0.5) * 0.1;
      lng = -74.0721 + (Math.random() - 0.5) * 0.1;
    } else if (data.city && data.city.toLowerCase().includes('rionegro')) {
      lat = 6.1551 + (Math.random() - 0.5) * 0.05;
      lng = -75.3737 + (Math.random() - 0.5) * 0.05;
    }

    const location = {
      type: 'Point',
      coordinates: [lng, lat], // GeoJSON requires [longitude, latitude]
    };

    const payload: Partial<Property> = {
      ...data,
      owner_id: ownerId,
      location,
      images: data.images || [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      ],
      status: PropertyStatus.PUBLISHED, // MOCK: Auto-publicar en MVP
    };

    const property = this.propertiesRepository.create(
      payload as import('typeorm').DeepPartial<Property>,
    );
    return this.propertiesRepository.save(property);
  }

  async findAll(query: any = {}): Promise<Property[]> {
    const qb = this.propertiesRepository
      .createQueryBuilder('property')
      .leftJoinAndSelect('property.owner', 'owner')
      .where('property.status = :status', { status: PropertyStatus.PUBLISHED });

    if (query.city && query.city !== 'todas') {
      // Búsqueda insensible a mayúsculas/minúsculas usando ILIKE en Postgres (o LIKE en sqlite)
      qb.andWhere(
        '(LOWER(property.city) LIKE LOWER(:city) OR LOWER(property.title) LIKE LOWER(:city) OR LOWER(property.neighborhood) LIKE LOWER(:city))',
        { city: `%${query.city}%` },
      );
    }

    if (query.type) {
      qb.andWhere('property.type = :type', { type: query.type });
    }

    if (query.transaction_type) {
      qb.andWhere('property.transaction_type = :transactionType', {
        transactionType: query.transaction_type,
      });
    }

    if (query.min_price) {
      qb.andWhere('property.price >= :minPrice', { minPrice: query.min_price });
    }

    if (query.max_price) {
      qb.andWhere('property.price <= :maxPrice', { maxPrice: query.max_price });
    }

    if (query.bedrooms) {
      qb.andWhere('property.bedrooms >= :bedrooms', { bedrooms: query.bedrooms });
    }

    qb.orderBy('property.created_at', 'DESC');

    return qb.getMany();
  }

  async findOne(id: string): Promise<Property> {
    const property = await this.propertiesRepository.findOne({
      where: { id },
      relations: ['owner'],
    });
    if (!property) {
      throw new NotFoundException('Propiedad no encontrada');
    }
    return property;
  }
}
