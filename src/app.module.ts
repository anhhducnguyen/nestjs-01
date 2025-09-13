import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { NewModule } from './new/new.module';
import { New } from './new/entities/new.entity';

@Module({
  imports: [
    
    UserModule,
    NewModule,
  ],
  controllers: [
    AppController,
  ],
  providers: [AppService],
})
export class AppModule { }
