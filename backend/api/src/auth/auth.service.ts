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

  async registerPatient(data: { email: string, pass: string, firstName: string, lastName: string, dob: string, gender: string }) {
    const existingUser = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (existingUser) {
      throw new ConflictException('Το email χρησιμοποιείται ήδη.');
    }

    const hashedPassword = await bcrypt.hash(data.pass, 10);
    
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        role: 'PATIENT',
        patientProfile: {
          create: {
            firstName: data.firstName,
            lastName: data.lastName,
            dateOfBirth: new Date(data.dob),
            gender: data.gender
          }
        }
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

  async saveMeasurement(userId: string, data: any) {
    const measurement = await this.prisma.measurement.create({
      data: {
        userId: userId,
        source: data.source || 'MANUAL', 
        
        // Ζωτικά Σημεία
        heartRate: data.heartRate ? parseInt(data.heartRate) : null,
        spO2: data.spO2 ? parseInt(data.spO2) : null,
        sbp: data.sbp ? parseInt(data.sbp) : null,
        dbp: data.dbp ? parseInt(data.dbp) : null,
        respiration: data.respiration ? parseInt(data.respiration) : null,
        temperature: data.temperature ? parseFloat(data.temperature) : null,
        weight: data.weight ? parseFloat(data.weight) : null,

        // AI Δείκτες
        hrv: data.hrv ? parseFloat(data.hrv) : null,
        stress: data.stress ? parseFloat(data.stress) : null,
        fatigue: data.fatigue ? parseFloat(data.fatigue) : null,
        stiffness: data.stiffness ? parseFloat(data.stiffness) : null,
        cardiacOutput: data.cardiacOutput ? parseFloat(data.cardiacOutput) : null,
        hydration: data.hydration ? parseFloat(data.hydration) : null,

        // Βιοχημικές
        cholesterol: data.cholesterol ? parseFloat(data.cholesterol) : null,
        glucose: data.glucose ? parseFloat(data.glucose) : null,
        ketone: data.ketone ? parseFloat(data.ketone) : null,
        lactate: data.lactate ? parseFloat(data.lactate) : null,
        uricAcid: data.uricAcid ? parseFloat(data.uricAcid) : null,

        // Σήμα
        ppgSignal: data.ppgSignal || []
      },
    });

    return measurement;
  }

  async getMeasurements(userId: string) {
    return await this.prisma.measurement.findMany({
      where: { userId: userId },
      orderBy: { createdAt: 'asc' },
    });
  }

  private generateToken(userId: string, email: string) {
    const payload = { sub: userId, email };
    return {
      access_token: this.jwtService.sign(payload),
      user: { id: userId, email }
    };
  }
}