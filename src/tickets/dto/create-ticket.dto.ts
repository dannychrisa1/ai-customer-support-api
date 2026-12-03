import { IsString, IsNotEmpty, MaxLength, IsIn } from 'class-validator';

export class CreateTicketDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    customerName!:string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(1000)
    description!:string;

    @IsIn(['low', 'medium', 'high'], {
        message:'Please select a valid ticket priority',
    })
    priority!: 'low' | 'medium' | 'high';
}