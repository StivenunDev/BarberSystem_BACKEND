// Importamos las herramientas de TypeORM
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

// Definimos los 3 roles que existen en el sistema
export enum UserRole {
  DUEÑO = 'dueño',              // Dueño (tú)
  RECEPCIONISTA = 'recepcionista', // Recepcionista
  BARBERO = 'barbero',            // Barbero
}

// @Entity('users') = Esta es la tabla "users" en la base de datos
@Entity('users')
export class User {
  
  // ID único que se crea automáticamente (1, 2, 3, 4...)
  @PrimaryGeneratedColumn()
  id: number;

  // Nombre de usuario (debe ser único, no puede repetirse)
  @Column({ unique: true })
  username: string;

  // Contraseña (la vamos a encriptar para seguridad)
  @Column()
  password: string;

  // Nombre completo de la persona (ej: "Juan Pérez")
  @Column()
  fullName: string;

  // Rol del usuario (dueño, recepcionista o barbero)
  @Column({
    type: 'text',
    enum: UserRole,
  })
  role: UserRole;

  // Fecha en que se creó este usuario (automática)
  @CreateDateColumn()
  createdAt: Date;
}