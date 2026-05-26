import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'supersecret',
    });
  }

  async validate(payload: any) {
    // Αν το token είναι έγκυρο, τα δεδομένα του επιστρέφονται εδώ.
    // Το NestJS θα τα προσθέσει αυτόματα στο `req.user`
    return { userId: payload.sub, email: payload.email };
  }
}