import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Follow } from 'src/entities/follow.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FollowsService {
  constructor(@InjectRepository(Follow) private follows: Repository<Follow>) {}

  async follow(follower: number, followee: number) {
    if (follower === followee) return { ok: true };
    await this.follows.save({ follower_id: follower, followee_id: followee }).catch(() => {});
    return { ok: true };
  }
  async unfollow(follower: number, followee: number) {
    await this.follows.delete({ follower_id: follower, followee_id: followee });
    return { ok: true };
  }
}
