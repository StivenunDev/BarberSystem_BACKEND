// Importamos las herramientas de TypeORM
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// @Entity('services') = Esta es la tabla "services" (servicios) en la base de datos
@Entity('services')
export class Service {
  
  // ID único del servicio (1, 2, 3...)
  @PrimaryGeneratedColumn()
  id: number;

  // Nombre del servicio (ej: "Corte clásico", "Barba", etc.)
  @Column()
  name: string;

  // Precio del servicio (ej: 25, 30, 15)
  // type: 'decimal' = permite decimales como 25.50
  // precision: 10 = máximo 10 dígitos en total
  // scale: 2 = 2 decimales después del punto (25.50)
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  // Descripción del servicio (opcional)
  // Ej: "Incluye lavado y secado"
  @Column({ nullable: true })
  description: string;

  // Indica si el servicio está disponible (true) o no (false)
  // Si dejas de ofrecer un servicio, lo pones en false
  @Column({ default: true })
  isActive: boolean;

  // Fecha en que se creó este servicio
  @CreateDateColumn()
  createdAt: Date;

  // Fecha de la última actualización (ej: cambio de precio)
  @UpdateDateColumn()
  updatedAt: Date;
}