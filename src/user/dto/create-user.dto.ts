
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Nguyen', description: 'The first name of the user' })
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ example: 'Duc Anh', description: 'The last name of the user' })
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({ example: '21012478@st.phenikaa-uni.edu.vn', description: 'The email of the user' })
  @IsEmail()
  email: string;

  @IsOptional()
  isActive?: boolean;  
}
