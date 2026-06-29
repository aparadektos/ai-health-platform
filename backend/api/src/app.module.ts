import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [AuthModule, PrismaModule],
  controllers: [],
  providers: [], // Βεβαιώσου ότι ΔΕΝ υπάρχει APP_GUARD εδώ
})
export class AppModule {}