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
exports.MurmursService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const follow_entity_1 = require("../entities/follow.entity");
const like_entity_1 = require("../entities/like.entity");
const murmur_entity_1 = require("../entities/murmur.entity");
const typeorm_2 = require("typeorm");
let MurmursService = class MurmursService {
    constructor(murmurs, likes, follows) {
        this.murmurs = murmurs;
        this.likes = likes;
        this.follows = follows;
    }
    async create(userId, text) {
        const m = this.murmurs.create({ user_id: userId, text });
        return this.murmurs.save(m);
    }
    async remove(userId, murmurId) {
        const m = await this.murmurs.findOne({ where: { id: murmurId } });
        if (!m)
            throw new common_1.NotFoundException();
        if (m.user_id !== userId)
            throw new common_1.ForbiddenException('Not your murmur');
        await this.murmurs.delete(murmurId);
        return { ok: true };
    }
    async get(id) {
        const m = await this.murmurs.findOne({ where: { id }, relations: ['user'] });
        if (!m)
            throw new common_1.NotFoundException();
        return m;
    }
    async like(userId, murmurId) {
        await this.likes.save({ user_id: userId, murmur_id: murmurId }).catch(() => { });
        const count = await this.likes.count({ where: { murmur_id: murmurId } });
        await this.murmurs.update(murmurId, { like_count: count });
        return { like_count: count };
    }
    async unlike(userId, murmurId) {
        await this.likes.delete({ user_id: userId, murmur_id: murmurId });
        const count = await this.likes.count({ where: { murmur_id: murmurId } });
        await this.murmurs.update(murmurId, { like_count: count });
        return { like_count: count };
    }
    async timeline(userId, page = 1, limit = 10) {
        let userIds = undefined;
        if (userId) {
            const f = await this.follows.find({ where: { follower_id: userId } });
            userIds = [userId, ...f.map(x => x.followee_id)];
        }
        const where = userIds ? { user_id: (0, typeorm_2.In)(userIds) } : {};
        const [items, total] = await this.murmurs.findAndCount({
            where,
            order: { id: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
            relations: ['user'],
        });
        return { items, total, page, limit };
    }
};
exports.MurmursService = MurmursService;
exports.MurmursService = MurmursService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(murmur_entity_1.Murmur)),
    __param(1, (0, typeorm_1.InjectRepository)(like_entity_1.Like)),
    __param(2, (0, typeorm_1.InjectRepository)(follow_entity_1.Follow)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], MurmursService);
//# sourceMappingURL=murmurs.service.js.map