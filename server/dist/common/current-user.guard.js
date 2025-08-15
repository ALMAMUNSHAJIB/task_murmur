"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentUserGuard = void 0;
const common_1 = require("@nestjs/common");
let CurrentUserGuard = class CurrentUserGuard {
    canActivate(ctx) {
        const req = ctx.switchToHttp().getRequest();
        const id = req.header('x-user-id');
        if (!id)
            throw new common_1.UnauthorizedException('X-User-Id header required');
        req.user = { id: Number(id) };
        return true;
    }
};
exports.CurrentUserGuard = CurrentUserGuard;
exports.CurrentUserGuard = CurrentUserGuard = __decorate([
    (0, common_1.Injectable)()
], CurrentUserGuard);
//# sourceMappingURL=current-user.guard.js.map