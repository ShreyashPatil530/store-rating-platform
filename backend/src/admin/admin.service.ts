import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.store.count(),
      this.prisma.rating.count(),
    ]);

    return {
      totalUsers,
      totalStores,
      totalRatings,
    };
  }

  async getAllUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true,
      },
    });
  }

  async getAllStores() {
    const stores = await this.prisma.store.findMany({
      include: {
        ratings: true,
        owner: {
          select: {
            name: true,
            email: true,
          },
        },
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
}
