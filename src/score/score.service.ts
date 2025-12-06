import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository } from '@mikro-orm/postgresql';
import { Leaderboard } from '../entities/leaderboard.entity';
import { User } from '../entities/user.entity';
import { CreateScoreDto } from './dto/create-score.dto';

@Injectable()
export class ScoreService {
  constructor(
    @InjectRepository(Leaderboard)
    private leaderboardRepository: EntityRepository<Leaderboard>,
    @InjectRepository(User)
    private userRepository: EntityRepository<User>,
  ) {}

  async create(createScoreDto: CreateScoreDto) {
    const user = await this.userRepository.findOne({
      id: createScoreDto.userId,
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const leaderboard = this.leaderboardRepository.create({
      user,
      score: createScoreDto.score,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await this.leaderboardRepository
      .getEntityManager()
      .persistAndFlush(leaderboard);
    return leaderboard;
  }
}
