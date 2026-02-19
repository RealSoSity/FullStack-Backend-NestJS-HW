import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Employee } from './entities/employee.entity';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectModel(Employee)
    private readonly employeeMdel: typeof Employee,
  ) {}

  async create(createEmployeeDto: CreateEmployeeDto) {
    const { fullName, email, age, role } = createEmployeeDto;
    const employee = await this.findByEmail(email);
    if (employee) {
      throw new Error('This email is already exist.');
    }

    return this.employeeMdel.create({
      fullName: fullName,
      email: email,
      age: age,
      role: role,
    });
  }

  findAll() {
    return this.employeeMdel.findAll();
  }

  async findOne(id: number) {
    const employee = await this.employeeMdel.findOne({ where: { id } });
    if (employee) {
      return employee;
    } else {
      throw new Error('Employee not found.');
    }
  }

  async update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    const { email } = updateEmployeeDto;
    if (!email) {
      throw new Error("Updated Email doesn't exist");
    }
    const empEmail = await this.findByEmail(email);

    if (empEmail) {
      throw new Error('This email is already exist');
    }

    const employee = await this.findOne(id);
    return employee?.update(updateEmployeeDto);
  }

  async remove(id: number) {
    const employee = await this.findOne(id);
    return employee?.destroy();
  }

  async findByEmail(email: string) {
    return this.employeeMdel.findOne({
      where: {
        email: email,
      },
    });
  }
}
