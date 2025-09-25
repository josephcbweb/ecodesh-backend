import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMapDto } from './dto/create-map.dto';

@Injectable()
export class MapService {
  constructor(private prisma: PrismaService) {}

  async createMap(data: CreateMapDto) {
    return this.prisma.map.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.map.findMany();
  }

  async findById(id: string) {
    return this.prisma.map.findUnique({
      where: { id },
    });
  }
}