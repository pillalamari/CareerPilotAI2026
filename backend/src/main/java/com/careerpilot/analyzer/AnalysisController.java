package com.careerpilot.analyzer;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/analyze")
@CrossOrigin(origins = "http://localhost:5173")
public class AnalysisController {
    private static final List<String> SKILLS = List.of(
        "java", "spring boot", "sql", "mysql", "python", "javascript", "react",
        "html", "css", "rest api", "git", "github", "docker", "aws", "testing",
        "data structures", "algorithms", "hibernate", "microservices"
    );

    public record TextRequest(String resumeText, String jobDescription) {}

    @PostMapping("/resume")
    public Map<String, Object> resume(@RequestBody TextRequest request) {
        String text = safe(request.resumeText()).toLowerCase(Locale.ROOT);
        if (text.isBlank()) return Map.of("score", 0, "skills", List.of(),
            "suggestions", List.of("Paste your resume text to receive feedback."));
        List<String> found = SKILLS.stream().filter(text::contains).toList();
        List<String> tips = new ArrayList<>();
        if (!text.contains("project")) tips.add("Add 2–3 projects with your contribution and measurable results.");
        if (!text.contains("experience")) tips.add("Include internships, volunteering, or practical experience where relevant.");
        if (!text.contains("sql") && !text.contains("database")) tips.add("Mention database skills if you have used them.");
        if (text.length() < 500) tips.add("Add more relevant detail; explain what you built, how, and the outcome.");
        if (!text.contains("github") && !text.contains("portfolio")) tips.add("Consider adding a portfolio or GitHub link if it contains polished work.");
        if (tips.isEmpty()) tips.add("Good coverage of common sections and skills. Tailor keywords to each role.");
        int score = Math.min(100, 25 + found.size() * 4 + (text.contains("project") ? 10 : 0)
            + (text.contains("education") ? 5 : 0) + (text.length() > 900 ? 10 : 0));
        return Map.of("score", score, "skills", found, "suggestions", tips);
    }

    @PostMapping("/match")
    public Map<String, Object> match(@RequestBody TextRequest request) {
        Set<String> resume = tokens(safe(request.resumeText()));
        Set<String> jd = tokens(safe(request.jobDescription()));
        if (jd.isEmpty()) return Map.of("matchPercent", 0, "matched", List.of(), "missing", List.of());
        List<String> matched = jd.stream().filter(resume::contains).sorted().toList();
        List<String> missing = jd.stream().filter(t -> !resume.contains(t)).sorted().toList();
        int percent = (int) Math.round(100.0 * matched.size() / jd.size());
        return Map.of("matchPercent", percent, "matched", matched, "missing", missing);
    }

    private static String safe(String value) { return value == null ? "" : value; }
    private static Set<String> tokens(String value) {
        return Arrays.stream(value.toLowerCase(Locale.ROOT).split("[^a-z0-9+#.]+"))
            .filter(t -> t.length() > 2 && !Set.of("the","and","for","with","you","are","will","our","your","this","that").contains(t))
            .collect(Collectors.toCollection(TreeSet::new));
    }
}
