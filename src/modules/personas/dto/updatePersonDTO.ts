import { IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdatePersonDTO {
  @IsNumber()
  idUsuario: number;
  @IsEmail()
  email: string;
  @IsString()
  nombre: string;
  @IsString()
  apellido: string;
  @IsNumber()
  dni: number;
  @IsNumber()
  telefono: number;
  @IsOptional()
  @IsString()
  direccion?: string;
}
