import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CustomerPreferencesService } from './customer-preferences.service';
import { CreateCustomerPreferenceDto } from './dto/create-customer-preference.dto';
import { UpdateCustomerPreferenceDto } from './dto/update-customer-preference.dto';

@Controller('customers/:customerId/preferences')
export class CustomerPreferencesController {
  constructor(
    private readonly customerPreferencesService: CustomerPreferencesService,
  ) {}

  @Post()
  async createPreference(
    @Param('customerId', ParseUUIDPipe) customerId: string,
    @Body() createCustomerPreferenceDto: CreateCustomerPreferenceDto,
  ) {
    const preference = await this.customerPreferencesService.createPreference(
      customerId,
      createCustomerPreferenceDto,
    );

    return {
      success: true,
      message: 'Customer preference created successfully',
      data: preference,
    };
  }

  @Get()
  async findCustomerPreferences(@Param('customerId', ParseUUIDPipe) customerId: string) {
    const preferences =
      await this.customerPreferencesService.findCustomerPreferences(customerId);

    return {
      success: true,
      message: 'Customer preferences retrieved successfully',
      data: preferences,
    };
  }

  @Patch(':id')
  async updatePreference(
    @Param('customerId', ParseUUIDPipe) customerId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateCustomerPreferenceDto: UpdateCustomerPreferenceDto,
  ) {
    const preference = await this.customerPreferencesService.updatePreference(
      customerId,
      id,
      updateCustomerPreferenceDto,
    );

    return {
      success: true,
      message: 'Customer preference updated successfully',
      data: preference,
    };
  }

  @Delete(':id')
  async deletePreference(
    @Param('customerId', ParseUUIDPipe) customerId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    const preference = await this.customerPreferencesService.deletePreference(
      customerId,
      id,
    );

    return {
      success: true,
      message: 'Customer preference deleted successfully',
      data: preference,
    };
  }
}
