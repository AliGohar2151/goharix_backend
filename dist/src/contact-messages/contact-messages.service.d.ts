import { CreateContactMessageDto } from './dto/create-contact-message.dto';
import { UpdateContactMessageDto } from './dto/update-contact-message.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class ContactMessagesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createContactMessageDto: CreateContactMessageDto): import(".prisma/client").Prisma.Prisma__ContactMessageClient<{
        id: string;
        createdAt: Date;
        name: string;
        email: string;
        company: string | null;
        message: string;
        status: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        name: string;
        email: string;
        company: string | null;
        message: string;
        status: string;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__ContactMessageClient<{
        id: string;
        createdAt: Date;
        name: string;
        email: string;
        company: string | null;
        message: string;
        status: string;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, updateContactMessageDto: UpdateContactMessageDto): import(".prisma/client").Prisma.Prisma__ContactMessageClient<{
        id: string;
        createdAt: Date;
        name: string;
        email: string;
        company: string | null;
        message: string;
        status: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__ContactMessageClient<{
        id: string;
        createdAt: Date;
        name: string;
        email: string;
        company: string | null;
        message: string;
        status: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
