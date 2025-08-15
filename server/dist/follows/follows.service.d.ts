import { Follow } from 'src/entities/follow.entity';
import { Repository } from 'typeorm';
export declare class FollowsService {
    private follows;
    constructor(follows: Repository<Follow>);
    follow(follower: number, followee: number): Promise<{
        ok: boolean;
    }>;
    unfollow(follower: number, followee: number): Promise<{
        ok: boolean;
    }>;
}
