import type { BookingResponseDto } from "../types/bookings";

interface BookingTableProps {
    bookings: BookingResponseDto[];
}

export const BookingTable = ({ bookings }: BookingTableProps) => (
    <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead>
            <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Guest
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Room ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                </th>
            </tr>
            </thead>
            <tbody>
            {bookings.map((booking) => (
                <tr key={booking.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {booking.guestName}
                        <div className="text-sm text-gray-500">{booking.guestEmail}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {booking.roomId}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                        {booking.checkIn} → {booking.checkOut}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        ${booking.totalPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
              <span className={`px-2 py-1 text-xs rounded-full ${
                  booking.status === "NEW" ? "bg-yellow-100 text-yellow-800" :
                      booking.status === "CONFIRMED" ? "bg-green-100 text-green-800" :
                          "bg-red-100 text-red-800"
              }`}>
                {booking.status}
              </span>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    </div>
);
