import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NewService } from './new.service';
import { CreateNewDto } from './dto/create-new.dto';
import { UpdateNewDto } from './dto/update-new.dto';
import { New } from './entities/new.entity';
import { DeleteResult } from 'typeorm';

@Controller('new')
export class NewController {
  constructor(private readonly newService: NewService) {}

  @Post()
  async create(@Body() createNewDto: CreateNewDto) {
    const newItem: New = await this.newService.create(createNewDto);
    return {
      statusCode: 201,
      message: 'New created successfully',
      data: newItem
    };
  }

  @Get()
  async findAll() {
    const news: New[] =  await this.newService.findAll();
    return {
      statusCode: 200,
      message: 'Get all news successfully',
      data: news
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const newItem: New | null = await this.newService.findOne(+id);
    return {
      statusCode: 200,
      message: 'Get new successfully',
      data: newItem
    };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateNewDto: UpdateNewDto) {
    const updatedNew: New = await this.newService.update(+id, updateNewDto);
    return {
      statusCode: 200,
      message: 'Update new successfully',
      data: updatedNew
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.newService.remove(+id);
    return {
      statusCode: 200,
      message: 'Delete new successfully',
    };
  }
}
