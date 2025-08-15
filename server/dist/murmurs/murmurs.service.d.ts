import { Follow } from 'src/entities/follow.entity';
import { Like } from 'src/entities/like.entity';
import { Murmur } from 'src/entities/murmur.entity';
import { Repository } from 'typeorm';
export declare class MurmursService {
    private murmurs;
    private likes;
    private follows;
    constructor(murmurs: Repository<Murmur>, likes: Repository<Like>, follows: Repository<Follow>);
    create(userId: number, text: string): Promise<Murmur>;
    remove(userId: number, murmurId: number): Promise<{
        ok: boolean;
    }>;
    get(id: number): Promise<Murmur>;
    like(userId: number, murmurId: number): Promise<{
        like_count: number;
    }>;
    unlike(userId: number, murmurId: number): Promise<{
        like_count: number;
    }>;
    timeline(userId: number | null, page?: number, limit?: number): Promise<{
        items: Murmur[];
        total: number;
        page: number;
        limit: number;
    }>;
}
