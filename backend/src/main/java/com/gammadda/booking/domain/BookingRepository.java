package com.gammadda.booking.domain;

import org.springframework.data.mongodb.repository.MongoRepository;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends MongoRepository<Booking, String> {

    List<Booking> findByRoomIdAndCheckInLessThanEqualAndCheckOutGreaterThanEqual(
            String roomId, LocalDate checkOut, LocalDate checkIn);
}
