package org.ilyass.hotelmanagementsystem.Models;


import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.*;
import org.ilyass.hotelmanagementsystem.Models.enums.ReservationStatus;

import java.time.LocalDate;


@Entity
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Setter
@Getter
@ToString
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "user_id")
    @JsonBackReference
    private User user;
    @ManyToOne
    @JoinColumn(name="room_id", nullable=false)
    private Room room;



    private LocalDate checkInDate;
    private LocalDate checkOutDate;
    private Double totalPrice;

    @Enumerated(EnumType.STRING)
    private ReservationStatus status;


    public void setRoomId(Long roomId) {
        this.room.setId(roomId);
    }

    public void setUserId(Long userId) {
        this.user.setId(userId);
    }
}
