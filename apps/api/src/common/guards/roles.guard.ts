import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@marketplace-inmobiliario/shared-types';
import { ROLES_KEY } from '../decorators/roles.decorator';

/**
 * RolesGuard — Verifica que el usuario tenga el rol requerido.
 *
 * Se usa junto con el decorador @Roles():
 * @Roles(UserRole.ADMIN, UserRole.VENDEDOR_INDEPENDIENTE)
 * @UseGuards(JwtAuthGuard, RolesGuard)
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // Si no hay roles definidos, el endpoint es accesible para cualquier autenticado
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.includes(user.role);
  }
}
