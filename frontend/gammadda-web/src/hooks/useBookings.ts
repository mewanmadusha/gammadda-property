import { useCallback, useEffect, useState } from "react";

import { getBookings } from "../api/bookings";
import type { BookingResponseDto } from "../types/bookings";

export const useBookings = () => {
    const [bookings, setBookings] = useState<BookingResponseDto[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchBookings = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getBookings();
            setBookings(data);
        } catch (err) {
            setError("Failed to fetch bookings");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBookings();
    }, [fetchBookings]);

    return { bookings, loading, error, refetch: fetchBookings };
};
