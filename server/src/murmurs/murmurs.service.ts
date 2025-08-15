import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMurmurDto } from './dto/create-murmur.dto';
import { UpdateMurmurDto } from './dto/update-murmur.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Follow } from 'src/entities/follow.entity';
import { Like } from 'src/entities/like.entity';
import { Murmur } from 'src/entities/murmur.entity';
import { Repository, In } from 'typeorm';

@Injectable()
export class MurmursService {
  constructor(
    @InjectRepository(Murmur) private murmurs: Repository<Murmur>,
    @InjectRepository(Like) private likes: Repository<Like>,
    @InjectRepository(Follow) private follows: Repository<Follow>,
  ) {}

  async create(userId: number, text: string) {
    const m = this.murmurs.create({ user_id: userId, text });
    return this.murmurs.save(m);
  }

  async remove(userId: number, murmurId: number) {
    const m = await this.murmurs.findOne({ where: { id: murmurId } });
    if (!m) throw new NotFoundException();
    if (m.user_id !== userId) throw new ForbiddenException('Not your murmur');
    await this.murmurs.delete(murmurId);
    return { ok: true };
  }

  async get(id: number) {
    const m = await this.murmurs.findOne({ where: { id }, relations: ['user'] });
    if (!m) throw new NotFoundException();
    return m;
  }

  async like(userId: number, murmurId: number) {
    await this.likes.save({ user_id: userId, murmur_id: murmurId }).catch(() => {});
    const count = await this.likes.count({ where: { murmur_id: murmurId } });
    await this.murmurs.update(murmurId, { like_count: count });
    return { like_count: count };
  }
  async unlike(userId: number, murmurId: number) {
    await this.likes.delete({ user_id: userId, murmur_id: murmurId });
    const count = await this.likes.count({ where: { murmur_id: murmurId } });
    await this.murmurs.update(murmurId, { like_count: count });
    return { like_count: count };
  }

  async timeline(userId: number | null, page = 1, limit = 10) {
    let userIds: number[] | undefined = undefined;
    if (userId) {
      const f = await this.follows.find({ where: { follower_id: userId } });
      userIds = [userId, ...f.map(x => x.followee_id)];
    }
    const where = userIds ? { user_id: In(userIds) } : {};
    const [items, total] = await this.murmurs.findAndCount({
      where,
      order: { id: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
      relations: ['user'],
    });
    return { items, total, page, limit };
  }
}
