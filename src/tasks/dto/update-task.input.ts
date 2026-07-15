import { InputType, Field, ID, PartialType } from '@nestjs/graphql';
import { CreateTaskInput } from './create-task.input';

/**
 * Objeto de entrada para la actualización de tareas.
 */
@InputType()
export class UpdateTaskInput extends PartialType(CreateTaskInput) {
  /** Identificador único de la tarea a actualizar */
  @Field(() => ID)
  id: string;
}