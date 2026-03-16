package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.User;
import com.flinsc.legal.api.service.UserService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // @PostMapping
    // public User registerUser(@RequestBody User user) {

    // }

}
