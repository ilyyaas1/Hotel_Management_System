package org.ilyass.hotelmanagementsystem.Security.auth;
import org.ilyass.hotelmanagementsystem.Models.enums.Role;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder

public class AuthenticationResponse {
    private String token;
    private Role role;
}
