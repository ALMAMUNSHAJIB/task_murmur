import { UsersService } from './users.service';
import { Murmur } from 'src/entities/murmur.entity';
import { Repository } from 'typeorm';
export declare class UsersController {
    private readonly usersService;
    private murmurs;
    constructor(usersService: UsersService, murmurs: Repository<Murmur>);
    getUser(id: number): Promise<{
        followCount: number;
        followedCount: number;
        murmur_count: number;
        user: import("../entities/user.entity").User;
    }>;
    userMurmurs(id: number, page?: string, limit?: string): Promise<{
        items: any;
        total: any;
        page: number;
        limit: number;
    }>;
    create(dto: {
        username: string;
        display_name: string;
        bio?: string;
    }): Promise<import("../entities/user.entity").User>;
}
