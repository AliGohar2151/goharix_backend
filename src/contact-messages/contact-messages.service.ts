import { Injectable } from '@nestjs/common';
import { CreateContactMessageDto } from './dto/create-contact-message.dto';
import { UpdateContactMessageDto } from './dto/update-contact-message.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContactMessagesService {
  constructor(private prisma: PrismaService) {}

  create(createContactMessageDto: CreateContactMessageDto) {
    return this.prisma.contactMessage.create({ data: createContactMessageDto as any });
  }

  findAll() {
    return this.prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
  }

  findOne(id: string) {
    return this.prisma.contactMessage.findUnique({ where: { id } });
  }

  update(id: string, updateContactMessageDto: UpdateContactMessageDto) {
    return this.prisma.contactMessage.update({ where: { id }, data: updateContactMessageDto as any });
  }

  remove(id: string) {
    return this.prisma.contactMessage.delete({ where: { id } });
  }
}
