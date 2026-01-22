import { useState } from "react";

import type { RoomRequestDto } from "../types/rooms";

interface RoomFormProps {
    onSubmit: (dto: RoomRequestDto) => Promise<void>;
    initialData?: Partial<RoomRequestDto>;
}

export const RoomForm = ({ onSubmit, initialData }: RoomFormProps) => {
    const [formData, setFormData] = useState<Partial<RoomRequestDto>>({
        ...initialData,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.capacity || !formData.baseRate) return;

        const dto: RoomRequestDto = {
            name: formData.name,
            description: formData.description,
            capacity: formData.capacity!,
            baseRate: formData.baseRate!,
            amenities: formData.amenities || [],
        };

        try {
            await onSubmit(dto);
            setFormData({});
        } catch (error: any) {
            console.error("Validation errors:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white rounded-lg shadow">
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
        Room Name *
    </label>
    <input
    type="text"
    value={formData.name || ""}
    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
    required
    />
    </div>

    <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
        Description
        </label>
        <textarea
    value={formData.description || ""}
    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
    rows={3}
    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        />
        </div>

        <div className="grid grid-cols-2 gap-4">
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
        Capacity *
        </label>
        <input
    type="number"
    value={formData.capacity || ""}
    onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
    min={1}
    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
    required
    />
    </div>

    <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
        Base Rate ($) *
    </label>
    <input
    type="number"
    step="0.01"
    value={formData.baseRate || ""}
    onChange={(e) => setFormData({ ...formData, baseRate: Number(e.target.value) })}
    min={0}
    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
    required
    />
    </div>
    </div>

    <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
        Amenities (comma-separated)
        </label>
        <input
    type="text"
    value={formData.amenities?.join(", ") || ""}
    onChange={(e) =>
    setFormData({
        ...formData,
        amenities: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
    })
}
    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        />
        </div>

        <button
    type="submit"
    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500"
        >
        Add Room
    </button>
    </form>
);
};
