package com.gammadda.room.infrastructure.web;

import java.util.List;

import com.gammadda.room.api.dto.RoomRequestDto;
import com.gammadda.room.api.dto.RoomResponseDto;
import com.gammadda.room.application.RoomService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/rooms")
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @PostMapping
    public ResponseEntity<RoomResponseDto> create(@Valid @RequestBody RoomRequestDto requestDto) {
        RoomResponseDto created = roomService.create(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<List<RoomResponseDto>> list() {
        List<RoomResponseDto> rooms = roomService.findAll();
        return ResponseEntity.ok(rooms);
    }
}
