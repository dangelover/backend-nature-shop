import { Injectable } from "@nestjs/common";
import { PostgresService } from "src/database/postgres.service";
import { Person } from "../interfaces/Person.interface";
import { PersonDB } from "../interfaces/entity/PersonDB.interface";
import { PersonMapper } from "../mappers/Person.mapper";
import { UpdatePersonParams } from "../interfaces/UpdatePerson.interface";
import { User } from "src/modules/auth/interfaces/UserCreated.interface";
import { UserDB } from "../interfaces/entity/UserDB.interface";

@Injectable()
export class PersonRepository {
    constructor(private readonly db: PostgresService) {}
    async obtenerPersona(idUsuario: number): Promise<Person> {
        const result: PersonDB[]= await this.db.executeFunction<PersonDB>(
            'erp_get_obtener_usuario',
            [idUsuario]
        )
        return PersonMapper.fromDBObject(result[0])
    }
    async actualizarPersona(personUpdate: UpdatePersonParams): Promise<User> {
        const result = await this.db.executeFunction<User>(
            'erp_actualizar_usuario',
            [
                personUpdate.id_usuario,
                personUpdate.email,
                personUpdate.nombre,
                personUpdate.apellido,
                personUpdate.dni,
                personUpdate.telefono,
                personUpdate.direccion
            ]
        )
        return result[0];
    }
}