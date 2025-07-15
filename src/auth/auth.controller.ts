import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

class SignupDto {
  username: string;
  email: string;
  password: string;
}

class SigninDto {
  username: string;
  password: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }

  @Post('signin')
  async signin(@Body() signinDto: SigninDto) {
    return this.authService.signin(signinDto);
  }
}
