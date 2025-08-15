import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class CurrentUserGuard implements CanActivate {
    canActivate(ctx: ExecutionContext): boolean;
}
