import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCustomerPreferenceDto } from './dto/create-customer-preference.dto';
import { UpdateCustomerPreferenceDto } from './dto/update-customer-preference.dto';

@Injectable()
export class CustomerPreferencesService {
  constructor(private readonly prisma: PrismaService) {}

  async createPreference(
    customerId: string,
    createCustomerPreferenceDto: CreateCustomerPreferenceDto,
  ) {
    const customer = await this.prisma.customer.findUnique({
      where: {
        id: customerId,
      },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return this.prisma.customerPreference.create({
      data: {
        category: createCustomerPreferenceDto.category,
        value: createCustomerPreferenceDto.value,
        customerId: customerId,
      },
    });
  }

  async findCustomerPreferences(customerId: string) {
    const customer = await this.prisma.customer.findUnique({
      where: {
        id: customerId,
      },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return this.prisma.customerPreference.findMany({
      where: {
        customerId: customerId,
      },
    });
  }

  async updatePreference(
    customerId: string,
    id: string,
    updateCustomerPreferenceDto: UpdateCustomerPreferenceDto,
  ) {
    const preference = await this.prisma.customerPreference.findFirst({
      where: {
        id: id,
        customerId: customerId,
      },
    });

    if (!preference) {
      throw new NotFoundException('Customer preference not found');
    }

    return this.prisma.customerPreference.update({
      where: {
        id: id,
        customerId: customerId,
      },
      data: updateCustomerPreferenceDto,
    });
  }

  async deletePreference(customerId: string, id: string) {
    const preference = await this.prisma.customerPreference.findFirst({
      where: {
        id: id,
        customerId: customerId,
      },
    });

    if (!preference) {
      throw new NotFoundException('Customer preference not found');
    }
    return this.prisma.customerPreference.delete({
      where: {
        id: id,
        customerId: customerId,
      },
    });
  }
}
