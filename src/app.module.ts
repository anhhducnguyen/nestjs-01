import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { NewModule } from './new/new.module';
import { New } from './new/entities/new.entity';
import { LikeModule } from './like/like.module';
import { Like } from './like/entities/like.entity';

@Module({
  imports: [
    
    UserModule,
    NewModule,
    LikeModule,
  ],
  controllers: [
    AppController,
  ],
  providers: [AppService],
})
export class AppModule { }
