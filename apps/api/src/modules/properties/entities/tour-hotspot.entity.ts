import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { TourScene } from './tour-scene.entity';

/**
 * TourHotspot — Punto clicable que conecta dos escenas del tour 360°.
 * yaw y pitch son las coordenadas angulares dentro de la foto esférica
 * donde se muestra el hotspot.
 */
@Entity('tour_hotspots')
export class TourHotspot {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  from_scene_id: string;

  @ManyToOne(() => TourScene, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'from_scene_id' })
  from_scene: TourScene;

  @Column({ type: 'uuid' })
  to_scene_id: string;

  @ManyToOne(() => TourScene, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'to_scene_id' })
  to_scene: TourScene;

  /** Ángulo horizontal (izquierda/derecha) donde se muestra el hotspot */
  @Column({ type: 'float' })
  yaw: number;

  /** Ángulo vertical (arriba/abajo) donde se muestra el hotspot */
  @Column({ type: 'float' })
  pitch: number;
}
