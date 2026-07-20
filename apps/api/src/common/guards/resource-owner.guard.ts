import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { UserRole } from '@marketplace-inmobiliario/shared-types';

/**
 * ResourceOwnerGuard — Verifica que el usuario sea dueño del recurso.
 *
 * Previene que un vendedor edite/elimine propiedades de otro vendedor
 * solo porque conoce el ID. Los admins pueden acceder a todo.
 *
 * Espera que el request tenga un parámetro :id y que el servicio
 * del módulo implemente un método findOwnerId(id) o similar.
 * Este es un guard genérico — cada módulo puede extenderlo.
 */
@Injectable()
export class ResourceOwnerGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // Los admins pueden acceder a cualquier recurso
    if (user?.role === UserRole.ADMIN) {
      return true;
    }

    // Para otros roles, el resourceOwnerId debe coincidir con el userId
    // El controlador debe setear request.resourceOwnerId antes de este guard
    const resourceOwnerId = request.resourceOwnerId;
    if (resourceOwnerId && resourceOwnerId !== user?.id) {
      throw new ForbiddenException('No tienes permiso para acceder a este recurso');
    }

    return true;
  }
}
