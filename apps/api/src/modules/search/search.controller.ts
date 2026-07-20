import { Controller, Post, Body } from '@nestjs/common';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Post('conversational')
  async conversationalSearch(@Body('query') query: string) {
    return this.searchService.conversationalSearch(query);
  }
}
