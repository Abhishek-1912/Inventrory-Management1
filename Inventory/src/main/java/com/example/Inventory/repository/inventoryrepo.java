package com.example.Inventory.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.example.Inventory.entity.inventory;

public interface inventoryrepo extends JpaRepository<inventory, Long> {
    java.util.List<inventory> findByProductNameContainingIgnoreCase(String productName);

    List<inventory> findByStatusIgnoreCase(String status1);

    @Query("SELECT DISTINCT i.category FROM inventory i")
    List<String> findAllDistinctCategories();

}