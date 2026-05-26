import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async register(email: string, pass: string) {
    const existingUser = await this.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Το email χρησιμοποιείται ήδη.');
    }

    const hashedPassword = await bcrypt.hash(pass, 10);
    const user = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    return this.generateToken(user.id, user.email);
  }

  async login(email: string, pass: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Λάθος email ή κωδικός.');
    }

    const isPasswordValid = await bcrypt.compare(pass, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Λάθος email ή κωδικός.');
    }

    return this.generateToken(user.id, user.email);
  }

  async saveMeasurement(userId: string, data: { heartRate: number; spO2: number }) {
    const measurement = await this.prisma.measurement.create({
      data: {
        heartRate: data.heartRate,
        spO2: data.spO2,
        userId: userId,
      },
    });

    return measurement;
  }

  // ΝΕΑ ΜΕΘΟΔΟΣ: Φέρνει το ιστορικό μετρήσεων
  async getMeasurements(userId: string) {
    const measurements = await this.prisma.measurement.findMany({
      where: { userId: userId },
      orderBy: { createdAt: 'desc' }, // Ταξινομημένα από το πιο πρόσφατο
    });

    return measurements;
  }

  private generateToken(userId: string, email: string) {
    const payload = { sub: userId, email };
    return {
      access_token: this.jwtService.sign(payload),
      user: { id: userId, email }
    };
  }
}