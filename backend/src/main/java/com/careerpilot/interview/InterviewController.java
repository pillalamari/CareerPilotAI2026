package com.careerpilot.interview;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins = "http://localhost:5173")
public class InterviewController {
    private static final Map<String, List<String>> BANK = Map.of(
        "Java", List.of("Explain the four pillars of OOP with examples.",
            "What is the difference between == and equals() in Java?",
            "How does HashMap work at a high level?",
            "What is the difference between an interface and an abstract class?",
            "Explain checked and unchecked exceptions."),
        "SQL", List.of("What is the difference between WHERE and HAVING?",
            "Explain INNER JOIN and LEFT JOIN.",
            "What is a primary key and a foreign key?",
            "How would you find the second-highest salary?",
            "What is database normalization?"),
        "DSA", List.of("How would you find the largest element in an array?",
            "Explain two pointers with an example.",
            "What is the difference between an array and a linked list?",
            "How does binary search work and when can it be used?",
            "Explain time complexity using a simple example."),
        "HR", List.of("Tell me about yourself.",
            "Describe a project you built and your contribution.",
            "How do you approach learning an unfamiliar technology?",
            "Describe a challenge you faced and how you handled it.",
            "Why are you interested in this role?")
    );

    @GetMapping("/questions")
    public Map<String, Object> questions(@RequestParam(defaultValue = "Java") String category) {
        List<String> questions = BANK.getOrDefault(category, BANK.get("Java"));
        return Map.of("category", BANK.containsKey(category) ? category : "Java", "questions", questions);
    }
}
