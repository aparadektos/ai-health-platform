import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Το κάνουμε Global για να είναι διαθέσιμο σε όλη την εφαρμογή
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}