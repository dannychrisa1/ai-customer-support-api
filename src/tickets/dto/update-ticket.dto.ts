import { IsIn, IsDefined, IsNotEmpty } from 'class-validator';
 
export class UpdateTicketDto {

    @IsDefined()
    @IsNotEmpty()
    @IsIn(['pending', 'in_progress', 'resolved'])
    status!: 'pending' | 'in_progress' | 'resolved';
}