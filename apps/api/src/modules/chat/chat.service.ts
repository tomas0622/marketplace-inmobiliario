import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatMessage } from '../leads/entities/chat-message.entity';
import { ChatMessageRole } from '@marketplace-inmobiliario/shared-types';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatMessage)
    private chatRepository: Repository<ChatMessage>,
  ) {}

  async sendMessage(
    propertyId: string,
    userId: string,
    content: string,
    role: ChatMessageRole = ChatMessageRole.USER,
  ): Promise<ChatMessage> {
    const message = this.chatRepository.create({
      property: { id: propertyId },
      user: { id: userId }, // El buyer siempre es el user. Si responde el vendedor, el role será ASSISTANT (hack MVP)
      role,
      content,
    });
    return this.chatRepository.save(message);
  }

  async getMessagesByProperty(propertyId: string): Promise<ChatMessage[]> {
    return this.chatRepository.find({
      where: { property: { id: propertyId } },
      order: { created_at: 'ASC' },
      relations: ['user'],
    });
  }
}
