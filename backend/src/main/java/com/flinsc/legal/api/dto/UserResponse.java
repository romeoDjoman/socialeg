package com.flinsc.legal.api.dto;

import com.flinsc.legal.api.model.ProfileType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UserResponse {

    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private ProfileType profileType;
    private boolean isPremium;
}
