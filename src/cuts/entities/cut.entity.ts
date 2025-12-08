import { Entity, Column, PrimaryGeneratedColumn, 
  CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Barber } from '../../barbers/entities/barber.entity';
import { Service } from '../../services/entities/service.entity';

export enum PaymentMethod {
  CASH = 'efectivo',
  YAPE = 'yape',
  PLIN = 'plin',
  CARD = 'tarjeta',
  TRANSFER = 'transferencia',
}

@Entity('cuts')
export class Cut {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Barber, { eager: true })
  @JoinColumn({ name: 'barberId' })
  barber: Barber;

  @Column()
  barberId: number;

  @ManyToOne(() => Service, { eager: true })
  @JoinColumn({ name: 'serviceId' })
  service: Service;

  @Column()
  serviceId: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({
    type: 'text',
    enum: PaymentMethod,
  })
  paymentMethod: PaymentMethod;

  @CreateDateColumn()
  createdAt: Date;
}