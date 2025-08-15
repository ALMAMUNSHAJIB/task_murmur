"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMurmurDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_murmur_dto_1 = require("./create-murmur.dto");
class UpdateMurmurDto extends (0, mapped_types_1.PartialType)(create_murmur_dto_1.CreateMurmurDto) {
}
exports.UpdateMurmurDto = UpdateMurmurDto;
//# sourceMappingURL=update-murmur.dto.js.map