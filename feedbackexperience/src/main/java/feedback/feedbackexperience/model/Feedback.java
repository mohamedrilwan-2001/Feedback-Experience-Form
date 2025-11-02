package feedback.feedbackexperience.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity

public class Feedback {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String course;
    private String message;
    private String email;
}
