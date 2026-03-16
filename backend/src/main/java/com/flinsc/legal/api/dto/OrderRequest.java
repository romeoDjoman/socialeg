package com.flinsc.legal.api.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequest {
    private String paymentMethod;
    private List<Long> resourceIds;
}
