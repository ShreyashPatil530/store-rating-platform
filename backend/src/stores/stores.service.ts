import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStoreDto } from './dto/store.dto';

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateStoreDto) {
    return this.prisma.store.create({
      data: dto,
    });
  }

  async findAll() {
    const stores = await this.prisma.store.findMany({
      include: {
        ratings: true,
      },
    });

    return stores.map((store) => {
      const avgRating =
        store.ratings.length > 0
          ? store.ratings.reduce((acc, curr) => acc + curr.rating, 0) / store.ratings.length
          : 0;
      return {
        ...store,
        averageRating: avgRating,
      };
    });
  }

  async findOne(id: string) {
    const store = await this.prisma.store.findUnique({
      where: { id },
      include: {
        ratings: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
        owner: true,
      },
    });

    if (!store) {
      throw new NotFoundException('Store not found');
    }

    const avgRating =
      store.ratings.length > 0
        ? store.ratings.reduce((acc, curr) => acc + curr.rating, 0) / store.ratings.length
        : 0;

    return {
      ...store,
      averageRating: avgRating,
    };
  }

  async findByOwner(ownerId: string) {
    return this.prisma.store.findMany({
      where: { ownerId },
      include: {
        ratings: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }
}
