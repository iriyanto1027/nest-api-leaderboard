import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository } from '@mikro-orm/postgresql';
import { Leaderboard } from '../entities/leaderboard.entity';

@Injectable()
export class LeaderboardService {
  constructor(
    @InjectRepository(Leaderboard)
    private leaderboardRepository: EntityRepository<Leaderboard>,
  ) {}

  async findAll() {
    return this.leaderboardRepository.find(
      {},
      {
        populate: ['user'],
        orderBy: { score: 'DESC' },
        limit: 10,
      },
    );
  }
}
