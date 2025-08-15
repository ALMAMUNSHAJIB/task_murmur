import { Murmur } from './murmur.entity';
import { Follow } from './follow.entity';
export declare class User {
    id: number;
    username: string;
    display_name: string;
    bio?: string;
    murmurs: Murmur[];
    following: Follow[];
    followers: Follow[];
}
