package feedback.feedbackexperience.controller;

import feedback.feedbackexperience.model.Feedback;
import feedback.feedbackexperience.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/FeedbackDb")
@CrossOrigin(origins = "http://localhost:5173")
public class FeedbackController {

    @Autowired
    private FeedbackService service;

    // 1. Save single feedback
    @PostMapping
    public Feedback submitFeedback(@RequestBody Feedback feedback) {
        return service.saveFeedback(feedback);
    }

    // 2. Bulk save feedback
    @PostMapping("/bulk")
    public List<Feedback> submitFeedbacks(@RequestBody List<Feedback> feedbacks) {
        return service.saveFeedbacks(feedbacks);
    }

    // 3. Delete feedback by ID
    @DeleteMapping("/{id}")
    public String deleteFeedback(@PathVariable int id) {
        return service.deleteFeedback(id);
    }

    // 4. Update feedback by ID
    @PutMapping("/{id}")
    public Feedback updateFeedback(@PathVariable int id, @RequestBody Feedback feedback) {
        return service.updateFeedback(id, feedback);
    }

    // ✅ 5. Get feedback by ID (updated to use Long)
    @GetMapping("/{id}")
    public Feedback getFeedbackById(@PathVariable Long id) {
        return service.getFeedbackById(id);
    }
}
