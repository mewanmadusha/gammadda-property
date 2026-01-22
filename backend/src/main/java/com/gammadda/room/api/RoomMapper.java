package com.gammadda.room.api;

import com.gammadda.room.api.dto.RoomRequestDto;
import com.gammadda.room.api.dto.RoomResponseDto;
import com.gammadda.room.domain.Room;
import org.springframework.stereotype.Component;

@Component
public class RoomMapper {

    public Room toEntity(RoomRequestDto dto) {
        Room room = new Room();
        room.setName(dto.getName());
        room.setDescription(dto.getDescription());
        room.setCapacity(dto.getCapacity());
        room.setBaseRate(dto.getBaseRate());
        room.setAmenities(dto.getAmenities());
        return room;
    }

    public RoomResponseDto toResponse(Room room) {
        return new RoomResponseDto(
                room.getId(),
                room.getName(),
                room.getDescription(),
                room.getCapacity(),
                room.getBaseRate(),
                room.getAmenities()
        );
    }
}
