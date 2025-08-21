import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Customer } from './entities/customer.entity';
import { errorHandle } from 'src/utils/error-response';
import { successHandle } from 'src/utils/success-response';

@Injectable()
export class CustomersService {
  constructor(
    @InjectModel(Customer) private readonly customerModel: typeof Customer
  ) { }

  async create(createCustomerDto: CreateCustomerDto) {
    try {
      const { username, email } = createCustomerDto;
      const existsUsername = await this.customerModel.findOne({ where: { username } });
      const existsEmail = await this.customerModel.findOne({ where: { email } });
      if (existsUsername || existsEmail) {
        throw new ConflictException('Username or email already exists');
      }


      const newCustomer = await this.customerModel.create({ ...createCustomerDto });
      return successHandle(newCustomer, 201);
    } catch (error) {
      errorHandle(error);
    }
  }

  async findAll() {
    try {
      const customers = await this.customerModel.findAll();
      return successHandle(customers);
    } catch (error) {
      errorHandle(error);
    }
  }

  async findOne(id: number) {
    try {
      const customer = await this.customerModel.findByPk(id);
      if (!customer) {
        throw new NotFoundException('Customer not found');
      }

      return successHandle(customer);
    } catch (error) {
      errorHandle(error);
    }
  }

  async update(id: number, updateCustomerDto: UpdateCustomerDto) {
    try {
      const { email } = updateCustomerDto;
      const existsEmail = await this.customerModel.findOne({ where: { email } });
      if (existsEmail) {
        throw new BadRequestException('Username or email already in use');
      }

      const updatedCustomer = await this.customerModel.update(updateCustomerDto, { where: { id }, returning: true });
      if (updatedCustomer[0] === 0) {
        throw new NotFoundException('Customer not found');
      }

      return successHandle(updatedCustomer[1][0]);
    } catch (error) {
      errorHandle(error);
    }
  }

  async remove(id: number) {
    try {
      const deletedCustomer = await this.customerModel.destroy({ where: { id } });
      if (deletedCustomer === 0) {
        throw new NotFoundException('Customer not found');
      }

      return successHandle({});
    } catch (error) {
      errorHandle(error);
    }
  }
}
