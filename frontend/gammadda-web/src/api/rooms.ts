import axios, { AxiosError } from "axios";

import type { RoomRequestDto, RoomResponseDto, ApiError } from "../types/rooms";

const API_BASE = "http://localhost:8080/api";

const api = axios.create({
    baseURL: API_BASE,
    headers: {
        "Content-Type": "application/json",
    },
});

export async function createRoom(dto: RoomRequestDto): Promise<RoomResponseDto> {
    const response = await api.post("/rooms", dto);
    return response.data;
}

export async function getRooms(): Promise<RoomResponseDto[]> {
    const response = await api.get("/rooms");
    return response.data;
}

export const useApi = () => ({
    createRoom,
    getRooms,
});
