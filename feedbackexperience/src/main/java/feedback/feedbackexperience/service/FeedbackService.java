package feedback.feedbackexperience.service;

import feedback.feedbackexperience.model.Feedback;
import feedback.feedbackexperience.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeedbackService {

    @Autowired
    private FeedbackRepository repository;

    public Feedback saveFeedback(Feedback feedback) {
        return repository.save(feedback);
    }

    public List<Feedback> saveFeedbacks(List<Feedback> feedbacks) {
        return repository.saveAll(feedbacks);
    }

    public String deleteFeedback(int id) {
        repository.deleteById((long) id);
        return "Feedback deleted with ID: " + id;
    }

    public Feedback updateFeedback(int id, Feedback feedback) {
        Feedback existing = repository.findById((long) id).orElse(null);
        if (existing != null) {
            existing.setName(feedback.getName());
            existing.setCourse(feedback.getCourse());
            existing.setMessage(feedback.getMessage());
            existing.setEmail(feedback.getEmail());
            return repository.save(existing);
        }
        return null;
    }

    // ✅ Existing method using int
    public Feedback getFeedbackById(int id) {
        return repository.findById((long) id).orElse(null);
    }

    // ✅ Added method using Long
    public Feedback getFeedbackById(Long id) {
        return repository.findById(id).orElse(null);
    }
}
