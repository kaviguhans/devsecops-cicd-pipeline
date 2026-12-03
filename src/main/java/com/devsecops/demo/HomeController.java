
package com.devsecops.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Welcome to DevSecOps CI/CD Pipeline! Application is running successfully.";
    }

    @GetMapping("/api/status")
    public String getStatus() {
        return "Spring Boot Backend Connected Successfully!";
    }
}
