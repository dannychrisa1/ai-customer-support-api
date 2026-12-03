import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { Ticket, TicketStatus } from './ticket.interface';

@Injectable()
export class TicketsService {
    private tickets: Ticket[] = [];

    createTicket(createTicketDto: CreateTicketDto): Ticket {
       const ticket:Ticket = {
            id:randomUUID(),
            customerName:createTicketDto.customerName,
            description:createTicketDto.description,
            priority:createTicketDto.priority,
            status:'pending',
       }
       
        this.tickets.push(ticket);
        return ticket;
    }

    findAll(): Ticket[] {
        return this.tickets;
    }

    findOne(id: string): Ticket  {
        const ticket = this.tickets.find((ticket) => ticket.id === id);
        
        if(!ticket) {
            throw new NotFoundException(`Ticket with ID ${id} not found`);
        }

        return ticket;
    }

    updateTicket(id: string, status: TicketStatus): Ticket {
        const ticket = this.findOne(id);

        ticket.status = status;

        return ticket;
    }

    deleteTicket(id:string) : void{
        const index = this.tickets.findIndex((ticket) => ticket.id === id);

        if (index === -1){
            throw new NotFoundException(`Ticket with ID ${id} not found`);
        }

        this.tickets.splice(index, 1);

        
    }
}

