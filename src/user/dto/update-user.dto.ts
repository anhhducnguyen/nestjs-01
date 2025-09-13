import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    @ApiPropertyOptional({ example: 'John', description: 'The first name of the user' })
    firstName?: string;

    @ApiPropertyOptional({ example: 'Doe', description: 'The last name of the user' })
    lastName?: string;

    @ApiPropertyOptional({ example: 'john.doe@example.com', description: 'The email of the user' })
    email?: string;

    @ApiPropertyOptional({ example: true, description: 'The status of the user' })
    isActive?: boolean;
}
