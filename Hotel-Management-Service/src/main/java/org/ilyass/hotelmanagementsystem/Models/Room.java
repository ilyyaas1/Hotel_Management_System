package org.ilyass.hotelmanagementsystem.Models;

import jakarta.persistence.*;
import lombok.*;
import org.ilyass.hotelmanagementsystem.Models.enums.RoomType;

import java.util.List;


@ToString
@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Setter
@Getter
@Table(name = "rooms")
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true,nullable = false)
    private String roomNumber;
    private String description;

    @Enumerated(EnumType.STRING)
    private RoomType roomType;
    private double price;
    private boolean available;

    @OneToMany(mappedBy = "room",cascade = CascadeType.ALL,orphanRemoval = true)
    @ToString.Exclude
    private List<Reservation> reservations;



}
