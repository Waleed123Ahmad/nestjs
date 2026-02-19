import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto { // Capitalized 'C'
    @IsString()
    @IsNotEmpty()
    name: string;
    @IsEmail()
    email: string;

    @IsEnum(['Intern', 'Junior', 'Middle', 'Senior'], {
        message: 'Valid role required'
    })
    role: 'Intern' | 'Junior' | 'Middle' | 'Senior';
}