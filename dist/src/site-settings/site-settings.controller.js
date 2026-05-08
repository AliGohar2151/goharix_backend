"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiteSettingsController = void 0;
const common_1 = require("@nestjs/common");
const site_settings_service_1 = require("./site-settings.service");
const create_site_setting_dto_1 = require("./dto/create-site-setting.dto");
const update_site_setting_dto_1 = require("./dto/update-site-setting.dto");
let SiteSettingsController = class SiteSettingsController {
    siteSettingsService;
    constructor(siteSettingsService) {
        this.siteSettingsService = siteSettingsService;
    }
    create(createSiteSettingDto) {
        return this.siteSettingsService.create(createSiteSettingDto);
    }
    findAll() {
        return this.siteSettingsService.findAll();
    }
    findByKey(key) {
        return this.siteSettingsService.findByKey(key);
    }
    findOne(id) {
        return this.siteSettingsService.findOne(id);
    }
    update(id, updateSiteSettingDto) {
        return this.siteSettingsService.update(id, updateSiteSettingDto);
    }
    remove(id) {
        return this.siteSettingsService.remove(id);
    }
};
exports.SiteSettingsController = SiteSettingsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_site_setting_dto_1.CreateSiteSettingDto]),
    __metadata("design:returntype", void 0)
], SiteSettingsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SiteSettingsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('key/:key'),
    __param(0, (0, common_1.Param)('key')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SiteSettingsController.prototype, "findByKey", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SiteSettingsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_site_setting_dto_1.UpdateSiteSettingDto]),
    __metadata("design:returntype", void 0)
], SiteSettingsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SiteSettingsController.prototype, "remove", null);
exports.SiteSettingsController = SiteSettingsController = __decorate([
    (0, common_1.Controller)('site-settings'),
    __metadata("design:paramtypes", [site_settings_service_1.SiteSettingsService])
], SiteSettingsController);
//# sourceMappingURL=site-settings.controller.js.map