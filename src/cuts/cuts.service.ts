
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { CreateCutDto } from './dto/create-cut.dto';
import { UpdateCutDto } from './dto/update-cut.dto';
import { Cut } from './entities/cut.entity';
import { BarbersService } from '../barbers/barbers.service';
import { ServicesService } from '../services/services.service';


@Injectable()
export class CutsService {
  
  constructor(
    @InjectRepository(Cut)
    private cutsRepository: Repository<Cut>,
    private barbersService: BarbersService,
    private servicesService: ServicesService,
  ) {}

  async create(createCutDto: CreateCutDto): Promise<Cut> {
    const barber = await this.barbersService.findOne(createCutDto.barberId);
    if (!barber.isActive) {
      throw new BadRequestException('El barbero seleccionado no está activo');
    }

    const service = await this.servicesService.findOne(createCutDto.serviceId);
    if (!service.isActive) {
      throw new BadRequestException('El servicio seleccionado no está disponible');
    }

    const cut = this.cutsRepository.create({
      barberId: createCutDto.barberId,
      serviceId: createCutDto.serviceId,
      price: createCutDto.price || service.price, // Si no viene precio, usa el del servicio
      paymentMethod: createCutDto.paymentMethod,
    });


    return await this.cutsRepository.save(cut);
  }

  async findAll(): Promise<Cut[]> {
    return await this.cutsRepository.find({
      order: { createdAt: 'DESC' },
      relations: ['barber', 'service'], 
    });
  }

  async findToday(): Promise<Cut[]> {
    // Obtenemos la fecha de hoy (inicio y fin del día)
    const today = new Date();
    today.setHours(0, 0, 0, 0); 
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1); 

    // Buscamos cortes entre hoy 00:00:00 y mañana 00:00:00
    return await this.cutsRepository.find({
      where: {
        createdAt: Between(today, tomorrow),
      },
      order: { createdAt: 'DESC' },
      relations: ['barber', 'service'],
    });
  }

  async findOne(id: number): Promise<Cut> {
    const cut = await this.cutsRepository.findOne({
      where: { id },
      relations: ['barber', 'service'],
    });

    if (!cut) {
      throw new NotFoundException(`Corte con ID ${id} no encontrado`);
    }

    return cut;
  }

  async update(id: number, updateCutDto: UpdateCutDto): Promise<Cut> {
    const cut = await this.findOne(id);

    if (updateCutDto.barberId) {
      await this.barbersService.findOne(updateCutDto.barberId);
    }

    if (updateCutDto.serviceId) {
      await this.servicesService.findOne(updateCutDto.serviceId);
    }

    // Actualizamos los campos
    Object.assign(cut, updateCutDto);

    return await this.cutsRepository.save(cut);
  }

  async remove(id: number): Promise<void> {
    const cut = await this.findOne(id);
    await this.cutsRepository.remove(cut);
  }
}