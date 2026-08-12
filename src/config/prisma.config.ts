import "dotenv/config"
import {defineConfig,env} from 'prisma/config'
import { PrismaClient, } from "../generated/client.js"
export default defineConfig({
    schema:'prisma/schema.prisma',
    datasource:{
        url:env("DATABASE_URL")
    }
})