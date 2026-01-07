package org.ilyass.hotelmanagementsystem.Dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.ilyass.hotelmanagementsystem.Models.enums.ReservationStatus;

import java.time.LocalDate;


@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor

public class ReservationResponse{
    private Long id;
    private Long userId;
    private Long roomId;
    private ReservationStatus status;
    private Double totalPrice;
    private LocalDate checkInDate;
    private LocalDate checkOutDate;


}
