import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository } from '@mikro-orm/postgresql';
import { User } from '../entities/user.entity';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: EntityRepository<User>,
    private jwtService: JwtService,
  ) {}

  async login({ email, password }: LoginDto) {
    const user = await this.userRepository.findOne({ email });

    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);

      if (isMatch) {
        return {
          userId: user.id,
          accessToken: await this.generateJwt({
            sub: user.id,
            name: user.name,
            role: user.role,
          }),
        };
      }
    }

    throw new UnauthorizedException('Invalid credentials');
  }

  async generateJwt(payload: { sub: string; name: string; role: string }) {
    return this.jwtService.signAsync(payload);
  }
}
