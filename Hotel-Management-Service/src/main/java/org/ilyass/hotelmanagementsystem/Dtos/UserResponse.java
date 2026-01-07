package org.ilyass.hotelmanagementsystem.Dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.ilyass.hotelmanagementsystem.Models.enums.Role;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse{
    private String name;
    private String email;
    private Role role ;
}

