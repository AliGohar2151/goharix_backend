import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SiteSettingsService } from './site-settings.service';
import { CreateSiteSettingDto } from './dto/create-site-setting.dto';
import { UpdateSiteSettingDto } from './dto/update-site-setting.dto';

@Controller('site-settings')
export class SiteSettingsController {
  constructor(private readonly siteSettingsService: SiteSettingsService) {}

  @Post()
  create(@Body() createSiteSettingDto: CreateSiteSettingDto) {
    return this.siteSettingsService.create(createSiteSettingDto);
  }

  @Get()
  findAll() {
    return this.siteSettingsService.findAll();
  }

  @Get('key/:key')
  findByKey(@Param('key') key: string) {
    return this.siteSettingsService.findByKey(key);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.siteSettingsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSiteSettingDto: UpdateSiteSettingDto) {
    return this.siteSettingsService.update(id, updateSiteSettingDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.siteSettingsService.remove(id);
  }
}
