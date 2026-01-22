import { useState } from "react";
import { useRooms } from "../hooks/useRooms";
import { RoomForm } from "../components/RoomForm";
import { RoomTable } from "../components/RoomTable";

import type { RoomRequestDto } from "../types/rooms";

export const RoomsPage = () => {
    const { rooms, loading, error, refetch } = useRooms();
    const [editingRoom, setEditingRoom] = useState<RoomRequestDto | null>(null);

    const handleCreate = async (dto: RoomRequestDto) => {
        try {
            await fetch("http://localhost:8080/api/rooms", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dto),
            });
            refetch();
        } catch (error: any) {
            console.error("Error creating room:", error.response?.data || error.message);
        }
    };

    const handleEdit = (room: any) => {
        setEditingRoom({
            name: room.name,
            description: room.description,
            capacity: room.capacity,
            baseRate: room.baseRate,
            amenities: room.amenities,
        });
    };

    const handleCancelEdit = () => {
        setEditingRoom(null);
    };

    if (loading) return <div className="p-8 text-center">Loading rooms...</div>;
    if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

    return (
        <div className="container mx-auto p-8 max-w-6xl">
            <h1 className="text-3xl font-bold mb-8">Gammadda Rooms</h1>

            <RoomForm
                onSubmit={handleCreate}
                initialData={editingRoom || {}}
            />

            <div className="mt-12">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">
                        Rooms ({rooms.length})
                    </h2>
                    <button
                        onClick={refetch}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Refresh
                    </button>
                </div>

                <RoomTable
                    rooms={rooms}
                    onEdit={handleEdit}
                />
            </div>
        </div>
    );
};
