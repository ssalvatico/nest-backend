import { BadRequestException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './entities/user.entity.js';
import { Model } from 'mongoose';
import * as bcryptjs from "bcryptjs";
import { LoginUserDto } from './dto/login-user.dto.js';
import { JwtService } from '@nestjs/jwt';
import { JWTPayload } from './interfaces/jwt-payload.js';

@Injectable()
export class AuthService {

  constructor(

    @InjectModel(User.name)
    private userModel: Model<User>,

    // @InjectModel()
    private jwtService: JwtService,
  ){}

  
  async create(createUserDto: CreateUserDto) {
    
    //* Pasos a seguir
    try {
      const {password, ...userData} = createUserDto;
      
  //$ 1. Encriptar la contraseña
      const newUser = new this.userModel({
        password: bcryptjs.hashSync(password, 10),
        ...userData,
      });
  
  //$ 2. Guardar el usuario
      await newUser.save();
      const {password:_, ...user} = newUser.toJSON();
      return user;
    }
    
    catch (error: unknown) {
      if (typeof error === 'object' && error !== null && 'code' in error) {
        if(error.code === 11000) {
          throw new BadRequestException(`${createUserDto.email} already exists.`);
        }
      }
      throw new InternalServerErrorException("Something terrible happened!");
      
    }    
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }

  async login( loginUserDto:LoginUserDto ){

    const { email, password } = loginUserDto;
    const user = await this.userModel.findOne({ email });
    if(!user || !bcryptjs.compareSync( password, user.password )){
      throw new UnauthorizedException("Email or password invalid.");
    }

    const { password:_, ...userData } = user.toJSON();

    return {
      user: userData,
      token: this.getJWTToken({ id: user.id }),
    };
    
    /**
     * User {_id, name, email, roles, }
     * token => XXXXXXXXXXXXXXXXXXXXX
     */
  }

  getJWTToken(payload: JWTPayload) {
    const token = this.jwtService.signAsync(payload);
    return token;
  }

}
