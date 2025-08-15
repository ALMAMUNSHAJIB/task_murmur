import { Follow } from 'src/entities/follow.entity';
import { Murmur } from 'src/entities/murmur.entity';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
export declare class UsersService {
    private users;
    private follows;
    private murmurs;
    constructor(users: Repository<User>, follows: Repository<Follow>, murmurs: Repository<Murmur>);
    findById(id: number): Promise<User>;
    counts(id: number): Promise<{
        followCount: number;
        followedCount: number;
        murmur_count: number;
    }>;
    listOwnMurmurs(id: number, repo: any, page?: number, limit?: number): Promise<{
        items: any;
        total: any;
        page: number;
        limit: number;
    }>;
    create(username: string, display_name: string, bio?: string): Promise<User>;
}
