package org.ilyass.hotelmanagementsystem.Controllers;

import org.ilyass.hotelmanagementsystem.Dtos.ReservationRequest;
import org.ilyass.hotelmanagementsystem.Dtos.ReservationResponse;
import org.ilyass.hotelmanagementsystem.Models.Reservation;
import org.ilyass.hotelmanagementsystem.Services.ReservationService;
import org.ilyass.hotelmanagementsystem.mapers.ReservationMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    private final ReservationService reservationService;
    private final ReservationMapper reservationMapper;
    public ReservationController(ReservationService reservationService, ReservationMapper reservationMapper) {
        this.reservationService = reservationService;
        this.reservationMapper = reservationMapper;
    }
    @PostMapping("/create")
    public ResponseEntity<ReservationResponse> createReservation(@RequestBody ReservationRequest dto) {
        Reservation reservation = reservationService.createReservation(dto);


        return ResponseEntity.ok(reservationMapper.reservationToReservationResponse(reservation));
    }
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ReservationResponse>> getAllReservations() {
        List<ReservationResponse> responses = reservationService.getAllReservations()
                .stream()
                .map(reservationMapper::reservationToReservationResponse).toList();


        return ResponseEntity.ok(responses);

    }

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Reservation>> getReservationsByUser(@PathVariable long userId) {
        List<Reservation> reservations = reservationService.getReservationsByUser(userId);
        return ResponseEntity.ok(reservations);
    }



    @DeleteMapping("/{id}")
    public ResponseEntity<String> cancelReservation(@PathVariable long id ) {
        reservationService.cancelReservation(id);
        return ResponseEntity.ok("Reservation canceled successfully.");
    }





}
