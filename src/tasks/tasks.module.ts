import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksResolver } from './tasks.resolver';

/**
 * Módulo encargado de organizar los componentes del recurso Tareas.
 */
@Module({
  providers: [TasksResolver, TasksService],
})
export class TasksModule {}