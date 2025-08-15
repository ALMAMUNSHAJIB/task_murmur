import { Entity, Column, ManyToOne, JoinColumn, PrimaryColumn } from 'typeorm';
import { User } from './user.entity';
import { Murmur } from './murmur.entity';

@Entity('likes')
export class Like {
  @PrimaryColumn({ type: 'bigint' }) user_id: number;
  @PrimaryColumn({ type: 'bigint' }) murmur_id: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user: User;
  @ManyToOne(() => Murmur, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'murmur_id' }) murmur: Murmur;
}
