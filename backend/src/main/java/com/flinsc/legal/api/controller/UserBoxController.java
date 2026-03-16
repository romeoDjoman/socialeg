package com.flinsc.legal.api.controller;

import com.flinsc.legal.api.model.UserBoxItem;
import com.flinsc.legal.api.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users/me/box")
public class UserBoxController {

    @Autowired
    private OrderService orderService; // For simplicity, borrowing from OrderService

    @GetMapping
    public ResponseEntity<List<Object>> getMyBox() {
        List<UserBoxItem> boxItems = orderService.getUserBox();

        // Extracting just resources
        List<Object> resources = boxItems.stream()
                .map(UserBoxItem::getResource)
                .collect(Collectors.toList());

        return ResponseEntity.ok(resources);
    }
}
