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
exports.MurmursController = void 0;
const common_1 = require("@nestjs/common");
const murmurs_service_1 = require("./murmurs.service");
const current_user_decorator_1 = require("../common/current-user.decorator");
const current_user_guard_1 = require("../common/current-user.guard");
let MurmursController = class MurmursController {
    constructor(service) {
        this.service = service;
    }
    async list(page = '1', limit = '10', user) {
        const userId = user?.id ?? null;
        return this.service.timeline(userId, +page, +limit);
    }
    async get(id) { return this.service.get(+id); }
    async create(user, dto) {
        return this.service.create(user.id, dto.text);
    }
    async del(user, id) {
        return this.service.remove(user.id, +id);
    }
    async like(user, id) {
        return this.service.like(user.id, +id);
    }
    async unlike(user, id) {
        return this.service.unlike(user.id, +id);
    }
};
exports.MurmursController = MurmursController;
__decorate([
    (0, common_1.Get)('murmurs'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], MurmursController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('murmurs/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], MurmursController.prototype, "get", null);
__decorate([
    (0, common_1.UseGuards)(current_user_guard_1.CurrentUserGuard),
    (0, common_1.Post)('me/murmurs'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], MurmursController.prototype, "create", null);
__decorate([
    (0, common_1.UseGuards)(current_user_guard_1.CurrentUserGuard),
    (0, common_1.Delete)('me/murmurs/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], MurmursController.prototype, "del", null);
__decorate([
    (0, common_1.UseGuards)(current_user_guard_1.CurrentUserGuard),
    (0, common_1.Post)('murmurs/:id/like'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], MurmursController.prototype, "like", null);
__decorate([
    (0, common_1.UseGuards)(current_user_guard_1.CurrentUserGuard),
    (0, common_1.Delete)('murmurs/:id/like'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], MurmursController.prototype, "unlike", null);
exports.MurmursController = MurmursController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [murmurs_service_1.MurmursService])
], MurmursController);
//# sourceMappingURL=murmurs.controller.js.map