import { MurmursService } from './murmurs.service';
export declare class MurmursController {
    private readonly service;
    constructor(service: MurmursService);
    list(page?: string, limit?: string, user?: any): Promise<{
        items: import("../entities/murmur.entity").Murmur[];
        total: number;
        page: number;
        limit: number;
    }>;
    get(id: number): Promise<import("../entities/murmur.entity").Murmur>;
    create(user: any, dto: {
        text: string;
    }): Promise<import("../entities/murmur.entity").Murmur>;
    del(user: any, id: number): Promise<{
        ok: boolean;
    }>;
    like(user: any, id: number): Promise<{
        like_count: number;
    }>;
    unlike(user: any, id: number): Promise<{
        like_count: number;
    }>;
}
