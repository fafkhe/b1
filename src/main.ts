import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
   origin: '*', // specify the allowed origin
   methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // specify the allowed HTTP methods
   allowedHeaders: '*', // Permitted request headers
 });
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
