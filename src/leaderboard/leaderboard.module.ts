import { Module } from '@nestjs/common';
import { LeaderboardService } from './leaderboard.service';
import { LeaderboardController } from './leaderboard.controller';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Leaderboard } from '../entities/leaderboard.entity';

@Module({
  imports: [MikroOrmModule.forFeature([Leaderboard])],
  controllers: [LeaderboardController],
  providers: [LeaderboardService],
})
export class LeaderboardModule {}
