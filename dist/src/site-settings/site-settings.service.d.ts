import { CreateSiteSettingDto } from './dto/create-site-setting.dto';
import { UpdateSiteSettingDto } from './dto/update-site-setting.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class SiteSettingsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createSiteSettingDto: CreateSiteSettingDto): import(".prisma/client").Prisma.Prisma__SiteSettingsClient<{
        id: string;
        description: string | null;
        updatedAt: Date;
        key: string;
        value: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        description: string | null;
        updatedAt: Date;
        key: string;
        value: string;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__SiteSettingsClient<{
        id: string;
        description: string | null;
        updatedAt: Date;
        key: string;
        value: string;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    findByKey(key: string): import(".prisma/client").Prisma.Prisma__SiteSettingsClient<{
        id: string;
        description: string | null;
        updatedAt: Date;
        key: string;
        value: string;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, updateSiteSettingDto: UpdateSiteSettingDto): import(".prisma/client").Prisma.Prisma__SiteSettingsClient<{
        id: string;
        description: string | null;
        updatedAt: Date;
        key: string;
        value: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__SiteSettingsClient<{
        id: string;
        description: string | null;
        updatedAt: Date;
        key: string;
        value: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
