import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Patch,
  Delete,
} from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto/update-customer.dto';

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Post()
  async createCustomer(@Body() createCustomerDto: CreateCustomerDto) {
    const newCustomer =
      await this.customersService.createCustomer(createCustomerDto);

    return {
      success: true,
      message: 'Customer created successfully',
      data: newCustomer,
    };
  }

  @Get()
  async findAll() {
    const customers = await this.customersService.findAll();

    return {
      success: true,
      message: 'Customers retrieved successfully',
      data: customers,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const customer = await this.customersService.findOne(id);

    return {
      success: true,
      message: 'Customer retrieved successfully',
      data: customer,
    };
  }

  @Patch(':id')
  async updateCustomer(
    @Param('id') id: string,
    @Body() updateCustomerDto: UpdateCustomerDto,
  ) {
    const updatedCustomer = await this.customersService.updateCustomer(
      id,
      updateCustomerDto,
    );

    return {
      success: true,
      message: 'Customer updated successfully',
      data: updatedCustomer,
    };
  }

  @Delete(':id')
  async deleteCustomer(@Param('id') id: string) {
    await this.customersService.deleteCustomer(id);

    return {
      success: true,
      message: 'Customer deleted successfully',
    };
  }
}
