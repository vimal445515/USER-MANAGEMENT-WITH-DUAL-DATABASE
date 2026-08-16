import {prisma} from "../../config/psDB.js"
import type { IUserRepository,UserResponseDto } from "../interfaces/user.repository.js"
import {Role,type User} from "../../generated/client.js"
import { BaseRepository } from "../base/base.repository.ts"
export type createUserData = { email: string; name: string; password: string; role: Role; }
export class PostgresUserRepository extends BaseRepository<User,createUserData,Partial<User>> implements IUserRepository{
    protected model = prisma.user

    async findByEmail(email: string): Promise<User | null> {
        let data = this.model.findUnique({
            where:{email}
        })
        return data;
    }

    async findAllUserExceptAdmin(): Promise<User[]> {
        return this.model.findMany({
            where:{
                role:{
                    not:"ADMIN",
                }
            }
        });
    }

}