import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

/**
 * AuditLogInterceptor — Registra acciones sensibles en la tabla audit_logs.
 *
 * Se aplica a endpoints que modifican datos críticos:
 * - Cambios de KYC
 * - Creación/eliminación de propiedades
 * - Pagos
 * - Cambios de rol
 *
 * IMPORTANTE: nunca registra datos sensibles (cédula, contraseñas)
 * en el campo metadata — solo IDs y acciones.
 *
 * La implementación completa se conectará al AuditLogService en el Paso 3.
 */
@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const method = request.method;
    const url = request.url;

    return next.handle().pipe(
      tap(() => {
        // TODO (Paso 3): Conectar con AuditLogService para persistir en BD
        if (user && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
          // Placeholder — se implementa la persistencia en el Paso 3
          console.log(`[AUDIT] ${user.id} ${method} ${url}`);
        }
      }),
    );
  }
}
