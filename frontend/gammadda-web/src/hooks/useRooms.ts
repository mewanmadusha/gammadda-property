import { useCallback, useEffect, useState } from "react";

import { getRooms } from "../api/rooms";
import type { RoomResponseDto } from "../types/rooms";

export const useRooms = () => {
    const [rooms, setRooms] = useState<RoomResponseDto[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchRooms = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getRooms();
            setRooms(data);
        } catch (err) {
            setError("Failed to fetch rooms");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRooms();
    }, [fetchRooms]);

    return { rooms, loading, error, refetch: fetchRooms };
};
