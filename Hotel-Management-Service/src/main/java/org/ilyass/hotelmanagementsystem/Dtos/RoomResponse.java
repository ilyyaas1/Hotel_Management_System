package org.ilyass.hotelmanagementsystem.Dtos;

import org.ilyass.hotelmanagementsystem.Models.enums.RoomType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RoomResponse{

        private Long id;
        private Boolean available;
        private String description;
        private Double price;
        private String roomNumber;
        private RoomType roomType;
}
       
       

