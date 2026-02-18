import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Env } from './env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: false,
  });

  const configService = app.get<ConfigService<Env, true>>(ConfigService);
  const port = configService.get('PORT', { infer: true });
  const portDocker = configService.get('PORT_DOCKER', { infer: true });

  await app.listen(port);

  console.log(`Docker: http://localhost:${port}`);
  console.log(`Running on: http://localhost:${portDocker}`);
  console.log(`Prisma Studio: http://localhost:9001`);
}
bootstrap();
