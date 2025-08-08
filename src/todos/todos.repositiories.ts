import { InjectRepository } from '@nestjs/typeorm';
import { Todo } from './entities/todo.entity';
import { Repository } from 'typeorm';
import { UpdateTodoDto } from './dto/update-todo.dto';

export class TodosRepositories {
  constructor(
    @InjectRepository(Todo)
    private todosRepositories: Repository<Todo>,
  ) {}

  async createTodo(createTodo: Todo): Promise<Todo> {
    return this.todosRepositories.save(createTodo);
  }

  async findAllTodo() {
    return this.todosRepositories.find();
  }

  async findToDoByID(id: number) {
    return this.todosRepositories.findOne({
      where: {
        todo_id: id,
      },
    });
  }
  async updateTodo(id: number, updateTodoDetails: UpdateTodoDto) {
    const updateTodo = await this.todosRepositories.findOne({
      where: {
        todo_id: id,
      },
    });

    if (!updateTodo) {
      return;
    }

    Object.assign(updateTodo, updateTodoDetails);

    return await this.todosRepositories.save(updateTodo);

    // return await this.todosRepositories.update(
    //   {
    //     todo_id: updateTodoID.todo_id,
    //   },
    //   {
    //     todo_name: updateTodoDetails.todo_name,
    //     todo_description: updateTodoDetails.todo_description,
    //     isCompleted: updateTodoDetails.isCompleted,
    //     priority: updateTodoDetails.priority,
    //   },
    // );
  }

  async deleteTodoByID(id: number) {
    return this.todosRepositories.delete({ todo_id: id });
  }
}
