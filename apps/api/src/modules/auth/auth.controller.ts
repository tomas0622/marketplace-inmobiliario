import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';

/**
 * AuthController — Endpoints de autenticación.
 * Se implementa en el Paso 3: registro, login, refresh token, logout.
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
}
