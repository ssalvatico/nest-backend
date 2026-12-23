import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CreateUserDto, UpdateUserDto, LoginUserDto, RegisterUserDto } from './dto/index.js'
import { AuthGuard } from './guards/auth.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  @UseGuards( AuthGuard )
  @Get()
  findAll( @Request() req: Request ) {
    const user = (req as any)['user']; //TODO Buscar otra manera para no usar un casteo
    return user;
    return this.authService.findAll();
  }
  
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authService.findOne(+id);
  }
  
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

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.authService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}
