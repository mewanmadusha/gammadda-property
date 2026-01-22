import { useState } from "react";
import { useBookings } from "../hooks/useBookings";
import { BookingForm } from "../components/BookingForm";
import { BookingTable } from "../components/BookingTable";
import { createBooking } from "../api/bookings";

import type { BookingRequestDto } from "../types/bookings";

export const BookingsPage = () => {
    const { bookings, loading, error, refetch } = useBookings();

    const handleCreate = async (dto: BookingRequestDto) => {
        try {
            await createBooking(dto);
            refetch();
        } catch (error: any) {
            console.error("Error creating booking:", error.response?.data || error.message);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading bookings...</div>;
    if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

    return (
        <div className="container mx-auto p-8 max-w-6xl">
            <h1 className="text-3xl font-bold mb-8">Gammadda Bookings</h1>

            <BookingForm onSubmit={handleCreate} />

            <div className="mt-12">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">
                        Active Bookings ({bookings.length})
                    </h2>
                    <button
                        onClick={refetch}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Refresh
                    </button>
                </div>

                <BookingTable bookings={bookings} />
            </div>
        </div>
    );
};
