import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto/update-customer.dto';

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  async createCustomer(createCustomerDto: CreateCustomerDto) {
    return this.prisma.customer.create({
      data: {
        fullName: createCustomerDto.fullName,
        phone: createCustomerDto.phone,
        email: createCustomerDto.email,
      },
    });
  }

  async findAll() {
    return this.prisma.customer.findMany();
  }

  async findOne(id: string) {
    const customer = await this.prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new NotFoundException(`Customer with ID ${id} not found`);
    }

    return customer;
  }

  async updateCustomer(id: string, updateCustomerDto: UpdateCustomerDto) {
    await this.findOne(id);

    return this.prisma.customer.update({
      where: { id },
      data: {
        fullName: updateCustomerDto.fullName,
        phone: updateCustomerDto.phone,
        email: updateCustomerDto.email,
      },
    });
  }

  async deleteCustomer(id: string) {
    await this.findOne(id);

    await this.prisma.customer.delete({
      where: { id },
    });
  }
}
