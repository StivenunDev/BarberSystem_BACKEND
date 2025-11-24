// Importamos los decoradores de NestJS
import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';

// @Controller('reports') = Todas las rutas empiezan con /reports
@Controller('reports')
export class ReportsController {
  
  // Inyectamos el servicio de reports
  constructor(private readonly reportsService: ReportsService) {}

  // GET /reports/daily - Reporte del día
  // Cuánto ganaste hoy, cuántos cortes hubo, etc.
  @Get('daily')
  getDailyReport() {
    return this.reportsService.getDailyReport();
  }

  // GET /reports/weekly - Reporte de la semana
  // Últimos 7 días de actividad
  @Get('weekly')
  getWeeklyReport() {
    return this.reportsService.getWeeklyReport();
  }

  // GET /reports/monthly - Reporte del mes
  // Todo lo que ha pasado en el mes actual
  @Get('monthly')
  getMonthlyReport() {
    return this.reportsService.getMonthlyReport();
  }
}