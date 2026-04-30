import { Controller, Get, Param, Post, Body } from '@nestjs/common';

@Controller('episodes')
export class EpisodesController {
  @Get()
  getEpisodes() {
    return 'This action returns all episodes';
  }
  @Get(':id')
  getEpisodeById(@Param('id') id: string) {
    return `This action returns a single episode by id ${id}`;
  }
  @Post()
  createEpisode() {
    return 'This action creates a new episode';
  }
  @Post('/create')
  createEpisde(@Body() body: any) {
    return body;
  }
}
