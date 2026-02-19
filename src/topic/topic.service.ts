import { Injectable } from '@nestjs/common';
import { CreateTopicDto } from './dto/create-topic.dto';
import { UpdateTopicDto } from './dto/update-topic.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Topic } from './entities/topic.entity';

@Injectable()
export class TopicService {
  constructor(
    @InjectModel(Topic)
    private readonly topicModel: typeof Topic,
  ) {}
  create(createTopicDto: CreateTopicDto) {
    const { topicName } = createTopicDto;
    return this.topicModel.create({
      topicName: topicName,
    });
  }

  findAll() {
    return this.topicModel.findAll();
  }

  async findOne(id: number) {
    const topic = await this.topicModel.findOne({ where: { id } });
    if (topic) {
      return topic;
    } else {
      throw new Error('Topic not found.');
    }
  }

  async update(id: number, updateTopicDto: UpdateTopicDto) {
    const topic = await this.findOne(id);
    return topic?.update(updateTopicDto);
  }

  async remove(id: number) {
    const topic = await this.findOne(id);
    return topic?.destroy();
  }
}
