package com.gammadda.booking.application;

import java.util.List;

import com.gammadda.booking.api.BookingMapper;
import com.gammadda.booking.api.dto.BookingRequestDto;
import com.gammadda.booking.api.dto.BookingResponseDto;
import com.gammadda.booking.domain.Booking;
import com.gammadda.booking.domain.BookingRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BookingMapper bookingMapper;

    public BookingService(BookingRepository bookingRepository,
                          BookingMapper bookingMapper) {
        this.bookingRepository = bookingRepository;
        this.bookingMapper = bookingMapper;
    }

    @Transactional
    public BookingResponseDto create(BookingRequestDto requestDto) {
        // Phase 2: no availability logic; just save
        Booking booking = bookingMapper.toEntity(requestDto);
        Booking saved = bookingRepository.save(booking);
        return bookingMapper.toResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<BookingResponseDto> findAll() {
        return bookingRepository.findAll()
                .stream()
                .map(bookingMapper::toResponse)
                .toList();
    }
}
