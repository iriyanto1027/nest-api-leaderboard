import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Request,
  ForbiddenException,
} from '@nestjs/common';
import { ScoreService } from './score.service';
import { CreateScoreDto } from './dto/create-score.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { Role } from 'src/common/role.enum';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('score')
@UseGuards(AuthGuard)
@ApiBearerAuth()
export class ScoreController {
  constructor(private readonly scoreService: ScoreService) {}

  @Post()
  create(@Body() createScoreDto: CreateScoreDto, @Request() req: any) {
    // Authorization: only Admin or the user themselves can create a score
    const user = req.user;
    if (user.role !== Role.Admin && user.sub !== createScoreDto.userId) {
      throw new ForbiddenException('Forbidden');
    }

    return this.scoreService.create(createScoreDto);
  }
}
