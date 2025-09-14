import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NewService } from './new.service';
import { CreateNewDto } from './dto/create-new.dto';
import { UpdateNewDto } from './dto/update-new.dto';
import { New } from './entities/new.entity';
import { DeleteResult } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('new')
export class NewController {
  constructor(private readonly newService: NewService) {}

  @Post()
  @ApiOperation({ summary: 'Tạo mới tin tức', description: 'Tạo mới một tin tức trong hệ thống' })
  @ApiResponse({ status: 201, description: 'Tin tức được tạo thành công', type: CreateNewDto })
  @ApiResponse({ status: 400, description: 'Yêu cầu không hợp lệ' })
  async create(@Body() createNewDto: CreateNewDto) {
    const newItem: New = await this.newService.create(createNewDto);
    return {
      statusCode: 201,
      message: 'New created successfully',
      data: newItem
    };
  }

  @Get()
  @ApiOperation({ summary: 'Lấy danh sách tin tức', description: 'Trả về toàn bộ danh sách tin tức trong hệ thống' })
  @ApiResponse({ status: 200, description: 'List of news', type: [CreateNewDto] })
  @ApiResponse({ status: 204, description: 'No Content' })
  async findAll() {
    const news: New[] =  await this.newService.findAll();
    return {
      statusCode: 200,
      message: 'Get all news successfully',
      data: news
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Lấy thông tin new', description: 'Trả về thông tin chi tiết của một new' })
  @ApiResponse({ status: 200, description: 'New found', type: CreateNewDto })
  @ApiResponse({ status: 404, description: 'New not found' })
  async findOne(@Param('id') id: string) {
    const newItem: New | null = await this.newService.findOne(+id);
    return {
      statusCode: 200,
      message: 'Get new successfully',
      data: newItem
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Cập nhật new', description: 'Cập nhật thông tin của một new' })
  @ApiResponse({ status: 200, description: 'New updated successfully', type: CreateNewDto })
  @ApiResponse({ status: 404, description: 'New not found' })
  async update(@Param('id') id: string, @Body() updateNewDto: UpdateNewDto) {
    const updatedNew: New = await this.newService.update(+id, updateNewDto);
    return {
      statusCode: 200,
      message: 'Update new successfully',
      data: updatedNew
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xóa new', description: 'Xóa một new dựa trên ID của new' })
  @ApiResponse({ status: 200, description: 'New removed successfully' })
  @ApiResponse({ status: 404, description: 'New not found' })
  async remove(@Param('id') id: string) {
    await this.newService.remove(+id);
    return {
      statusCode: 200,
      message: 'Delete new successfully',
    };
  }

  @Get(':id/like')
  @ApiOperation({ summary: 'Lấy danh sách người dùng đã thích bài viết', description: 'Trả về danh sách người dùng đã thích một bài viết dựa trên ID của bài viết' })
  @ApiResponse({ status: 200, description: 'Danh sách người dùng đã thích bài viết', type: [User] })
  @ApiResponse({ status: 404, description: 'Bài viết không tồn tại' })
  async getUsersByNewId(@Param('id') id: string) {
    const users: User[] = await this.newService.getUsersByNewId(+id);
    return {
      statusCode: 200,
      message: 'Get users by newId successfully',
      data: users
    };
  }
}
