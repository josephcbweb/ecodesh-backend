import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SuperAdminService {
  constructor(private prisma: PrismaService) {}

  async findByEmail(email: string) {
    return this.prisma.superAdmin.findUnique({ where: { email } });
  }
}
