import {
  Body,
  ConsoleLogger,
  Controller,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateComplaintDto } from './dto/create-complaint.dto';
import { ComplaintsService } from './complaints.service';

@Controller('complaints')
export class ComplaintsController {
  constructor(
    private prisma: PrismaService,
    private complaintsService: ComplaintsService,
  ) {}

  @Post('create')
  async createComplaint(@Body() createComplaintDto: CreateComplaintDto) {
    return await this.complaintsService.createComplaint(createComplaintDto);
  }

  @Get('findall')
  async findAllComplaints() {
    return this.complaintsService.findAllComplaints();
  }

  @Get('findAllWeb')
  async finalAllWeb() {
    return await this.complaintsService.getComplaintsFormatted();
  }

  @Get('findById/:id')
  async finalById(@Param('id') id: string) {
    console.log(id);
    return await this.complaintsService.findById(id);
  }

  @Patch(':id/upvote')
  async upvoteComplaint(@Param('id') id: string) {
    return this.complaintsService.upvoteComplaint(id);
  }

  @Patch(':id/downvote')
  async downvoteComplaint(@Param('id') id: string) {
    return this.complaintsService.downvoteComplaint(id);
  }
}
