import {
  Controller,
  Post,
  Body,
  Request,
  Get,
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { JwtGuard } from './guards/jwt.guards';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signUp(@Body() createUserDto: CreateUserDto) {
    console.log('called');
    return this.authService.signUp(createUserDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(loginDto);
    const result = await this.authService.login(user);
    console.log(result);
    return result;
  }

  @Post('super-admin/login')
  async loginSuperAdmin(@Body() loginDto: LoginDto) {
    const superAdmin = await this.authService.validateSuperAdmin(loginDto);
    return this.authService.loginSuperAdmin(superAdmin);
  }

  @Post('refresh-token')
  async refreshToken(@Request() req) {
    return this.authService.refreshToken(req.user);
  }

  @UseGuards(JwtGuard)
  @Get('me')
  async getMe(@Request() req) {
    if (!req) throw new UnauthorizedException();
    return this.authService.getProfile(req.user);
  }
}
