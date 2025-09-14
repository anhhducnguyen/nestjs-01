import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LikeService } from './like.service';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('like')
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post()
  @ApiOperation({ summary: 'Tạo lượt thích', description: 'Tạo một lượt thích mới cho bài viết bởi người dùng' })
  @ApiResponse({ status: 201, description: 'Like created successfully', type: CreateLikeDto })
  @ApiOperation({ summary: 'Tạo lượt thích', description: 'Tạo một lượt thích mới cho bài viết bởi người dùng' })
  @ApiResponse({ status: 201, description: 'Like created successfully', type: CreateLikeDto })
  create(@Body() createLikeDto: CreateLikeDto) {
    return this.likeService.create(createLikeDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xóa lượt thích', description: 'Xóa một lượt thích dựa trên ID của lượt thích' })
  @ApiResponse({ status: 200, description: 'Like removed successfully' })
  @ApiResponse({ status: 404, description: 'Like not found' })
  remove(@Param('id') id: string) {
    return this.likeService.remove(+id);
  }

  @Get('user/:id')
  @ApiOperation({ summary: 'Lấy các bài viết đã thích của người dùng', description: 'Trả về danh sách các bài viết mà người dùng đã thích dựa trên ID của người dùng' })
  @ApiResponse({ status: 200, description: 'Danh sách các bài viết đã thích', type: [CreateLikeDto] })
  @ApiResponse({ status: 404, description: 'Người dùng không tồn tại' })
  getLikesByUserId(@Param('id') id: string) {
    return this.likeService.getNewByUserId(+id);
  }

  @Get(':id/like/count')
  @ApiOperation({ summary: 'Lấy số lượt thích của một bài viết', description: 'Trả về số lượt thích của một bài viết dựa trên ID của bài viết' })
  @ApiResponse({ status: 200, description: 'Số lượt thích của bài viết', type: Number })
  @ApiResponse({ status: 404, description: 'Bài viết không tồn tại' })
  getLikeCountByNewId(@Param('id') id: string) {
    return this.likeService.getCountLikesByNewId(+id);
  }
}
