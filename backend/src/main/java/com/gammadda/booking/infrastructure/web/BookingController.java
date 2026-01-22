package com.gammadda.booking.infrastructure.web;

import java.util.List;

import com.gammadda.booking.api.dto.BookingRequestDto;
import com.gammadda.booking.api.dto.BookingResponseDto;
import com.gammadda.booking.application.BookingService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ResponseEntity<BookingResponseDto> create(@Valid @RequestBody BookingRequestDto requestDto) {
        BookingResponseDto created = bookingService.create(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<List<BookingResponseDto>> list() {
        List<BookingResponseDto> bookings = bookingService.findAll();
        return ResponseEntity.ok(bookings);
    }
}
