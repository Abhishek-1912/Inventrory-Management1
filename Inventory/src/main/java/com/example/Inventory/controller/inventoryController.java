package com.example.Inventory.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import com.example.Inventory.repository.inventoryrepo;
import com.example.Inventory.entity.inventory;

import java.util.List;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.data.domain.Sort;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = "http://localhost:3000")

public class inventoryController {

    @Autowired
    private inventoryrepo repo;

    @GetMapping
    public List<inventory> getAllInventoryItems() {
        return repo.findAll();
    }

    @PostMapping
    public inventory createInventoryItem(@RequestBody inventory item) {
        return repo.save(item);
    }

    @PutMapping("/{id}")
    public inventory updateInventoryItem(@PathVariable Long id, @RequestBody inventory itemDetails) {
        inventory I1 = repo.findById(id).orElseThrow();

        I1.setProductName(itemDetails.getProductName());
        I1.setserialno(itemDetails.getserialno());
        I1.setStock(itemDetails.getStock());
        I1.setPrice(itemDetails.getPrice());
        I1.setCategory(itemDetails.getCategory());
        I1.setStatus(itemDetails.getStatus());

        return repo.save(I1);
    }

    @DeleteMapping("/{id}")
    public void deleteInventoryItem(@PathVariable Long id) {
        repo.deleteById(id);
    }

    @GetMapping("/search")
    public List<inventory> searchByProductName(@RequestParam(required = false) String productName) {
        if (productName == null || productName.isEmpty()) {
            return repo.findAll();
        }
        return repo.findByProductNameContainingIgnoreCase(productName);
    }

    @GetMapping("/sorted")

    public List<inventory> getProductsortedbyprice(@RequestParam(required = false) String sortBy) {
        if (sortBy.equalsIgnoreCase("ASC")) {
            return repo.findAll(Sort.by(Sort.Direction.ASC, "price"));
        } else {
            return repo.findAll(Sort.by(Sort.Direction.DESC, "price"));
        }
    }

    @GetMapping("/status")
    public List<inventory> getAvailableStockdetailList(@RequestParam(required = false) String status) {
        if (status == null || status.isEmpty()) {
            return repo.findAll();
        }
        String status1 = status.trim();
        return repo.findByStatusIgnoreCase(status1);

    }

    @GetMapping("/count")
    public long getInventoryItemCount() {
        return repo.count();
    }

    @GetMapping("/category")
    public List<String> getAllDistinctCategories() {
        return repo.findAllDistinctCategories();
    }

}
