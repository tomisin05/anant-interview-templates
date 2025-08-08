package com.example.visitorcounter;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@SpringBootApplication
@RestController
public class VisitorCounterApplication {
    
    // TODO: Initialize visit counter and last visit timestamp
    
    @GetMapping("/visits")
    public Map<String, Object> getVisits() {
        // TODO: Return current visit count and last visit timestamp
        return null;
    }
    
    @PostMapping("/visits")
    public Map<String, Object> incrementVisits() {
        // TODO: Increment visit count and update timestamp
        // TODO: Return updated count and timestamp
        return null;
    }
    
    @DeleteMapping("/visits")
    public Map<String, Object> resetVisits() {
        // TODO: Reset visit count and timestamp
        // TODO: Return reset count
        return null;
    }
    
    public static void main(String[] args) {
        SpringApplication.run(VisitorCounterApplication.class, args);
    }
}