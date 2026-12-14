package com.careerpilot;

import com.careerpilot.analyzer.AnalysisController;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CareerPilotApplicationTests {
    private final AnalysisController controller = new AnalysisController();

    @Test
    void resumeAnalysisFindsSkillsAndSuggestions() {
        var result = controller.resume(new AnalysisController.TextRequest(
            "Java Spring Boot SQL MySQL projects education GitHub", ""));
        assertTrue((Integer) result.get("score") > 0);
        assertTrue(((java.util.List<?>) result.get("skills")).contains("java"));
    }

    @Test
    void emptyResumeReturnsHelpfulSuggestion() {
        var result = controller.resume(new AnalysisController.TextRequest("", ""));
        assertEquals(0, result.get("score"));
        assertFalse(((java.util.List<?>) result.get("suggestions")).isEmpty());
    }

    @Test
    void matchingReturnsMatchedAndMissingTerms() {
        var result = controller.match(new AnalysisController.TextRequest(
            "Java Spring Boot SQL", "Java Spring Boot React AWS"));
        assertTrue((Integer) result.get("matchPercent") > 0);
        assertTrue(((java.util.List<?>) result.get("matched")).contains("java"));
        assertTrue(((java.util.List<?>) result.get("missing")).contains("react"));
    }
}
