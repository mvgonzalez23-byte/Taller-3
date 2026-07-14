import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';

/**
 * Estados posibles en el flujo de trabajo de una tarea.
 */
export enum TaskStatus {
  BACKLOG = 'BACKLOG',
  TO_DO = 'TO_DO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

registerEnumType(TaskStatus, { name: 'TaskStatus' });

/**
 * Entidad GraphQL que representa una tarea de software.
 */
@ObjectType()
export class Task {
  /** Identificador único de la tarea */
  @Field(() => ID)
  id: string;

  /** Título principal */
  @Field()
  title: string;

  /** Descripción detallada */
  @Field()
  description: string;

  /** Estado actual dentro del tablero */
  @Field(() => TaskStatus)
  status: TaskStatus;

  /** Lista de etiquetas o tags asociados */
  @Field(() => [String])
  tags: string[];

  /** Fecha en la que fue creada */
  @Field()
  createdAt: Date;

  /** Usuario responsable asignado */
  @Field()
  assignedTo: string;

  /** Proyecto al cual pertenece la tarea */
  @Field()
  project: string;
}
