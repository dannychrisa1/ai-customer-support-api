import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCustomerPreferenceDto{
    @IsString()
    @IsNotEmpty()
    category: string;

    @IsString()
    @IsNotEmpty()
    value: string;
}