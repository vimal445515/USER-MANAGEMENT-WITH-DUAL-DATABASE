import type { UserResponseDto } from "../dto/user/userResponse.dto.ts";
import type { User } from "../generated/client.ts";

export class UserMapper {
    static toResponse(user:User):UserResponseDto{
        return {
            id:user.id,
            name:user.name,
            email:user.email,
            role:user.role,
            isActive:user.isActive,
            createAt:user.createAt
        }
    }

    static usersResposne(users:User[]):UserResponseDto[]{
        return users.map(user=>this.toResponse(user));
    }
}