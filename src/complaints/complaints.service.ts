import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateComplaintDto } from './dto/create-complaint.dto';

@Injectable()
export class ComplaintsService {
  constructor(private prisma: PrismaService) {}

  async createComplaint(createComplaintDto: CreateComplaintDto) {
    return this.prisma.complaint.create({
      data: {
        title: createComplaintDto.title,
        description: createComplaintDto.description,
        location: createComplaintDto.location,
        category: createComplaintDto.category,
        imageUrls: createComplaintDto.imageUrls,
        latitude: createComplaintDto.latitude,
        longitude: createComplaintDto.longitude,
        userId: createComplaintDto.userId,
      },
    });
  }

  async findAllComplaints() {
    return this.prisma.complaint.findMany();
  }
  async upvoteComplaint(id: string) {
    const complaint = await this.prisma.complaint.findUnique({ where: { id } });
    if (!complaint) {
      throw new NotFoundException('Complaint not found');
    }
    return this.prisma.complaint.update({
      where: { id },
      data: { upvotes: { increment: 1 } },
    });
  }

  async getComplaintsFormatted() {
    const complaintsData = await this.findAllComplaints();
    const formattedComplaints = complaintsData.map((complaint) => {
      return {
        id: complaint.id.toString(), // Convert number to string as per Prisma schema
        title: complaint.title,
        description: complaint.description,
        location: complaint.location, // Map location object to a single string
        category: complaint.category,
        latitude: complaint.latitude,
        longitude: complaint.longitude,
        status: complaint.status.toLowerCase(), // Ensure status is lowercase if needed
        // Placeholder values for fields not in the mock data
        imageUrls: [],
        upvotes: 0,
        downvotes: 0,
        userId: complaint.userId, // A placeholder since 'submittedBy' doesn't have a userId
        // The `user` relation will not be included in a flat mapping
        createdAt: new Date(complaint.createdAt),
        updatedAt: new Date(complaint.updatedAt), // Using the same date for simplicity
      }; // Cast as Complaint to satisfy the return type
    });

    return formattedComplaints;
  }

  async findById(id: string) {
    const post = await this.prisma.complaint.findUnique({ where: { id: id } });
    return post;
  }
  async downvoteComplaint(id: string) {
    const complaint = await this.prisma.complaint.findUnique({ where: { id } });
    if (!complaint) {
      throw new NotFoundException('Complaint not found');
    }
    return this.prisma.complaint.update({
      where: { id },
      data: { downvotes: { increment: 1 } },
    });
  }
}
