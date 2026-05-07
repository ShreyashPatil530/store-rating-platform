import { AdminService } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    getDashboardStats(): Promise<{
        totalUsers: number;
        totalStores: number;
        totalRatings: number;
    }>;
    getAllUsers(): Promise<{
        id: string;
        email: string;
        name: string;
        address: string | null;
        role: import("@prisma/client").$Enums.Role;
        createdAt: Date;
    }[]>;
    getAllStores(): Promise<{
        averageRating: number;
        ratings: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            rating: number;
            userId: string;
            storeId: string;
        }[];
        owner: {
            email: string;
            name: string;
        };
        id: string;
        email: string;
        name: string;
        address: string;
        createdAt: Date;
        updatedAt: Date;
        ownerId: string;
    }[]>;
}
