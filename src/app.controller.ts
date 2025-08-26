import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('payment')
  getPaymentHandler() {
    return this.appService.getPayment();
  }

  @Get('cart')
  getCartHandler() {
    return this.appService.getCart();
  }

  @Get('payment/:s')
  returnStringHandler(@Param('s') s: string) {
    return this.appService.returnStringPayment(s);
  }
}
