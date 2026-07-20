import { SetMetadata } from '@nestjs/common';
import { UserRole } from '@marketplace-inmobiliario/shared-types';

/**
 * @Roles() — Decorador para definir qué roles pueden acceder a un endpoint.
 *
 * Uso:
 *   @Roles(UserRole.ADMIN, UserRole.VENDEDOR_INDEPENDIENTE)
 *   @UseGuards(JwtAuthGuard, RolesGuard)
 *   @Get('admin/users')
 *   getUsers() { ... }
 */
export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
