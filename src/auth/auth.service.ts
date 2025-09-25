import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { HashService } from 'src/common/services/hash.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { UserService } from 'src/user/user.service';
import { SuperAdminService } from 'src/super_admin/super_admin.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly hashService: HashService,
    private readonly userService: UserService,
    private readonly superAdminService: SuperAdminService,
  ) {}

  async validateUser(loginDto: LoginDto) {
    const user = await this.userService.findByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const isPasswordMatching = await this.hashService.compare(
      loginDto.password,
      user.passwordHash,
    );
    if (!isPasswordMatching) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  async validateSuperAdmin(loginDto: LoginDto) {
    const superAdmin = await this.superAdminService.findByEmail(loginDto.email);
    if (!superAdmin) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const isPasswordMatching = await this.hashService.compare(
      loginDto.password,
      superAdmin.passwordHash,
    );
    if (!isPasswordMatching) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const { passwordHash, ...safeSuperAdmin } = superAdmin;
    return safeSuperAdmin;
  }
  async getProfile(user: any) {
    return user;
  }
  async login(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      userType: user.userType,
      name: user.name,
    };
    return this.createBackendTokens(payload);
  }

  async loginSuperAdmin(superAdmin: any) {
    const payload = {
      sub: superAdmin.id,
      email: superAdmin.email,
      userType: 'SUPER_ADMIN',
    };
    return this.createBackendTokens(payload);
  }

  async signUp(createUserDto: CreateUserDto) {
    const hashedPassword = await this.hashService.hash(createUserDto.password);
    const user = await this.userService.create({
      ...createUserDto,
      password: hashedPassword,
    });
    const { passwordHash, ...safeUser } = user;
    const payload = {
      sub: safeUser.id,
      email: safeUser.email,
      userType: safeUser.userType,
      name: safeUser.name,
    };
    return this.createBackendTokens(payload);
  }

  async refreshToken(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      userType: user.userType,
      name: user.name,
    };
    return this.createBackendTokens(payload);
  }

  private async createBackendTokens(payload: any) {
    const oneHourInMilliseconds = 60 * 60 * 1000;

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '1h',
      secret: process.env.JWT_SECRET_KEY,
    });
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: '7d',
      secret: process.env.JWT_REFRESH_TOKEN_KEY,
    });

    const expiresIn = new Date().getTime() + oneHourInMilliseconds;

    return {
      accessToken,
      refreshToken,
      expiresIn,
      user: payload,
    };
  }
}
