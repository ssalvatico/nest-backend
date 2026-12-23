import { AuthGuard } from './guards/auth.guard.js';
import { AuthService } from './auth.service.js';
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto, LoginUserDto, RegisterUserDto, UserResponseDto } from './dto/index.js'
import type { LoginResponse } from './interfaces/login-response.js';
import { User } from './entities/user.entity.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  //?----------------------------findall----------------------------
  @UseGuards( AuthGuard )
  @Get()
  findAll( @Request() req: Request ) {
    const user = (req as any)['user'] as User; //TODO Buscar otra manera para no usar un casteo
    return this.authService.findAll();
  }
  
  //?----------------------------create/register/login----------------------------
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    console.log(createUserDto);
    return this.authService.create(createUserDto);
  }
  
  @Post('/register')
  register(
    @Body()
    registerUserDto:RegisterUserDto
  ){
    return this.authService.register( registerUserDto );
  }
  
  @Post('/login')
  login(
    @Body()
    loginUserDto:LoginUserDto
  ){
    return this.authService.login( loginUserDto );
  }

  @UseGuards( AuthGuard )
  @Get('/check-token')
  checkToken(@Request() req: Request): LoginResponse{
    const user = (req as any)['user'] as UserResponseDto;
    return {
      user,
      token: this.authService.getJWTToken({ id : user._id! }), //TODO buscar manera para no usar el "!"
    };
  }


  //?----------------------------no usados----------------------------
  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.authService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
  //   return this.authService.update(+id, updateUserDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.authService.remove(+id);
  // }
}
