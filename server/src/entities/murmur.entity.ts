import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { Like } from './like.entity';


@Entity('murmurs')
export class Murmur {
  @PrimaryGeneratedColumn({ type: 'bigint' }) id: number;

  @Column({ type: 'bigint' }) user_id: number;
  @ManyToOne(() => User, u => u.murmurs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ length: 280 }) text: string;
  @Column({ default: 0 }) like_count: number;

  @OneToMany(() => Like, l => l.murmur) likes: Like[];
}
