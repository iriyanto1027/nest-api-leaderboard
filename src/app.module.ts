import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { LeaderboardModule } from './leaderboard/leaderboard.module';
import { ScoreModule } from './score/score.module';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import config from './mikro-orm.config';

@Module({
  imports: [
    MikroOrmModule.forRoot(config),
    AuthModule,
    LeaderboardModule,
    ScoreModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
