import { Module } from '@nestjs/common';
import { ScoreService } from './score.service';
import { ScoreController } from './score.controller';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Leaderboard } from '../entities/leaderboard.entity';
import { User } from '../entities/user.entity';

@Module({
  imports: [MikroOrmModule.forFeature([Leaderboard, User])],
  controllers: [ScoreController],
  providers: [ScoreService],
})
export class ScoreModule {}
