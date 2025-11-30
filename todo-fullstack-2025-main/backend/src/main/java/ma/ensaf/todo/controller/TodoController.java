package ma.ensaf.todo.controller;

import java.util.List;
import java.util.Map;


import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.ensaf.todo.entity.Todo;

import ma.ensaf.todo.service.TodoService;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:4200", allowCredentials = "true")
@RequiredArgsConstructor
public class TodoController {

    private final TodoService service;

    // ENDPOINTS EXISTANTS
    @GetMapping
    public List<Todo> findAll() {
        return service.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Todo create(@Valid @RequestBody Todo todo) {
        return service.create(todo);
    }

    @PutMapping("/{id}")
    public Todo update(@PathVariable Long id, @Valid @RequestBody Todo todo) {
        return service.update(id, todo);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    // NOUVEAUX ENDPOINTS POUR PRIORITÉS + DATES
    
    // Bascule complété/incomplet
    @PatchMapping("/{id}/toggle")
    public Todo toggleTodo(@PathVariable Long id) {
        Todo todo = service.findById(id);
        todo.setCompleted(!todo.isCompleted());
        

        return service.update(id, todo);
    }


    // Tâches par catégorie
    @GetMapping("/category/{category}")
    public List<Todo> findByCategory(@PathVariable String category) {
        return service.findByCategory(category);
    }

    



    
    // Tâches complétées
    @GetMapping("/completed")
    public List<Todo> findCompletedTodos() {
        return service.findByCompleted(true);
    }

    // Tâches actives
    @GetMapping("/active")
    public List<Todo> findActiveTodos() {
        return service.findByCompleted(false);
    }
}