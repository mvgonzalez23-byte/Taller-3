import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksResolver } from './tasks.resolver';

/**
 * Módulo de gestión de Tareas.
 */
@Module({
  providers: [TasksResolver, TasksService],
})
export class TasksModule {}