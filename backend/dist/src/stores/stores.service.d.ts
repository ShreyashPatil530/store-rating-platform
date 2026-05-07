import { PrismaService } from '../prisma/prisma.service';
import { CreateStoreDto } from './dto/store.dto';
export declare class StoresService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateStoreDto): Promise<{
        id: string;
        email: string;
        name: string;
        address: string;
        createdAt: Date;
        updatedAt: Date;
        ownerId: string;
    }>;
    findAll(): Promise<{
        averageRating: number;
        ratings: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            rating: number;
            userId: string;
            storeId: string;
        }[];
        id: string;
        email: string;
        name: string;
        address: string;
        createdAt: Date;
        updatedAt: Date;
        ownerId: string;
    }[]>;
    findOne(id: string): Promise<{
        averageRating: number;
        ratings: ({
            user: {
                email: string;
                name: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            rating: number;
            userId: string;
            storeId: string;
        })[];
        owner: {
            id: string;
            email: string;
            name: string;
            password: string;
            address: string | null;
            role: import("@prisma/client").$Enums.Role;
            createdAt: Date;
            updatedAt: Date;
        };
        id: string;
        email: string;
        name: string;
        address: string;
        createdAt: Date;
        updatedAt: Date;
        ownerId: string;
    }>;
    findByOwner(ownerId: string): Promise<({
        ratings: ({
            user: {
                email: string;
                name: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            rating: number;
            userId: string;
            storeId: string;
        })[];
    } & {
        id: string;
        email: string;
        name: string;
        address: string;
        createdAt: Date;
        updatedAt: Date;
        ownerId: string;
    })[]>;
}
