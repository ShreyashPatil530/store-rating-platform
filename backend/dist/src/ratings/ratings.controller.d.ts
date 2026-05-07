import { RatingsService } from './ratings.service';
import { CreateRatingDto, UpdateRatingDto } from './dto/rating.dto';
export declare class RatingsController {
    private ratingsService;
    constructor(ratingsService: RatingsService);
    createOrUpdate(req: any, dto: CreateRatingDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        rating: number;
        userId: string;
        storeId: string;
    }>;
    update(id: string, req: any, dto: UpdateRatingDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        rating: number;
        userId: string;
        storeId: string;
    }>;
    getMyRatings(req: any): Promise<({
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
