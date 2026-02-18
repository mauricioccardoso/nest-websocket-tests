import {
  Body,
  ConflictException,
  Controller,
  HttpCode,
  Post,
  UsePipes,
} from '@nestjs/common';
import { hash } from 'bcryptjs';
import { z } from 'zod';
import { ZodValidationPipe } from '../pipes/zod-validation.pipe';
import { PrismaService } from '../prisma/prisma.service';

const createAccountBodySchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
});

type CreateAccountBody = z.infer<typeof createAccountBodySchema>;

@Controller('/accounts')
export class CreateAccountController {
  constructor(private prisma: PrismaService) {}

  @HttpCode(201)
  @Post()
  @UsePipes(new ZodValidationPipe(createAccountBodySchema))
  async createAccount(@Body() body: CreateAccountBody) {
    const { name, email, password } = body;
    -(await this.verifyEmailExists(email));

    return await this.createdAccount({ name, email, password });
  }

  async verifyEmailExists(email: string) {
    const userWithSameEmail = await this.prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (userWithSameEmail) {
      throw new ConflictException('Email already in use');
    }
  }

  async createdAccount({ name, email, password }: CreateAccountBody) {
    const hashedPassword = await hash(password, 8);

    return await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });
  }
}
