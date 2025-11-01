import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './task/task.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TaskModule,
    MongooseModule.forRoot('mongodb+srv://root:root@cluster0.odotr.mongodb.net/nest_001_db_task'), // add connection string
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
