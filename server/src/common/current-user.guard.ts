import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class CurrentUserGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest();
    const id = req.header('x-user-id');
    if (!id) throw new UnauthorizedException('X-User-Id header required');
    req.user = { id: Number(id) };
    return true;
    }
}
