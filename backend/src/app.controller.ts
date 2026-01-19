import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return { message: 'StudyShare API is working!' };
  }

  @Get('materials')
  getMaterials() {
    return [
      { id: 1, title: 'Math notes', author: 'Student A' },
      { id: 2, title: 'Physics presentation', author: 'Student B' }
    ];
  }
}
