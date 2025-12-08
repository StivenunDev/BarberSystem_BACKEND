import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { CutsService } from './cuts.service';
import { CreateCutDto } from './dto/create-cut.dto';
import { UpdateCutDto } from './dto/update-cut.dto';

@Controller('cuts')
export class CutsController {
  constructor(private readonly cutsService: CutsService) {}

  @Post()
  create(@Body() createCutDto: CreateCutDto) {
    return this.cutsService.create(createCutDto);
  }

  @Get()
  findAll() {
    return this.cutsService.findAll();
  }

  @Get('today')
  findToday() {
    return this.cutsService.findToday();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cutsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCutDto: UpdateCutDto,
  ) {
    return this.cutsService.update(id, updateCutDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.cutsService.remove(id);
  }
}