import 'dotenv/config'; // <-- ΑΥΤΗ Η ΓΡΑΜΜΗ ΛΥΝΕΙ ΤΟ ΠΡΟΒΛΗΜΑ
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ΕΝΕΡΓΟΠΟΙΗΣΗ CORS - Πρόσθεσε αυτόν τον κώδικα
  app.enableCors({
    origin: '*', // Επιτρέπει κλήσεις από οποιοδήποτε frontend (π.χ. το port 8080)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  await app.listen(3001);
}
bootstrap();