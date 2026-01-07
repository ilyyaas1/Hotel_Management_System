package org.ilyass.hotelmanagementsystem.mapers;

import org.ilyass.hotelmanagementsystem.Dtos.ReservationRequest;
import org.ilyass.hotelmanagementsystem.Dtos.ReservationResponse;
import org.ilyass.hotelmanagementsystem.Models.Reservation;
import org.springframework.stereotype.Component;

@Component
public class ReservationMapper {

    public Reservation reservationRequestToReservation(ReservationRequest reservationRequest) {
        Reservation reservation = new Reservation();
        reservation.setRoomId(reservationRequest.getRoomId());
        reservation.setUserId(reservationRequest.getUserId());
        reservation.setCheckInDate(reservationRequest.getCheckInDate());
        reservation.setCheckOutDate(reservationRequest.getCheckOutDate());
        reservation.setTotalPrice(reservationRequest.getTotalPrice());
        reservation.setStatus(reservationRequest.getStatus());

        return reservation;
    }

    public ReservationResponse reservationToReservationResponse(Reservation reservation) {

        return new ReservationResponse(
                reservation.getId(),
                reservation.getUser().getId(),
                reservation.getRoom().getId(),
                reservation.getStatus(),
                reservation.getTotalPrice(),
                reservation.getCheckInDate(),
                reservation.getCheckOutDate()
        );
    }
}
