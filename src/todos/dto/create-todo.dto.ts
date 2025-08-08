import { ApiProperty } from "@nestjs/swagger";

export class CreateTodoDto {

    @ApiProperty()
  todo_id: number;
  @ApiProperty()
  todo_name: string;
  @ApiProperty()
  todo_description: string;
  @ApiProperty()
  isCompleted: boolean;
  @ApiProperty()
  priority: string;
}
