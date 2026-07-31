import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PersonRepository } from '../repositories/person.repository';
import { UpdatePersonDTO } from '../dto/updatePersonDTO';
import { UpdatePersonParams } from '../interfaces/UpdatePerson.interface';

@Injectable()
export class PersonService {
  constructor(private readonly personRepository: PersonRepository) {}
  async obtenerPersona(idUsuario: number) {
    const data = await this.personRepository.obtenerPersona(idUsuario);
    return {
      mensaje: 'Succcess',
      condicion: true,
      data,
    };
  }
  async updatePerson(updatePersonDTO: UpdatePersonDTO) {
    const { idUsuario, apellido, dni, email, nombre, telefono, direccion } =
      updatePersonDTO;
    const updatePerson: UpdatePersonParams = {
      id_usuario: idUsuario,
      email,
      nombre,
      apellido,
      dni,
      telefono,
      direccion,
    };
    console.log({updatePersonDTO})
    console.log({updatePerson})
    const user = await this.personRepository.actualizarPersona(updatePerson);
    if (!user) {
      throw new UnauthorizedException('No se pudo actualizar el usuario');
    }
    return {
      mensaje: 'Success',
      condicion: true,
      user,
    };
  }
}
