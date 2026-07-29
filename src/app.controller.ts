import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getRoot() {
    return {
      success: true,
      message: 'RiverCash Loans Backend API is running successfully.',
    };
  }
}
