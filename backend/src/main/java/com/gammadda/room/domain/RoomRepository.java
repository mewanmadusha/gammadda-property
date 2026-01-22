package com.gammadda.room.domain;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface RoomRepository extends MongoRepository<Room, String> {
    // later: custom finders like List<Room> findByCapacityGreaterThanEqual(int capacity);
}
