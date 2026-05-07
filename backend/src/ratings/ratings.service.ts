import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRatingDto, UpdateRatingDto } from './dto/rating.dto';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async createOrUpdate(userId: string, dto: CreateRatingDto) {
    return this.prisma.rating.upsert({
      where: {
        userId_storeId: {
          userId,
          storeId: dto.storeId,
        },
      },
      update: {
        rating: dto.rating,
      },
      create: {
        userId,
        storeId: dto.storeId,
        rating: dto.rating,
      },
    });
  }

  async update(id: string, userId: string, dto: UpdateRatingDto) {
    return this.prisma.rating.update({
      where: { id, userId },
      data: { rating: dto.rating },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.rating.findMany({
      where: { userId },
      include: {
        store: true,
      },
    });
  }
}
