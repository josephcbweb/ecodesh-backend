import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ComplaintsModule } from './complaints/complaints.module';
import { UserService } from './user/user.service';
import { SuperAdminService } from './super_admin/super_admin.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ComplaintsService } from './complaints/complaints.service';

@Module({
  imports: [ComplaintsModule, PrismaModule, AuthModule, UserModule],
  controllers: [AppController],
  providers: [AppService, UserService, SuperAdminService],
})
export class AppModule {}
