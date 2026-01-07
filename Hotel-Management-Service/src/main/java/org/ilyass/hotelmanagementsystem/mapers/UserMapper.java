package org.ilyass.hotelmanagementsystem.mapers;

import org.ilyass.hotelmanagementsystem.Dtos.UserRequest;
import org.ilyass.hotelmanagementsystem.Dtos.UserResponse;
import org.ilyass.hotelmanagementsystem.Models.User;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public User userRequestToUser(UserRequest userRequest) {
        User user = new User();
        BeanUtils.copyProperties(userRequest, user);
        return user;

    }

    public UserResponse userToUserResponse(User user) {
        UserResponse userResponse = new UserResponse();
        userResponse.setName(user.getName());
        userResponse.setEmail(user.getEmail());
        userResponse.setRole(user.getRole());
        return userResponse;
    }
}
