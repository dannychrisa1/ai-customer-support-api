import { PartialType } from '@nestjs/mapped-types';
import { CreateCustomerPreferenceDto } from './create-customer-preference.dto';

export class UpdateCustomerPreferenceDto extends PartialType(
    CreateCustomerPreferenceDto
) {}