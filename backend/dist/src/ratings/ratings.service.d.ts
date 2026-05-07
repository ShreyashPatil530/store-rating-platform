import { PrismaService } from '../prisma/prisma.service';
import { CreateRatingDto, UpdateRatingDto } from './dto/rating.dto';
export declare class RatingsService {
    private prisma;
    constructor(prisma: PrismaService);
    createOrUpdate(userId: string, dto: CreateRatingDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        rating: number;
        userId: string;
        storeId: string;
    }>;
    update(id: string, userId: string, dto: UpdateRatingDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        rating: number;
        userId: string;
        storeId: string;
    }>;
    findByUser(userId: string): Promise<({
        store: {
            id: string;
            email: string;
            name: string;
            address: string;
            createdAt: Date;
            updatedAt: Date;
            ownerId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        rating: number;
        userId: string;
        storeId: string;
    })[]>;
}
