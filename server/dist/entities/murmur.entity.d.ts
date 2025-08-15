import { User } from './user.entity';
import { Like } from './like.entity';
export declare class Murmur {
    id: number;
    user_id: number;
    user: User;
    text: string;
    like_count: number;
    likes: Like[];
}
