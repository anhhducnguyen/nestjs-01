import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity'
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult } from 'typeorm/browser';
import { New } from '../new/entities/new.entity';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User) private userRepository: Repository<User>, 
    @InjectRepository(New) private newRepository: Repository<New>
  ) {}
  
  async create(createUserDto: CreateUserDto): Promise<User> {
    const existingUser: User | null = await this.userRepository.findOneBy({
      email: createUserDto.email
    });

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const newUser: User = this.userRepository.create(createUserDto);
    return this.userRepository.save(newUser);
  }

  async findAll(): Promise<User[]> {
    const users: User[] = await this.userRepository.find();
    if (users.length === 0) {
      throw new NotFoundException('No users found');
    }
    return users;
  }

  async findOne(id: number): Promise<User> {
    const user: User | null = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user: User | null = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    Object.assign(user, updateUserDto);
    return this.userRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const result: DeleteResult = await this.userRepository.delete({ id });
    if (result.affected === 0) {
      throw new NotFoundException('User not found');
    }
  }

  async countAll(): Promise<number> {
    return this.userRepository.count();
  }

  async findNewsByUserId(userId: number) {
    const user: User | null = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const newsByUser : New [] = await this.newRepository.find({
      where: { users: { id: userId } },
      relations: ['users'],
    })
    return newsByUser;
  }
}
