// Importamos las herramientas de TypeORM
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Barber } from '../../barbers/entities/barber.entity';
import { Service } from '../../services/entities/service.entity';

// Definimos los métodos de pago disponibles
export enum PaymentMethod {
  CASH = 'efectivo',           // Efectivo
  YAPE = 'yape',              // Yape
  PLIN = 'plin',              // Plin
  CARD = 'tarjeta',           // Tarjeta
  TRANSFER = 'transferencia', // Transferencia bancaria
}

// @Entity('cuts') = Esta es la tabla "cuts" (cortes) en la base de datos
@Entity('cuts')
export class Cut {
  
  // ID único del corte (1, 2, 3...)
  @PrimaryGeneratedColumn()
  id: number;

  // Relación: Este corte pertenece a UN barbero
  // ManyToOne = Muchos cortes pueden ser de un mismo barbero
  @ManyToOne(() => Barber, { eager: true })
  @JoinColumn({ name: 'barberId' })
  barber: Barber;

  // ID del barbero (se guarda automáticamente)
  @Column()
  barberId: number;

  // Relación: Este corte es de UN servicio
  // ManyToOne = Muchos cortes pueden ser del mismo servicio
  @ManyToOne(() => Service, { eager: true })
  @JoinColumn({ name: 'serviceId' })
  service: Service;

  // ID del servicio (se guarda automáticamente)
  @Column()
  serviceId: number;

  // Precio que se cobró por este corte
  // Guardamos el precio aquí por si después cambia el precio del servicio
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  // Método de pago usado (Efectivo, Yape, Plin, Tarjeta, Transferencia)
  @Column({
    type: 'text',
    enum: PaymentMethod,
  })
  paymentMethod: PaymentMethod;

  // Fecha y hora exacta en que se registró este corte
  @CreateDateColumn()
  createdAt: Date;
}