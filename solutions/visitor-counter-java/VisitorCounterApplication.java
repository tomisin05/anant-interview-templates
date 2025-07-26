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
    
    private int visitCount = 0;
    private String lastVisit = null;
    
    @GetMapping("/visits")
    public Map<String, Object> getVisits() {
        Map<String, Object> response = new HashMap<>();
        response.put("visits", visitCount);
        response.put("lastVisit", lastVisit);
        return response;
    }
    
    @PostMapping("/visits")
    public Map<String, Object> incrementVisits() {
        visitCount++;
        lastVisit = Instant.now().toString();
        Map<String, Object> response = new HashMap<>();
        response.put("visits", visitCount);
        response.put("lastVisit", lastVisit);
        return response;
    }
    
    @DeleteMapping("/visits")
    public Map<String, Object> resetVisits() {
        visitCount = 0;
        lastVisit = null;
        Map<String, Object> response = new HashMap<>();
        response.put("visits", visitCount);
        return response;
    }
    
    public static void main(String[] args) {
        SpringApplication.run(VisitorCounterApplication.class, args);
    }
}