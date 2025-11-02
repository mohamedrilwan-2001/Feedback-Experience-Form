package feedback.feedbackexperience.repository;

import feedback.feedbackexperience.model.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;


public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
}
