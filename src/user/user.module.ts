import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  exports: [UserModule],
  imports: [PrismaModule],
})
export class UserModule {}
