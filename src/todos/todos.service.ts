import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodosRepositories } from './todos.repositiories';

@Injectable()
export class TodosService {
  constructor(private TodosRepositories: TodosRepositories) {  }
  async create(createTodo: CreateTodoDto): Promise<CreateTodoDto> {
    return await this.TodosRepositories.createTodo(createTodo);
  }

  async findAll() {
    return await this.TodosRepositories.findAllTodo();
  }

  async findOne(id: number) {
    return await this.TodosRepositories.findToDoByID(id);
  }

  async update(id: number, updateTodoDto: UpdateTodoDto) {
    return await this.TodosRepositories.updateTodo(id,updateTodoDto);
  }

  async remove(id: number) {
    return await this.TodosRepositories.deleteTodoByID(id);
  }
}
