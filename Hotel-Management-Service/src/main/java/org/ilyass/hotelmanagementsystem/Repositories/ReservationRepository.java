package org.ilyass.hotelmanagementsystem.Repositories;

import org.ilyass.hotelmanagementsystem.Models.Reservation;
import org.ilyass.hotelmanagementsystem.Models.enums.ReservationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    List<Reservation> findByUser_Id(Long userId);
    List<Reservation> findByRoom_IdAndStatusNot(Long roomId, ReservationStatus status);
}
