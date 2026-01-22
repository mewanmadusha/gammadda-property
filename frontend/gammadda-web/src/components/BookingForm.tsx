import { useState } from "react";

import type { BookingRequestDto } from "../types/bookings";

interface BookingFormProps {
    onSubmit: (dto: BookingRequestDto) => Promise<void>;
    initialData?: Partial<BookingRequestDto>;
}

export const BookingForm = ({ onSubmit, initialData }: BookingFormProps) => {
    const [formData, setFormData] = useState<Partial<BookingRequestDto>>({
        status: "NEW",
        ...initialData,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.roomId || !formData.guestName || !formData.guestEmail ||
            !formData.checkIn || !formData.checkOut || formData.totalPrice === undefined) {
            return;
        }

        const dto: BookingRequestDto = {
            roomId: formData.roomId!,
            guestName: formData.guestName!,
            guestEmail: formData.guestEmail!,
            checkIn: formData.checkIn!,
            checkOut: formData.checkOut!,
            totalPrice: formData.totalPrice!,
            status: formData.status as "NEW" | "CONFIRMED" | "CANCELLED",
        };

        try {
            await onSubmit(dto);
            setFormData({ status: "NEW" });
        } catch (error: any) {
            console.error("Validation errors:", error.response?.data || error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white rounded-lg shadow">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Room ID *
                    </label>
                    <input
                        type="text"
                        placeholder="e.g., 6655aa11bb22cc33dd44ee55"
                        value={formData.roomId || ""}
                        onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Total Price ($) *
                    </label>
                    <input
                        type="number"
                        step="0.01"
                        value={formData.totalPrice || ""}
                        onChange={(e) => setFormData({ ...formData, totalPrice: Number(e.target.value) })}
                        min={0}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Guest Name *
                </label>
                <input
                    type="text"
                    value={formData.guestName || ""}
                    onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Guest Email *
                </label>
                <input
                    type="email"
                    value={formData.guestEmail || ""}
                    onChange={(e) => setFormData({ ...formData, guestEmail: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Check-in *
                    </label>
                    <input
                        type="date"
                        value={formData.checkIn || ""}
                        onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Check-out *
                    </label>
                    <input
                        type="date"
                        value={formData.checkOut || ""}
                        onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status *
                </label>
                <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    required
                >
                    <option value="">Select status</option>
                    <option value="NEW">NEW</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="CANCELLED">CANCELLED</option>
                </select>
            </div>

            <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:ring-2 focus:ring-green-500"
            >
                Create Booking
            </button>
        </form>
    );
};
