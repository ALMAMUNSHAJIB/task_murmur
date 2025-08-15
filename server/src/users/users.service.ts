import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Follow } from 'src/entities/follow.entity';
import { Murmur } from 'src/entities/murmur.entity';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
constructor(
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(Follow) private follows: Repository<Follow>,
    @InjectRepository(Murmur) private murmurs: Repository<Murmur>,
  ) {}

  async findById(id: number) {
    const u = await this.users.findOne({ where: { id } });
    if (!u) throw new NotFoundException('User not found');
    return u;
  }

  async counts(id: number) {
    const followCount = await this.follows.count({ where: { follower_id: id } });
    const followedCount = await this.follows.count({ where: { followee_id: id } });
    const murmur_count = await this.murmurs.count({ where: { id } });
    return { followCount, followedCount, murmur_count };
  }

  async listOwnMurmurs(id: number, repo: any, page = 1, limit = 10) {
    const [items, total] = await repo.findAndCount({
      where: { user_id: id },
      order: { id: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
      relations: ['user'],
    });
    return { items, total, page, limit };
  }

  async create(username: string, display_name: string, bio?: string) {
    const u = this.users.create({ username, display_name, bio });
    return this.users.save(u);
  }
}
