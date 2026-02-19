import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';
@Injectable()
export class UsersService {
    private users = [
        {
            id: 1,
            email: 'john.doe@example.com',
            name: 'John Doe',
            role: 'Intern',
        },
        {
            id: 2,
            email: 'jane.doe@example.com',
            name: 'Jane Doe',
            role: 'Junior',
        },
        {
            id: 3,
            email: 'alice.smith@example.com',
            name: 'Alice Smith',
            role: 'Middle',
        },
        {
            id: 4,
            email: 'bob.johnson@example.com',
            name: 'Bob Johnson',
            role: 'Senior',
        },
        {
            id: 5,
            email: 'emily.davis@example.com',
            name: 'Emily Davis',
            role: 'Junior',
        },
    ];

    getUsers(role?: 'Intern' | 'Junior' | 'Middle' | 'Senior') {
        if (role) {
            const rolesArray = this.users.filter((user) => user.role === role)
            if (rolesArray.length === 0) throw new NotFoundException('user role not found')
            return rolesArray
        }
        return this.users;
    }

    findOne(id: number) {
        const user = this.users.find((user) => user.id === id);

        if (!user) throw new NotFoundException("User not found")

        return user;
    }

    createUser(createUserDto: CreateUserDto) {
        const userByHighestId = [...this.users].sort((a, b) => b.id - a.id)[0];
        const newId = userByHighestId ? userByHighestId.id + 1 : 1;
        const newUser = { id: newId, ...createUserDto };
        this.users.push(newUser);
        return newUser;
    }

    updateUser(id: number, updateUserDto: UpdateUserDto) {
        this.users = this.users.map((user) => {
            if (user.id === id) {
                return { ...user, ...updateUserDto };
            }
            return user;
        });
        return this.findOne(id);
    }

    deleteUser(id: number) {
        const removedUser = this.findOne(id);
        this.users = this.users.filter((user) => user.id !== id);
        return removedUser;
    }
}
