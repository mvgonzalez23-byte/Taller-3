import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { CreateTaskInput } from './dto/create-task.input';
import { UpdateTaskInput } from './dto/update-task.input';

/**
 * Servicio encargado de la lógica de negocio y gestión de memoria de las tareas.
 */
@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  /**
   * Crea y almacena una nueva tarea.
   * @param createTaskInput Datos recibidos desde la petición GraphQL.
   */
  create(createTaskInput: CreateTaskInput): Task {
    const newTask: Task = {
      id: Date.now().toString(),
      createdAt: new Date(),
      ...createTaskInput,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  /**
   * Retorna el listado completo de tareas.
   */
  findAll(): Task[] {
    return this.tasks;
  }

  /**
   * Busca una tarea en base a su ID.
   * @param id ID único de la tarea.
   */
  findOne(id: string): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarea con ID #${id} no encontrada`);
    }
    return task;
  }

  /**
   * Actualiza la información de una tarea existente.
   * @param updateTaskInput Objeto con los datos a actualizar.
   */
  update(updateTaskInput: UpdateTaskInput): Task {
    const task = this.findOne(updateTaskInput.id);
    Object.assign(task, updateTaskInput);
    return task;
  }

  /**
   * Elimina una tarea por su ID.
   * @param id ID de la tarea a remover.
   */
  remove(id: string): boolean {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`Tarea con ID #${id} no encontrada`);
    }
    this.tasks.splice(index, 1);
    return true;
  }
}
