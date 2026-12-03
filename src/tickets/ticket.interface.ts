export type TicketStatus = 'pending' | 'in_progress' | 'resolved';

export interface Ticket {
    id:string;
    customerName:string;
    description:string;
    priority:'low' | 'medium' | 'high';
    status:TicketStatus;
}