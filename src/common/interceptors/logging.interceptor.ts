import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * Aspecto que intercepta las peticiones de GraphQL para registrar
 * logs con el tiempo de ejecución de cada operación.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('AOP-Logging');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const gqlContext = GqlExecutionContext.create(context);
    const info = gqlContext.getInfo();
    const startTime = Date.now();

    const parentType = info?.parentType?.name || 'Unknown';
    const fieldName = info?.fieldName || 'Unknown';

    this.logger.log(`[Before] Ejecutando operación: ${parentType}.${fieldName}`);

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        this.logger.log(
          `[After] Finalizado: ${parentType}.${fieldName} (+${duration}ms)`,
        );
      }),
    );
  }
}