package com.flinsc.legal.api.service;

import com.flinsc.legal.api.dto.OrderRequest;
import com.flinsc.legal.api.model.*;
import com.flinsc.legal.api.repository.OrderRepository;
import com.flinsc.legal.api.repository.ResourceRepository;
import com.flinsc.legal.api.repository.UserBoxItemRepository;
import com.flinsc.legal.api.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ResourceRepository resourceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserBoxItemRepository userBoxItemRepository;

    private User getCurrentUser() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof UserDetails) {
            String email = ((UserDetails) principal).getUsername();
            return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        }
        throw new RuntimeException("Not authenticated");
    }

    @Transactional
    public Order createOrder(OrderRequest request) {
        User user = getCurrentUser();

        Order order = new Order();
        order.setUser(user);
        order.setStatus("COMPLETED"); // Mocking immediate payment success
        order.setPaymentMethod(request.getPaymentMethod());

        List<OrderItem> items = new ArrayList<>();
        double totalAmount = 0.0;

        for (Long resourceId : request.getResourceIds()) {
            Resource resource = resourceRepository.findById(resourceId)
                    .orElseThrow(() -> new RuntimeException("Resource not found"));

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setResource(resource);
            item.setType("RESOURCE");
            item.setPrice(resource.getPrice() != null ? resource.getPrice() : 0.0);

            items.add(item);
            totalAmount += item.getPrice();

            // Add to User's Box
            if (!userBoxItemRepository.existsByUserIdAndResourceId(user.getId(), resource.getId())) {
                UserBoxItem boxItem = new UserBoxItem();
                boxItem.setUser(user);
                boxItem.setResource(resource);
                userBoxItemRepository.save(boxItem);
            }
        }

        order.setItems(items);
        order.setTotalAmount(totalAmount);

        return orderRepository.save(order);
    }

    public List<Order> getUserOrders() {
        return orderRepository.findByUserId(getCurrentUser().getId());
    }

    public List<UserBoxItem> getUserBox() {
        return userBoxItemRepository.findByUserId(getCurrentUser().getId());
    }
}
