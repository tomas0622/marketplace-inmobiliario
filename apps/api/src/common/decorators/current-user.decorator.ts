import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * @CurrentUser() — Extrae el usuario autenticado del request.
 *
 * Uso:
 *   @Get('profile')
 *   getProfile(@CurrentUser() user: User) {
 *     return user;
 *   }
 *
 * El usuario se inyecta en el request por el JwtAuthGuard
 * después de validar el token.
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    // Si se pasa un campo específico: @CurrentUser('id')
    if (data) {
      return user?.[data];
    }

    return user;
  },
);
