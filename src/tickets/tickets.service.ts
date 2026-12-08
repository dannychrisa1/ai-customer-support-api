import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { TicketStatus } from './ticket.interface';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  async createTicket(createTicketDto: CreateTicketDto) {
    return this.prisma.ticket.create({
      data: {
        customerName: createTicketDto.customerName,
        description: createTicketDto.description,
        priority: createTicketDto.priority,
      },
    });
  }

  async findAll() {
    return this.prisma.ticket.findMany();
  }

  async findOne(id: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id },
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }

    return ticket;
  }

  async updateTicket(id: string, status: TicketStatus) {
    await this.findOne(id);

    return this.prisma.ticket.update({
      where: { id },
      data: { status },
    });
  }

  async deleteTicket(id: string) {
    await this.findOne(id);

    await this.prisma.ticket.delete({
      where: { id },
    });
  }
}
