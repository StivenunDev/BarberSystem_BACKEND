import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBarberDto } from './dto/create-barber.dto';
import { UpdateBarberDto } from './dto/update-barber.dto';
import { Barber } from './entities/barber.entity';

@Injectable()
export class BarbersService {
  
  constructor(
    @InjectRepository(Barber)
    private barbersRepository: Repository<Barber>,
  ) {}

  async create(createBarberDto: CreateBarberDto): Promise<Barber> {
    const barber = this.barbersRepository.create(createBarberDto);
    
    return await this.barbersRepository.save(barber);
  }

  async findAll(): Promise<Barber[]> {
    return await this.barbersRepository.find({
      order: { fullName: 'ASC' }, 
    });
  }

  async findActive(): Promise<Barber[]> {
    return await this.barbersRepository.find({
      where: { isActive: true },
      order: { fullName: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Barber> {
    // Buscamos el barbero por ID
    const barber = await this.barbersRepository.findOne({
      where: { id },
    });

    if (!barber) {
      throw new NotFoundException(`Barbero con ID ${id} no encontrado`);
    }

    return barber;
  }

  async update(id: number, updateBarberDto: UpdateBarberDto): Promise<Barber> {
    const barber = await this.findOne(id);

    Object.assign(barber, updateBarberDto);

    return await this.barbersRepository.save(barber);
  }

  async remove(id: number): Promise<void> {
    // Buscamos el barbero
    const barber = await this.findOne(id);

    barber.isActive = false;

    // Guardamos el cambio
    await this.barbersRepository.save(barber);
  }
}