import { Module } from '@nestjs/common';
import { MurmursService } from './murmurs.service';
import { MurmursController } from './murmurs.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Follow } from 'src/entities/follow.entity';
import { Murmur } from 'src/entities/murmur.entity';
import { Like } from 'src/entities/like.entity';


@Module({
  imports: [TypeOrmModule.forFeature([Murmur, Like, Follow])],
  controllers: [MurmursController],
  providers: [MurmursService],
  exports: [MurmursService],
})
export class MurmursModule {}
