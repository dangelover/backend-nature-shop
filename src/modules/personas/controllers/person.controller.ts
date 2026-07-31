import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { PersonService } from "../services/Person.service";
import { UpdatePersonDTO } from "../dto/updatePersonDTO";

@Controller('person')
export class PersonController {
    constructor(private readonly personService: PersonService){}
    @Get(':id')
    obtenerPerson(@Param('id') id: number){
        return this.personService.obtenerPersona(id)
    }
    @Post('update')
    updateUser(@Body() updateUser: UpdatePersonDTO){
        console.log({updateUser})
        return this.personService.updatePerson(updateUser)
    }
}