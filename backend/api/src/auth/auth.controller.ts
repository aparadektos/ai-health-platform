import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register-patient')
  async registerPatient(@Body() body: any) {
    return await this.authService.registerPatient({
      email: body.email,
      pass: body.password,
      firstName: body.firstName,
      lastName: body.lastName,
      dob: body.dob,
      gender: body.gender
    });
  }

  @Post('login')
  async login(@Body() body: any) {
    return await this.authService.login(body.email, body.password);
  }

  @UseGuards(JwtAuthGuard)
  @Post('vitals')
  async saveVitals(@Request() req, @Body() body: any) {
    // Στέλνουμε όλο το body στο service για να τα διαχειριστεί
    const savedData = await this.authService.saveMeasurement(req.user.userId, body);

    return {
      message: 'Τα δεδομένα καταγράφηκαν επιτυχώς στη βάση',
      data: savedData
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get('vitals')
  async getVitalsHistory(@Request() req) {
    const history = await this.authService.getMeasurements(req.user.userId);
    return {
      message: 'Ιστορικό ανακτήθηκε επιτυχώς',
      count: history.length,
      data: history
    };
  }
}