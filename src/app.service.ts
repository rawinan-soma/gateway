import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AppService {
  constructor(
    @Inject('PAYMENT_SERVICE') private readonly payment: ClientProxy,

    @Inject('CART_SERVICE') private readonly cart: ClientProxy,
  ) {}
  getHello(): string {
    return 'Hello World!';
  }

  getPayment() {
    return this.payment.send({ cmd: 'get/payment' }, {});
  }

  getCart() {
    return this.cart.send({ cmd: 'get/cart' }, {});
  }

  returnStringPayment(s: string) {
    return this.payment.send({ cmd: 'post/payment' }, { s });
  }
}
