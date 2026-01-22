import axios from "axios";

import type { BookingRequestDto, BookingResponseDto } from "../types/bookings";

const API_BASE = "http://localhost:8080/api";

const api = axios.create({
    baseURL: API_BASE,
    headers: {
        "Content-Type": "application/json",
    },
});

export async function createBooking(dto: BookingRequestDto): Promise<BookingResponseDto> {
    const response = await api.post("/bookings", dto);
    return response.data;
}

export async function getBookings(): Promise<BookingResponseDto[]> {
    const response = await api.get("/bookings");
    return response.data;
}

export const useBookingApi = () => ({
    createBooking,
    getBookings,
});
