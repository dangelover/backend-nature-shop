import { Person } from "../interfaces/Person.interface";
import { PersonDB } from "../interfaces/entity/PersonDB.interface";

export class PersonMapper {
    static fromDBObject(row:PersonDB): Person {
        const person: Person = {
            idUsuario: row.id_usuario,
            email: row.email,
            nombre: row.nombre,
            apellido: row.apellido,
            direccion: row.direccion,
            telefono: row.telefono,
            dni: row.dni,
            rol: row.rol
        }
        return person
    }
}