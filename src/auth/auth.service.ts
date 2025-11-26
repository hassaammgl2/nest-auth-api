import { Injectable } from "@nestjs/common";
import { RegisterDto } from "./dto/register.dto";
import { UserService } from "src/user/user.service";

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

  register(data: RegisterDto) {
    return this.userService.getUserByEmail(data.email);
  }
}
