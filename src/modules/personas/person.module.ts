import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PostgresModule } from "src/database/postgres.module";
import { PersonService } from "./services/Person.service";
import { PersonRepository } from "./repositories/person.repository";
import { PersonController } from "./controllers/person.controller";

@Module({
    imports: [ConfigModule, PostgresModule],
    controllers: [PersonController],
    providers: [PersonService, PersonRepository]
})
export class PersonModule {}