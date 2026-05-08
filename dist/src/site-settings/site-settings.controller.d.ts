import { SiteSettingsService } from './site-settings.service';
import { CreateSiteSettingDto } from './dto/create-site-setting.dto';
import { UpdateSiteSettingDto } from './dto/update-site-setting.dto';
export declare class SiteSettingsController {
    private readonly siteSettingsService;
    constructor(siteSettingsService: SiteSettingsService);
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
    findByKey(key: string): import(".prisma/client").Prisma.Prisma__SiteSettingsClient<{
        id: string;
        description: string | null;
        updatedAt: Date;
        key: string;
        value: string;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__SiteSettingsClient<{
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
