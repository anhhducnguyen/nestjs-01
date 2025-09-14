import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { Like } from './entities/like.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
import { New } from 'src/new/entities/new.entity';

@Injectable()
export class LikeService {
  constructor(
    @InjectRepository(Like) private likeRepository: Repository<Like>,
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(New) private newRepository: Repository<New>
  ) {}
  async create(createLikeDto: CreateLikeDto): Promise<Like> {
    const user: User | null = await this.userRepository.findOneBy({id: createLikeDto.userId});
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const news: New | null = await this.newRepository.findOneBy({id: createLikeDto.newId});
    if (!news) {
      throw new NotFoundException('New not found');
    }
    
    const existing: Like | null = await this.likeRepository.findOneBy({user: {id: createLikeDto.userId}, new: {id: createLikeDto.newId}});
    if (existing) {
      throw new NotFoundException('Like already exists');
    }
    const like = this.likeRepository.create({ user, new: news});
    return this.likeRepository.save(like);
  }

  remove(id: number) {
    return this.likeRepository.delete({id});
  }

  getNewByUserId(userId: number): Promise<Like[]> {
    return this.likeRepository.find({
      where: { user: { id: userId } },
      relations: ['new'],
    });
  }

  getCountLikesByNewId(newId: number): Promise<number> {
    return this.likeRepository.count({
      where: { new: { id: newId } },
    });
  }
  
}
