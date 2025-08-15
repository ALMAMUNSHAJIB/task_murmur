import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { Murmur } from 'src/entities/murmur.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    @InjectRepository(Murmur) private murmurs: Repository<Murmur>,
  ) {}

  @Get(':id')
  async getUser(@Param('id') id: number) {
    const user = await this.usersService.findById(+id);
    const counts = await this.usersService.counts(+id);
    return { user, ...counts };
  }

  @Get(':id/murmurs')
  async userMurmurs(@Param('id') id: number, @Query('page') page = '1', @Query('limit') limit = '10') {
    return this.usersService.listOwnMurmurs(+id, this.murmurs, +page, +limit);
  }

  @Post()
  async create(@Body() dto: { username: string; display_name: string; bio?: string }) {
    return this.usersService.create(dto.username, dto.display_name, dto.bio);
  }
}
