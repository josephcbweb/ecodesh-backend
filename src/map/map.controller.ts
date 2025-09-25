import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MapService } from './map.service';
import { CreateMapDto } from './dto/create-map.dto';

@Controller('map')
export class MapController {
  constructor(private readonly mapService: MapService) {}

  @Post('create')
  async create(@Body() createMapDto: CreateMapDto) {
    return this.mapService.createMap(createMapDto);
  }

  @Get('findall')
  async findAll() {
    return this.mapService.findAll();
  }

  @Get('findById/:id')
  async findById(@Param('id') id: string) {
    return this.mapService.findById(id);
  }
}