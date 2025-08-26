import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GlobalClientModule } from './global.client.module';
import { OrderModule } from './order/order.module';

@Module({
  imports: [GlobalClientModule, OrderModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
