import {prisma} from "../../config/psDB.js"
import type { IUserRepository,UserResponseDto } from "../interfaces/user.repository.js"
import {Role,type User} from "../../generated/client.js"
export class PostgresUserRepository implements IUserRepository{
    async create(user: { email: string; name: string; password: string; role: Role; }): Promise<User> {
        let data = prisma.user.create({
           data:user
        })
        return data
    }

    async findByEmail(email: string): Promise<User | null> {
        let data = prisma.user.findUnique({
            where:{email}
        })
        return data;
    }

    async findById(id: string): Promise<User | null> {
        let data = prisma.user.findUnique({
            where:{id}
        })
        return data
    }

    async findAllUserExceptAdmin(): Promise<UserResponseDto[]> {
        return prisma.user.findMany({
            where:{
                role:{
                    not:"ADMIN",
                }
            },
            
            select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
            createAt: true,
        }
        });
    }

    async updateUser(id: string, data: Partial<User>): Promise<User> {
        return prisma.user.update({
            where:{id},
            data
        })
    }


}