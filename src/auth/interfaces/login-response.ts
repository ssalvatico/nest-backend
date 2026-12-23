import { UserResponseDto } from "../dto/index.js";

export interface LoginResponse {
    user: UserResponseDto;
    token: string;
}