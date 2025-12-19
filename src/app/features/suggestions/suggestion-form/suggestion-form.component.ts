import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent {

  suggestionForm: FormGroup;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.suggestionForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern(/^[A-Z][a-zA-Z]*$/)
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      category: ['', Validators.required],
      date: [{ value: new Date().toISOString().substring(0, 10), disabled: true }],
      status: [{ value: 'en attente', disabled: true }]
    });
  }

  submit(): void {
    if (this.suggestionForm.invalid) {
      return;
    }

    const newSuggestion: Suggestion = {
      id: Date.now(), // auto incrément simple
      title: this.suggestionForm.get('title')?.value,
      description: this.suggestionForm.get('description')?.value,
      category: this.suggestionForm.get('category')?.value,
      date: new Date(),
      status: 'en attente',
      likes: 0,
      favorite: false
    };

    // ➜ normalement via service
    console.log('Suggestion ajoutée :', newSuggestion);

    this.router.navigate(['/suggestions']);
  }
}
