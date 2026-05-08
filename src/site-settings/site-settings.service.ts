import { Injectable } from '@nestjs/common';
import { CreateSiteSettingDto } from './dto/create-site-setting.dto';
import { UpdateSiteSettingDto } from './dto/update-site-setting.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SiteSettingsService {
  constructor(private prisma: PrismaService) {}

  create(createSiteSettingDto: CreateSiteSettingDto) {
    return this.prisma.siteSettings.create({ data: createSiteSettingDto as any });
  }

  findAll() {
    return this.prisma.siteSettings.findMany();
  }

  findOne(id: string) {
    return this.prisma.siteSettings.findUnique({ where: { id } });
  }

  findByKey(key: string) {
    return this.prisma.siteSettings.findUnique({ where: { key } });
  }

  update(id: string, updateSiteSettingDto: UpdateSiteSettingDto) {
    return this.prisma.siteSettings.update({ where: { id }, data: updateSiteSettingDto as any });
  }

  remove(id: string) {
    return this.prisma.siteSettings.delete({ where: { id } });
  }
}
