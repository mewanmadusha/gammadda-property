package com.gammadda.room.api.dto;

import java.math.BigDecimal;
import java.util.List;

public class RoomResponseDto {

    private String id;
    private String name;
    private String description;
    private int capacity;
    private BigDecimal baseRate;
    private List<String> amenities;

    public RoomResponseDto() {
    }

    public RoomResponseDto(String id,
                           String name,
                           String description,
                           int capacity,
                           BigDecimal baseRate,
                           List<String> amenities) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.capacity = capacity;
        this.baseRate = baseRate;
        this.amenities = amenities;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getCapacity() {
        return capacity;
    }

    public void setCapacity(int capacity) {
        this.capacity = capacity;
    }

    public BigDecimal getBaseRate() {
        return baseRate;
    }

    public void setBaseRate(BigDecimal baseRate) {
        this.baseRate = baseRate;
    }

    public List<String> getAmenities() {
        return amenities;
    }

    public void setAmenities(List<String> amenities) {
        this.amenities = amenities;
    }
}
