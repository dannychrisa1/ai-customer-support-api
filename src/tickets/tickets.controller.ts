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
  findAll() {
    const tickets = this.ticketsService.findAll();

    return {
      success: true,
      message: 'Tickets retrieved successfully',
      data: tickets,
    };
  }

  @Post()
  createTicket(@Body() createTicketDto: CreateTicketDto) {
    const newTicket = this.ticketsService.createTicket(createTicketDto);
    return {
      success: true,
      message: 'Ticket created successfully',
      data: newTicket,
    };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const ticket = this.ticketsService.findOne(id);
    return {
      success: true,
      message: 'Ticket retrieved successfully',
      data: ticket,
    };
  }

  @Patch(':id')
  updateTicket(
    @Param('id') id: string,
    @Body() updateTicketDto: UpdateTicketDto,
  ) {
    const updatedTicket = this.ticketsService.updateTicket(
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
  deleteTicket(@Param('id') id: string) {
    this.ticketsService.deleteTicket(id);
    
    return {
      success: true,
      message: 'Ticket deleted successfully',
    };
  }
}
