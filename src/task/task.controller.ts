import { Controller, Get, Post, Body, Patch, Param, Delete, ConflictException, NotFoundException, HttpCode, Put } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  create(@Body() createTaskDto: CreateTaskDto) {

    try {
      return this.taskService.create(createTaskDto);
    } catch (error) {

      if (error.code === 11000) {
        throw new ConflictException('Title already exists');
        
      }
      throw error;
    }
    
  }

  @Get()
  findAll() {
    return this.taskService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {

    const task  = await this.taskService.findOne(id);
    if(!task) throw new NotFoundException('Task not found');
    return task;
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: UpdateTaskDto) {
    const task = await this.taskService.update(id, body);
    if (!task) throw new NotFoundException('Task does not exist!');
    return task;
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string) {
    const task = this.taskService.remove(id);
    if(!task) throw new NotFoundException('Task not found');
    return task
  }
}
