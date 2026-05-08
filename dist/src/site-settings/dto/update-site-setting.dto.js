"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSiteSettingDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_site_setting_dto_1 = require("./create-site-setting.dto");
class UpdateSiteSettingDto extends (0, mapped_types_1.PartialType)(create_site_setting_dto_1.CreateSiteSettingDto) {
}
exports.UpdateSiteSettingDto = UpdateSiteSettingDto;
//# sourceMappingURL=update-site-setting.dto.js.map