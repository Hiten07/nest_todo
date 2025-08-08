import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Todo {
  @PrimaryGeneratedColumn()
  todo_id: number;

  @Column({ type: "varchar" ,length: 500 })
  todo_name: string;

  @Column({ type: "varchar",length: 500 })
  todo_description: string;

  @Column()
  isCompleted: boolean;

  @Column({ length: 25 })
  priority: string;
}
