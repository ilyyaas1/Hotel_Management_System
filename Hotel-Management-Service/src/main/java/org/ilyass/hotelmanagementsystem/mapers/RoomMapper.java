package org.ilyass.hotelmanagementsystem.mapers;

import org.ilyass.hotelmanagementsystem.Dtos.RoomResponse;
import org.ilyass.hotelmanagementsystem.Models.Room;
import org.springframework.stereotype.Component;

@Component
public class RoomMapper {



    public RoomResponse roomToRoomResponse(Room room) {
        return new RoomResponse(
                room.getId(),
                room.isAvailable(),
                room.getDescription(),
                room.getPrice(),
                room.getRoomNumber(),
                room.getRoomType()

        );
    }
}
