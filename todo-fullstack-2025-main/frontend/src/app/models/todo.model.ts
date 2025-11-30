export interface Todo {
    id?: number;
    title: string;
    completed: boolean;

    category?: string; // 

    // Méthode calculée dans le backend (pas obligatoire mais utile)
    dueIn?: string;
}