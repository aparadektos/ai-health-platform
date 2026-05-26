import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Ενεργοποίηση CORS: Επιτρέπει στο HTML frontend σου να στέλνει δεδομένα
app.enableCors({
    origin: true, // Αυτό επιτρέπει σε ΟΛΑ τα origins να στείλουν δεδομένα
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS', // Προσθέσαμε το OPTIONS
    credentials: true,
  });

  // Θυμήσου ότι το Codespace σου έδειξε πως τρέχει στην 3001
  await app.listen(process.env.PORT ?? 3001); 
}
bootstrap();