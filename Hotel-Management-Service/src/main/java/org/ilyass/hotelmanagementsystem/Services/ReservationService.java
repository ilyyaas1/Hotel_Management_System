package org.ilyass.hotelmanagementsystem.Services;

import org.ilyass.hotelmanagementsystem.Dtos.ReservationRequest;
import org.ilyass.hotelmanagementsystem.Models.Reservation;
import org.ilyass.hotelmanagementsystem.Models.Room;
import org.ilyass.hotelmanagementsystem.Models.enums.ReservationStatus;
import org.ilyass.hotelmanagementsystem.Models.User;
import org.ilyass.hotelmanagementsystem.Repositories.ReservationRepository;
import org.ilyass.hotelmanagementsystem.Repositories.RoomRepository;
import org.ilyass.hotelmanagementsystem.Repositories.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class ReservationService {
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final ReservationRepository reservationRepository;

    public ReservationService(RoomRepository roomRepository, UserRepository userRepository, ReservationRepository reservationRepository) {
        this.roomRepository = roomRepository;
        this.userRepository = userRepository;
        this.reservationRepository = reservationRepository;
    }

    @Transactional
    public Reservation createReservation (ReservationRequest reservationDto) {
        // Validate dates
        if (reservationDto.getCheckInDate() == null || reservationDto.getCheckOutDate() == null) {
            throw new IllegalArgumentException("Check-in and check-out dates are required");
        }
        if (reservationDto.getCheckInDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("Check-in date cannot be in the past");
        }
        if (reservationDto.getCheckOutDate().isBefore(reservationDto.getCheckInDate()) ||
            reservationDto.getCheckOutDate().isEqual(reservationDto.getCheckInDate())) {
            throw new IllegalArgumentException("Check-out date must be after check-in date");
        }

        Room room = roomRepository.findById(reservationDto.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found"));

        if (!room.isAvailable()) {
            throw new RuntimeException("Room is not available");
        }

        // Check for overlapping reservations
        List<Reservation> existingReservations = reservationRepository.findByRoom_IdAndStatusNot(
                room.getId(), 
                ReservationStatus.CANCELLED
        );
        
        boolean hasOverlap = existingReservations.stream()
                .anyMatch(reservation -> isDateRangeOverlapping(
                        reservationDto.getCheckInDate(),
                        reservationDto.getCheckOutDate(),
                        reservation.getCheckInDate(),
                        reservation.getCheckOutDate()
                ));
        
        if (hasOverlap) {
            throw new RuntimeException("Room is already reserved for the selected dates");
        }

        User user = userRepository.findById(reservationDto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Calculate total price
        long nights = java.time.temporal.ChronoUnit.DAYS.between(
                reservationDto.getCheckInDate(),
                reservationDto.getCheckOutDate()
        );
        double totalPrice = room.getPrice() * nights;

        Reservation reservation = Reservation.builder()
                .room(room)
                .user(user)
                .checkInDate(reservationDto.getCheckInDate())
                .checkOutDate(reservationDto.getCheckOutDate())
                .totalPrice(totalPrice)
                .status(ReservationStatus.PENDING)
                .build();

        return reservationRepository.save(reservation);
    }
    
    private boolean isDateRangeOverlapping(LocalDate start1, LocalDate end1, LocalDate start2, LocalDate end2) {
        return start1.isBefore(end2) && start2.isBefore(end1);
    }
public List<Reservation> getAllReservations(){
    return reservationRepository.findAll();
}
public List<Reservation> getReservationsByUser(Long userId){
    return reservationRepository.findByUser_Id(userId);
}
public Reservation getReservationById(Long id){
    return reservationRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Reservation not found"));
}
@Transactional
public void cancelReservation(Long id){
    Reservation reservation = reservationRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Reservation not found"));

    reservation.setStatus(org.ilyass.hotelmanagementsystem.Models.enums.ReservationStatus.CANCELLED);
    reservationRepository.save(reservation);
    
    // Check if there are other active reservations for this room
    List<Reservation> activeReservations = reservationRepository.findByRoom_IdAndStatusNot(
            reservation.getRoom().getId(),
            org.ilyass.hotelmanagementsystem.Models.enums.ReservationStatus.CANCELLED
    );
    
    // Only set room as available if there are no other active reservations
    if (activeReservations.isEmpty()) {
        Room room = reservation.getRoom();
        room.setAvailable(true);
        roomRepository.save(room);
    }
}






}
