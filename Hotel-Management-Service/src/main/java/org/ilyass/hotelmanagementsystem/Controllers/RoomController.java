package org.ilyass.hotelmanagementsystem.Controllers;



import org.ilyass.hotelmanagementsystem.Dtos.RoomResponse;
import org.ilyass.hotelmanagementsystem.Models.Room;

import org.ilyass.hotelmanagementsystem.Services.RoomService;
import org.ilyass.hotelmanagementsystem.mapers.RoomMapper;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/rooms")
public class RoomController {


    private final RoomService roomService;
    private final RoomMapper roomMapper;

    public RoomController(RoomService roomService, RoomMapper roomMapper) {
        this.roomService = roomService;
        this.roomMapper = roomMapper;
    }


    @GetMapping
    public ResponseEntity<List<RoomResponse>> findAll(){
        List<RoomResponse> roomsResponses = roomService.findAll().stream()
                .map(roomMapper::roomToRoomResponse).toList();
        return ResponseEntity.ok(roomsResponses);
    }
    @GetMapping("/{id}")
    public ResponseEntity<RoomResponse> findById(@PathVariable Long id){
        Room room = roomService.findById(id);


        return ResponseEntity.ok(roomMapper.roomToRoomResponse(room));
    }

    @PostMapping("/add")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RoomResponse> addRoom(@RequestBody Room room){
        Room newRoom = roomService.save(room);

        return ResponseEntity.ok(roomMapper.roomToRoomResponse(newRoom));
    }

    @DeleteMapping("/delete/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteRoom(@PathVariable Long id){
        roomService.delete(id);
        return ResponseEntity.ok(" Room  Deleted Successfully");
    }
    @PutMapping("/update/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RoomResponse> updateRoom(@RequestBody Room room, @PathVariable Long id){
        Room updatedRoom = roomService.update(room);

        return ResponseEntity.ok(roomMapper.roomToRoomResponse(updatedRoom));
    }
}
