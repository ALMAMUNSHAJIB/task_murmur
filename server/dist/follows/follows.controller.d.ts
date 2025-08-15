import { FollowsService } from './follows.service';
export declare class FollowsController {
    private readonly service;
    constructor(service: FollowsService);
    follow(user: any, userId: number): Promise<{
        ok: boolean;
    }>;
    unfollow(user: any, userId: number): Promise<{
        ok: boolean;
    }>;
}
