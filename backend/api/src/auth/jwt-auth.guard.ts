import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    
    // ΑΥΤΗ ΕΙΝΑΙ Η ΛΥΣΗ: Αν το αίτημα είναι τύπου OPTIONS (preflight), άφησέ το να περάσει
    if (request.method === 'OPTIONS') {
      return true;
    }
    
    return super.canActivate(context);
  }
}