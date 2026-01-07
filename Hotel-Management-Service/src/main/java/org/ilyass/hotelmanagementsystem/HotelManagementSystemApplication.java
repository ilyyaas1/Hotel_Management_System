package org.ilyass.hotelmanagementsystem;


import org.ilyass.hotelmanagementsystem.Models.Room;
import org.ilyass.hotelmanagementsystem.Models.User;
import org.ilyass.hotelmanagementsystem.Repositories.RoomRepository;
import org.ilyass.hotelmanagementsystem.Repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;

import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import static org.ilyass.hotelmanagementsystem.Models.enums.RoomType.VIP;


@SpringBootApplication
public class HotelManagementSystemApplication {
    public static void main(String[] args) {
        SpringApplication.run(HotelManagementSystemApplication.class, args);

    }


}
