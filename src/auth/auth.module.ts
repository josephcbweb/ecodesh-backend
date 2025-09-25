import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { CommonModule } from 'src/common/common.module';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtService } from '@nestjs/jwt';
import { UserModule } from 'src/user/user.module';
import { UserService } from 'src/user/user.service';
import { SuperAdminService } from 'src/super_admin/super_admin.service';

@Module({
  imports: [CommonModule, PrismaModule],
  providers: [AuthService, JwtService, UserService, SuperAdminService],
  controllers: [AuthController],
  exports: [JwtService],
})
export class AuthModule {}
