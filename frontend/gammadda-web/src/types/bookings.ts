export interface BookingRequestDto {
    roomId: string;
    guestName: string;
    guestEmail: string;
    checkIn: string; // ISO date string for input
    checkOut: string;
    totalPrice: number;
    status: "NEW" | "CONFIRMED" | "CANCELLED";
}

export interface BookingResponseDto {
    id: string;
    roomId: string;
    guestName: string;
    guestEmail: string;
    checkIn: string;
    checkOut: string;
    totalPrice: number;
    status: "NEW" | "CONFIRMED" | "CANCELLED";
}
