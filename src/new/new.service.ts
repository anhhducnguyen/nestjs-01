import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateNewDto } from './dto/create-new.dto';
import { UpdateNewDto } from './dto/update-new.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { New } from './entities/new.entity';
import { Not, Repository } from 'typeorm';
import { DeleteResult } from 'typeorm/browser';

@Injectable()
export class NewService {
  constructor(@InjectRepository(New) private newRepository: Repository<New>) {}
  async create(createNewDto: CreateNewDto) {
    const newItem: New = this.newRepository.create(createNewDto);
    return this.newRepository.save(newItem);
  }

  async findAll() {
    const news: New[] = await this.newRepository.find();
    if (news.length === 0) {
      throw new NotFoundException('No news found');
    }
    return news;
  }

  async findOne(id: number): Promise<New | null> {
    const existingNew: New | null = await this.newRepository.findOneBy({id});
    if (!existingNew) {
      throw new NotFoundException('New not found');
    }
    const newItem: New | null = await this.newRepository.findOneBy({id});
    return newItem;
  }

  async update(id: number, updateNewDto: UpdateNewDto) {
    await this.newRepository.update(id, updateNewDto);
    const updatedNew: New | null = await this.newRepository.findOneBy({ id });
    if (!updatedNew) {
      throw new NotFoundException('New not found');
    }
    return updatedNew;
  }

  async remove(id: number) {
    const result: DeleteResult = await this.newRepository.delete({ id });
    if (result.affected === 0) {
      throw new NotFoundException('New not found');
    }
  }
}
