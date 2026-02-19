import { Injectable } from '@nestjs/common';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Assessment } from './entities/assessment.entity';
import { EmployeeService } from 'src/employee/employee.service';
import { TopicService } from 'src/topic/topic.service';

@Injectable()
export class AssessmentsService {
  constructor(
    @InjectModel(Assessment)
    private readonly assessmentModel: typeof Assessment,
    private readonly employeeService: EmployeeService,
    private readonly topicService: TopicService,
  ) {}
  async create(createAssessmentDto: CreateAssessmentDto) {
    const { employeeId, topicId, date, point } = createAssessmentDto;
    const employee = await this.employeeService.findOne(employeeId);
    const topic = await this.topicService.findOne(topicId);
    if (!employee) {
      throw new Error('Employee is not exist.');
    }
    if (!topic) {
      throw new Error('topic is not exist.');
    }
    return this.assessmentModel.create({
      employeeId: employeeId,
      topicId: topicId,
      date: date,
      point: point,
    });
  }

  findAll() {
    return this.assessmentModel.findAll();
  }

  async findOne(id: number) {
    const assessment = await this.assessmentModel.findOne({
      where: {
        id,
      },
    });
    if (!assessment) {
      throw new Error('Assessment does not exist');
    }
    return assessment;
  }

  async update(id: number, updateAssessmentDto: UpdateAssessmentDto) {
    const assessment = await this.findOne(id);
    return assessment?.update(updateAssessmentDto);
  }

  async remove(id: number) {
    const assessment = await this.findOne(id);
    return assessment?.destroy();
  }
}
