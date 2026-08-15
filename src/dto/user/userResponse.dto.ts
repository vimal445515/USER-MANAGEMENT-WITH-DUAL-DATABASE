export interface UserResponseDto {
    id: string;
    name: string;
    email: string;
    role?: string;
    isActive: boolean;
    createAt: Date;
}