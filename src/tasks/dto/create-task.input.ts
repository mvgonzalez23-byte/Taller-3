import { InputType, Field } from '@nestjs/graphql';
import { TaskStatus } from '../entities/task.entity';

/**
 * Objeto de entrada para la creación de tareas.
 */
@InputType()
export class CreateTaskInput {
  @Field()
  title: string;

  @Field()
  description: string;

  @Field(() => TaskStatus, { defaultValue: TaskStatus.BACKLOG })
  status: TaskStatus;

  @Field(() => [String], { defaultValue: [] })
  tags: string[];

  @Field()
  assignedTo: string;

  @Field()
  project: string;
}