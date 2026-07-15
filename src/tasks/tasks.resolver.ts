import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseInterceptors } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { CreateTaskInput } from './dto/create-task.input';
import { UpdateTaskInput } from './dto/update-task.input';
import { LoggingInterceptor } from '../common/interceptors/logging.interceptor';

/**
 * Resolver de GraphQL encargado de procesar las Consultas (Queries)
 * y Mutaciones (Mutations) del recurso Tareas.
 */
@Resolver(() => Task)
@UseInterceptors(LoggingInterceptor) // Aplicación del aspecto de AOP
export class TasksResolver {
  constructor(private readonly tasksService: TasksService) {}

  /**
   * Obtiene la lista completa de tareas.
   */
  @Query(() => [Task], { name: 'tasks' })
  findAll(): Task[] {
    return this.tasksService.findAll();
  }

  /**
   * Consulta una tarea en específico por su ID.
   */
  @Query(() => Task, { name: 'task' })
  findOne(@Args('id', { type: () => ID }) id: string): Task {
    return this.tasksService.findOne(id);
  }

  /**
   * Crea una nueva tarea en el sistema.
   */
  @Mutation(() => Task)
  createTask(@Args('createTaskInput') createTaskInput: CreateTaskInput): Task {
    return this.tasksService.create(createTaskInput);
  }

  /**
   * Modifica la información de una tarea existente.
   */
  @Mutation(() => Task)
  updateTask(@Args('updateTaskInput') updateTaskInput: UpdateTaskInput): Task {
    return this.tasksService.update(updateTaskInput);
  }

  /**
   * Elimina una tarea según su ID.
   */
  @Mutation(() => Boolean)
  removeTask(@Args('id', { type: () => ID }) id: string): boolean {
    return this.tasksService.remove(id);
  }
}