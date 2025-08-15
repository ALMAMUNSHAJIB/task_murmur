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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const follow_entity_1 = require("../entities/follow.entity");
const murmur_entity_1 = require("../entities/murmur.entity");
const user_entity_1 = require("../entities/user.entity");
const typeorm_2 = require("typeorm");
let UsersService = class UsersService {
    constructor(users, follows, murmurs) {
        this.users = users;
        this.follows = follows;
        this.murmurs = murmurs;
    }
    async findById(id) {
        const u = await this.users.findOne({ where: { id } });
        if (!u)
            throw new common_1.NotFoundException('User not found');
        return u;
    }
    async counts(id) {
        const followCount = await this.follows.count({ where: { follower_id: id } });
        const followedCount = await this.follows.count({ where: { followee_id: id } });
        const murmur_count = await this.murmurs.count({ where: { id } });
        return { followCount, followedCount, murmur_count };
    }
    async listOwnMurmurs(id, repo, page = 1, limit = 10) {
        const [items, total] = await repo.findAndCount({
            where: { user_id: id },
            order: { id: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
            relations: ['user'],
        });
        return { items, total, page, limit };
    }
    async create(username, display_name, bio) {
        const u = this.users.create({ username, display_name, bio });
        return this.users.save(u);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(follow_entity_1.Follow)),
    __param(2, (0, typeorm_1.InjectRepository)(murmur_entity_1.Murmur)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map