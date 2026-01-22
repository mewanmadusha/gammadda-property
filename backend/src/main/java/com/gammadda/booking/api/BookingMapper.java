package com.gammadda.booking.api;

import com.gammadda.booking.api.dto.BookingRequestDto;
import com.gammadda.booking.api.dto.BookingResponseDto;
import com.gammadda.booking.domain.Booking;
import org.springframework.stereotype.Component;

@Component
public class BookingMapper {

    public Booking toEntity(BookingRequestDto dto) {
        Booking booking = new Booking();
        booking.setRoomId(dto.getRoomId());
        booking.setGuestName(dto.getGuestName());
        booking.setGuestEmail(dto.getGuestEmail());
        booking.setCheckIn(dto.getCheckIn());
        booking.setCheckOut(dto.getCheckOut());
        booking.setTotalPrice(dto.getTotalPrice());
        booking.setStatus(dto.getStatus());
        return booking;
    }

    public BookingResponseDto toResponse(Booking booking) {
        return new BookingResponseDto(
                booking.getId(),
                booking.getRoomId(),
                booking.getGuestName(),
                booking.getGuestEmail(),
                booking.getCheckIn(),
                booking.getCheckOut(),
                booking.getTotalPrice(),
                booking.getStatus()
        );
    }
}
