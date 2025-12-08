
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Cut } from '../cuts/entities/cut.entity';
@Injectable()
export class ReportsService {
  
  constructor(
    @InjectRepository(Cut)
    private cutsRepository: Repository<Cut>,
  ) {}

  async getDailyReport() {
    const today = new Date();
    today.setHours(0, 0, 0, 0); 
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Obtenemos todos los cortes de hoy
    const cuts = await this.cutsRepository.find({
      where: {
        createdAt: Between(today, tomorrow),
      },
      relations: ['barber', 'service'],
    });

    // Calculamos los totales
    return this.calculateReport(cuts, 'Reporte del Día');
  }


  async getWeeklyReport() {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    weekAgo.setHours(0, 0, 0, 0);

    const now = new Date();

    const cuts = await this.cutsRepository.find({
      where: {
        createdAt: Between(weekAgo, now),
      },
      relations: ['barber', 'service'],
    });

    return this.calculateReport(cuts, 'Reporte de la Semana');
  }


  async getMonthlyReport() {
    // Obtenemos el primer día del mes actual
    const firstDayOfMonth = new Date();
    firstDayOfMonth.setDate(1);
    firstDayOfMonth.setHours(0, 0, 0, 0);

    const now = new Date();

    // Obtenemos todos los cortes del mes actual
    const cuts = await this.cutsRepository.find({
      where: {
        createdAt: Between(firstDayOfMonth, now),
      },
      relations: ['barber', 'service'],
    });

    return this.calculateReport(cuts, 'Reporte del Mes');
  }

  
  private calculateReport(cuts: Cut[], reportTitle: string) {
    // Total general de ventas
    const totalSales = cuts.reduce((sum, cut) => sum + Number(cut.price), 0);

    // Total por método de pago
    const paymentMethods = {
      efectivo: 0,
      yape: 0,
      plin: 0,
      tarjeta: 0,
      transferencia: 0,
    };

    cuts.forEach(cut => {
      paymentMethods[cut.paymentMethod] += Number(cut.price);
    });

    // Ganancias por barbero (agrupadas)
    const barberEarnings = {};
    cuts.forEach(cut => {
      const barberName = cut.barber.fullName;
      if (!barberEarnings[barberName]) {
        barberEarnings[barberName] = {
          totalCuts: 0,
          totalEarned: 0,
          barberShare: 0, 
          ownerShare: 0, 
        };
      }

      const cutPrice = Number(cut.price);
      barberEarnings[barberName].totalCuts += 1;
      barberEarnings[barberName].totalEarned += cutPrice;
      barberEarnings[barberName].barberShare += cutPrice / 2; 
      barberEarnings[barberName].ownerShare += cutPrice / 2; 
    });

    const ownerTotalShare = totalSales / 2;

    return {
      title: reportTitle,
      period: {
        from: cuts.length > 0 ? cuts[cuts.length - 1].createdAt : null,
        to: cuts.length > 0 ? cuts[0].createdAt : null,
      },
      summary: {
        totalCuts: cuts.length,
        totalSales: totalSales.toFixed(2),
        ownerTotalShare: ownerTotalShare.toFixed(2), // Tu ganancia total
      },
      paymentMethods: {
        efectivo: paymentMethods.efectivo.toFixed(2),
        yape: paymentMethods.yape.toFixed(2),
        plin: paymentMethods.plin.toFixed(2),
        tarjeta: paymentMethods.tarjeta.toFixed(2),
        transferencia: paymentMethods.transferencia.toFixed(2),
      },
      barberEarnings: Object.keys(barberEarnings).map(barberName => ({
        barber: barberName,
        totalCuts: barberEarnings[barberName].totalCuts,
        totalEarned: barberEarnings[barberName].totalEarned.toFixed(2),
        barberShare: barberEarnings[barberName].barberShare.toFixed(2), 
        ownerShare: barberEarnings[barberName].ownerShare.toFixed(2),   
      })),
    };
  }
}
