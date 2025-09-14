import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { New } from '../new/entities/new.entity';

import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: 'Tạo mới user', description: 'Tạo mới một user trong hệ thống' })
  @ApiResponse({ status: 201, description: 'User created successfully', type: CreateUserDto })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  async create(@Body() createUserDto: CreateUserDto) {
    const user = await this.userService.create(createUserDto);
    return {
      statusCode: 201,
      message: 'User created successfully',
      data: user
    }
  }

  @Get()
  @ApiOperation({ summary: 'Lấy danh sách user', description: 'Trả về toàn bộ danh sách user trong hệ thống' })
  @ApiResponse({ status: 200, description: 'List of users', type: [CreateUserDto] })
  @ApiResponse({ status: 204, description: 'No Content' })
  async findAll() {
    const users : User[] = await this.userService.findAll();
    return {
      statusCode: 200,
      message: 'Get all users successfully',
      data: users
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Lấy thông tin user', description: 'Trả về thông tin chi tiết của một user' })
  @ApiResponse({ status: 200, description: 'User found', type: CreateUserDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  async findOne(@Param('id') id: string) {
    const user : User | null = await this.userService.findOne(+id);
    return {
      statusCode: 200,
      message: 'Get user successfully',
      data: user
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Cập nhật user', description: 'Cập nhật thông tin của một user' })
  @ApiResponse({ status: 200, description: 'User updated successfully', type: CreateUserDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    const updatedUser = await this.userService.update(+id, updateUserDto);
    return {
      statusCode: 200,
      message: 'Update user successfully',
      data: updatedUser
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xóa user', description: 'Xóa một user khỏi hệ thống' })
  @ApiResponse({ status: 200, description: 'User deleted successfully', type: CreateUserDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  async remove(@Param('id') id: string) {
    await this.userService.remove(+id);
    return {
      statusCode: 200,
      message: 'Delete user successfully',
    }
  }

  @Get('count/all')
  @ApiOperation({ summary: 'Đếm tổng số user', description: 'Trả về tổng số user trong hệ thống' })
  @ApiResponse({ status: 200, description: 'Count of all users', type: Number })
  async countAll() {
    const count : number = await this.userService.countAll();
    return {
      statusCode: 200,
      message: 'Get all users count successfully',
      data: count
    }
  }

  @Get(':userId/news')
  @ApiOperation({ summary: 'Lấy danh sách news của user', description: 'Trả về toàn bộ danh sách news của một user trong hệ thống' })
  @ApiResponse({ status: 200, description: 'List of news by userId', type: [New] })
  @ApiResponse({ status: 404, description: 'User not found' })
  async findNewsByUserId(@Param('userId') userId: string) {
    const newsByUser : New [] = await this.userService.findNewsByUserId(+userId);
    return {
      statusCode: 200,
      message: 'Get news by userId successfully',
      data: newsByUser
    };
  }
}
