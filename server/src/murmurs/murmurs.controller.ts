import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { MurmursService } from './murmurs.service';
import { CurrentUser } from 'src/common/current-user.decorator';
import { CurrentUserGuard } from 'src/common/current-user.guard';

@Controller()
export class MurmursController {
  constructor(private readonly service: MurmursService) {}

  @Get('murmurs')
  async list(@Query('page') page = '1', @Query('limit') limit = '10', @CurrentUser() user?: any) {
    // If header is present (guard not required), 
    const userId = user?.id ?? null;
    return this.service.timeline(userId, +page, +limit);
  }

  @Get('murmurs/:id')
  async get(@Param('id') id: number) { return this.service.get(+id); }

  @UseGuards(CurrentUserGuard)
  @Post('me/murmurs')
  async create(@CurrentUser() user: any, @Body() dto: { text: string }) {
    return this.service.create(user.id, dto.text);
  }

  @UseGuards(CurrentUserGuard)
  @Delete('me/murmurs/:id')
  async del(@CurrentUser() user: any, @Param('id') id: number) {
    return this.service.remove(user.id, +id);
  }

  @UseGuards(CurrentUserGuard)
  @Post('murmurs/:id/like')
  async like(@CurrentUser() user: any, @Param('id') id: number) {
    return this.service.like(user.id, +id);
  }

  @UseGuards(CurrentUserGuard)
  @Delete('murmurs/:id/like')
  async unlike(@CurrentUser() user: any, @Param('id') id: number) {
    return this.service.unlike(user.id, +id);
  }
}
