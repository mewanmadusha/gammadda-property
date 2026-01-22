export interface RoomRequestDto {
    name: string;
    description?: string;
    capacity: number;
    baseRate: number;
    amenities: string[];
}

export interface RoomResponseDto {
    id: string;
    name: string;
    description?: string;
    capacity: number;
    baseRate: number;
    amenities: string[];
}

export interface ApiError {
    [field: string]: string;
}
