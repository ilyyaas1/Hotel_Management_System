package org.ilyass.hotelmanagementsystem.Services;

import org.ilyass.hotelmanagementsystem.Models.Room;
import org.ilyass.hotelmanagementsystem.Repositories.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {

    private  RoomRepository roomRepository;
    public RoomService(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }


    public List<Room> findAll(){
        return roomRepository.findAll();
    }
    public Room findById(Long id){
        return roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room with id " + id + " not found"));
    }
    public Room save(Room room){
        return roomRepository.save(room);
    }
    public void delete(Long id){
        roomRepository.deleteById(id);
    }
    public List<Room> getAvailableRooms() {
        return roomRepository.findByAvailableTrue();
    }
    public Room update(Room room){
        return roomRepository.save(room);
    }

}
