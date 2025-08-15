import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Murmur } from './murmur.entity';
import { Follow } from './follow.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint' }) id: number;

  @Column({ unique: true }) username: string;
  @Column() display_name: string;
  @Column({ nullable: true }) bio?: string;

  @OneToMany(() => Murmur, m => m.user) murmurs: Murmur[];
  @OneToMany(() => Follow, f => f.follower) following: Follow[];
  @OneToMany(() => Follow, f => f.followee) followers: Follow[];
}
