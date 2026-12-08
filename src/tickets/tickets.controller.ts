import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  async findAll() {
    const tickets = await this.ticketsService.findAll();

    return {
      success: true,
      message: 'Tickets retrieved successfully',
      data: tickets,
    };
  }

  @Post()
  async createTicket(@Body() createTicketDto: CreateTicketDto) {
    const newTicket = await this.ticketsService.createTicket(createTicketDto);
    return {
      success: true,
      message: 'Ticket created successfully',
      data: newTicket,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const ticket = await this.ticketsService.findOne(id);
    return {
      success: true,
      message: 'Ticket retrieved successfully',
      data: ticket,
    };
  }

  @Patch(':id')
  async updateTicket(
    @Param('id') id: string,
    @Body() updateTicketDto: UpdateTicketDto,
  ) {
    const updatedTicket = await this.ticketsService.updateTicket(
      id,
      updateTicketDto.status,
    );
    return {
      success: true,
      message: 'Ticket updated successfully',
      data: updatedTicket,
    };
  }

  @Delete(':id')
  async deleteTicket(@Param('id') id: string) {
    await this.ticketsService.deleteTicket(id);
    
    return {
      success: true,
      message: 'Ticket deleted successfully',
    };
  }
}
