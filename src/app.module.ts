import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { env } from 'node:process';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(env.MONGO_URI!),
    
    
    AuthModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}