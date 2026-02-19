import { Module } from '@nestjs/common';
import { AssessmentsService } from './assessments.service';
import { AssessmentsController } from './assessments.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Assessment } from './entities/assessment.entity';
import { EmployeeModule } from 'src/employee/employee.module';
import { TopicModule } from 'src/topic/topic.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Assessment]),
    EmployeeModule,
    TopicModule,
  ],
  controllers: [AssessmentsController],
  providers: [AssessmentsService],
})
export class AssessmentsModule {}
