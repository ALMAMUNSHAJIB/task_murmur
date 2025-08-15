import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { FollowsService } from './follows.service';
import { CurrentUser } from 'src/common/current-user.decorator';
import { CurrentUserGuard } from 'src/common/current-user.guard';

@UseGuards(CurrentUserGuard)
@Controller('me')
export class FollowsController {
  constructor(private readonly service: FollowsService) {}

  @Post('follow/:userId')
  async follow(@CurrentUser() user: any, @Param('userId') userId: number) {
    return this.service.follow(user.id, +userId);
  }
  @Delete('follow/:userId')
  async unfollow(@CurrentUser() user: any, @Param('userId') userId: number) {
    return this.service.unfollow(user.id, +userId);
  }
}