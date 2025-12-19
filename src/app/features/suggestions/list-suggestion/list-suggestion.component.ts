import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent {

  searchForm: FormGroup;

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      likes: 0,
      favorite: false
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      likes: 0,
      favorite: false
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employés.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      likes: 0,
      favorite: false
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      likes: 0,
      favorite: false
    },
    {
      id: 5,
      title: 'Formation à la sécurité informatique',
      description: 'Formation sur les bonnes pratiques de sécurité informatique.',
      category: 'Formation',
      date: new Date('2025-02-05'),
      status: 'acceptee',
      likes: 0,
      favorite: false
    }
  ];

  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      title: [''],
      category: ['']
    });
  }

  like(s: Suggestion): void {
    s.likes++;
  }

  toggleFavorite(s: Suggestion): void {
    s.favorite = !s.favorite;
  }

  filteredSuggestions(): Suggestion[] {
    const title = this.searchForm.get('title')?.value.toLowerCase();
    const category = this.searchForm.get('category')?.value.toLowerCase();

    return this.suggestions.filter(s =>
      (!title || s.title.toLowerCase().includes(title)) &&
      (!category || s.category.toLowerCase().includes(category))
    );
  }
}
