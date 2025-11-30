package ma.ensaf.todo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;


import ma.ensaf.todo.entity.Todo;

public interface TodoRepository extends JpaRepository<Todo, Long> {

    // Méthodes simples
    List<Todo> findByCompleted(boolean completed);
    List<Todo> findByCategory(String category);

;


}

