package com.gammadda.room.application;

import java.util.List;

import com.gammadda.room.api.RoomMapper;
import com.gammadda.room.api.dto.RoomRequestDto;
import com.gammadda.room.api.dto.RoomResponseDto;
import com.gammadda.room.domain.Room;
import com.gammadda.room.domain.RoomRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RoomService {

    private final RoomRepository roomRepository;
    private final RoomMapper roomMapper;

    public RoomService(RoomRepository roomRepository, RoomMapper roomMapper) {
        this.roomRepository = roomRepository;
        this.roomMapper = roomMapper;
    }

    @Transactional
    public RoomResponseDto create(RoomRequestDto requestDto) {
        Room room = roomMapper.toEntity(requestDto);
        Room saved = roomRepository.save(room);
        return roomMapper.toResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<RoomResponseDto> findAll() {
        return roomRepository.findAll()
                .stream()
                .map(roomMapper::toResponse)
                .toList();
    }
}
