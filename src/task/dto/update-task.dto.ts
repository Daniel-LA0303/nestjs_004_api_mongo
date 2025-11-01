import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateTaskDto{

        @IsString()
        @IsNotEmpty()
        title: string;
    
        @IsString()
        @IsOptional()
        description: string;
    
        @IsBoolean()
        @IsOptional()
        done?: boolean;

}
