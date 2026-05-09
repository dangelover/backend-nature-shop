import {
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';
//vamos a trabajar con el class validator
export class CreateUserDto {
  //validamos que sea un email
  @IsEmail()
  email: string;
  //validamos que sea un string y que minimo tenga 6 digitos
  @IsString()
  @MinLength(6)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/, {
    message:
      'La contraseña debe contener al menos una mayúscula, una minúscula, un número y un símbolo',
  })
  password: string;
  @IsNumber()
  id_rol: number;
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
