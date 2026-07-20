import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertiesController } from './properties.controller';
import { PropertiesService } from './properties.service';
import { Property } from './entities/property.entity';
import { PropertyImage } from './entities/property-image.entity';
import { TourScene } from './entities/tour-scene.entity';
import { TourHotspot } from './entities/tour-hotspot.entity';
import { PropertyPoi } from './entities/property-poi.entity';
import { PropertyView } from './entities/property-view.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Property,
      PropertyImage,
      TourScene,
      TourHotspot,
      PropertyPoi,
      PropertyView,
    ]),
  ],
  controllers: [PropertiesController],
  providers: [PropertiesService],
  exports: [PropertiesService],
})
export class PropertiesModule {}
