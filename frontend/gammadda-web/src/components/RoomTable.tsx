import type { RoomResponseDto } from "../types/rooms";

interface RoomTableProps {
    rooms: RoomResponseDto[];
    onEdit?: (room: RoomResponseDto) => void;
    onDelete?: (roomId: string) => void;
}

export const RoomTable = ({ rooms, onEdit, onDelete }: RoomTableProps) => (
    <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead>
            <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Capacity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amenities
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                </th>
            </tr>
            </thead>
            <tbody>
            {rooms.map((room) => (
                <tr key={room.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {room.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {room.capacity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${room.baseRate.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                        {room.amenities.slice(0, 3).join(", ")}
                        {room.amenities.length > 3 && "..."}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        {onEdit && (
                            <button
                                onClick={() => onEdit(room)}
                                className="text-indigo-600 hover:text-indigo-900"
                            >
                                Edit
                            </button>
                        )}
                        {onDelete && (
                            <button
                                onClick={() => onDelete(room.id)}
                                className="text-red-600 hover:text-red-900"
                            >
                                Delete
                            </button>
                        )}
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    </div>
);
