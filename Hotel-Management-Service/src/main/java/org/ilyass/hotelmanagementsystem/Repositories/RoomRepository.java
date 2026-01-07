package org.ilyass.hotelmanagementsystem.Repositories;

import org.ilyass.hotelmanagementsystem.Models.Room;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {
     List<Room> findByAvailableTrue();
}
