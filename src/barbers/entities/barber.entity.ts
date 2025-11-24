// Importamos las herramientas de TypeORM
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// @Entity('barbers') = Esta es la tabla "barbers" (barberos) en la base de datos
@Entity('barbers')
export class Barber {
  
  // ID único del barbero (1, 2, 3...)
  @PrimaryGeneratedColumn()
  id: number;

  // Nombre completo del barbero (ej: "Carlos Rodríguez")
  @Column()
  fullName: string;

  // Teléfono del barbero (opcional, puede ser null)
  @Column({ nullable: true })
  phone: string;

  // Indica si el barbero está activo (true) o inactivo (false)
  // Si lo despides o renuncia, lo pones en false en lugar de eliminarlo
  @Column({ default: true })
  isActive: boolean;

  // Fecha en que se registró este barbero
  @CreateDateColumn()
  createdAt: Date;

  // Fecha de la última actualización de este barbero
  @UpdateDateColumn()
  updatedAt: Date;
}