import { Component, signal, effect, inject, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TodoService } from './services/todo.service';
import { Todo } from './models/todo.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private todoService = inject(TodoService);
  
  todos = signal<Todo[]>([]);
  isLoading = signal(true);
  isDark = signal(false);
  selectedCategory = signal<string>('');

  // Computed values
  completedCount = computed(() => {
    return this.todos().filter(todo => todo.completed).length;
  });

  filteredTodos = computed(() => {
    const category = this.selectedCategory();
    if (!category) return this.todos();
    
    return this.todos().filter(todo => todo.category === category);
  });

  // NOUVELLE MÉTHODE : Grouper les tâches par catégorie
  getTodosByCategory(category: string): Todo[] {
    return this.todos().filter(todo => {
      // Si category est vide string, on prend les todos sans catégorie
      if (category === '') {
        return !todo.category || todo.category === '';
      }
      // Sinon on filtre par la catégorie exacte
      return todo.category === category;
    });
  }

  // Obtenir toutes les catégories uniques pour l'affichage groupé
  getCategories(): string[] {
    const categories = this.todos()
      .map(todo => todo.category || '')
      .filter(category => category !== '');
    
    // Retourner les catégories uniques + la catégorie vide pour "Sans catégorie"
    return ['', ...new Set(categories)];
  }

  constructor() {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', e => this.isDark.set(e.matches));
    
    effect(() => {
      document.documentElement.dataset['theme'] = this.isDark() ? 'dark' : 'light';
    });
  }

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe({
      next: (data) => {
        this.todos.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  addTodo(title: string, category: string = '') {
    if (!title.trim()) return;
    
    this.todoService.addTodo({ 
      title: title.trim(), 
      completed: false,
      category: category || undefined
    } as Todo).subscribe(todo => {
      this.todos.update(t => [...t, todo]);
    });
  }

  toggle(todo: Todo) {
    const updatedTodo = { ...todo, completed: !todo.completed };
    
    this.todoService.updateTodo(updatedTodo).subscribe({
      next: () => {
        this.todos.update(t => t.map(x => x.id === todo.id ? updatedTodo : x));
      },
      error: (error) => {
        console.error('Error updating todo:', error);
      }
    });
  }

  delete(id?: number) {
    if (!id) return;
    
    this.todoService.deleteTodo(id).subscribe({
      next: () => {
        this.todos.update(t => t.filter(x => x.id !== id));
      },
      error: (error) => {
        console.error('Error deleting todo:', error);
      }
    });
  }

  changeCategory(todo: Todo, event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const newCategory = selectElement.value;
    
    const updatedTodo = { ...todo, category: newCategory || undefined };
    
    this.todoService.updateTodo(updatedTodo).subscribe({
      next: () => {
        this.todos.update(t => t.map(t => t.id === todo.id ? updatedTodo : t));
      },
      error: (error) => {
        console.error('Error updating category:', error);
      }
    });
  }

  setCategoryFilter(category: string) {
    this.selectedCategory.set(category);
  }

  toggleTheme() {
    this.isDark.set(!this.isDark());
  }
  getAllCategories(): string[] {
  return ['Travail', 'Maison', 'Études', 'Courses', 'Santé', 'Loisirs', 'Personnel', 'Urgent'];
}

getCategoryIcon(category: string): string {
  const icons: { [key: string]: string } = {
    'Travail': 'work',
    'Maison': 'home',
    'Études': 'school',
    'Courses': 'shopping_cart',
    'Santé': 'favorite',
    'Loisirs': 'sports_esports',
    'Personnel': 'person',
    'Urgent': 'warning',
    '': 'folder'
  };
  return icons[category] || 'folder';
}
}