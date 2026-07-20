import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ChatMessageRole } from '@marketplace-inmobiliario/shared-types';

@UseGuards(JwtAuthGuard)
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get(':propertyId')
  async getMessages(@Param('propertyId') propertyId: string) {
    return this.chatService.getMessagesByProperty(propertyId);
  }

  @Post(':propertyId')
  async sendMessage(
    @Param('propertyId') propertyId: string,
    @Request() req: any,
    @Body() body: { content: string; isSellerResponse?: boolean },
  ) {
    // Si isSellerResponse es true, el rol es ASSISTANT
    const role = body.isSellerResponse ? ChatMessageRole.ASSISTANT : ChatMessageRole.USER;
    return this.chatService.sendMessage(propertyId, req.user.id, body.content, role);
  }
}
