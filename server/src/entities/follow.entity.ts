import { Entity, Column, ManyToOne, JoinColumn, PrimaryColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('follows')
export class Follow {
  @PrimaryColumn({ type: 'bigint' }) follower_id: number;
  @PrimaryColumn({ type: 'bigint' }) followee_id: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'follower_id' }) follower: User;
  @ManyToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'followee_id' }) followee: User;
}
