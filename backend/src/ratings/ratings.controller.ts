import { Controller, Post, Put, Body, Param, UseGuards, Req, Get } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { CreateRatingDto, UpdateRatingDto } from './dto/rating.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('ratings')
@UseGuards(JwtAuthGuard)
export class RatingsController {
  constructor(private ratingsService: RatingsService) {}

  @Post()
  createOrUpdate(@Req() req: any, @Body() dto: CreateRatingDto) {
    return this.ratingsService.createOrUpdate(req.user.userId, dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Req() req: any, @Body() dto: UpdateRatingDto) {
    return this.ratingsService.update(id, req.user.userId, dto);
  }

  @Get('my-ratings')
  getMyRatings(@Req() req: any) {
    return this.ratingsService.findByUser(req.user.userId);
  }
}
