import { User } from './user.entity';
export declare class Follow {
    follower_id: number;
    followee_id: number;
    follower: User;
    followee: User;
}
