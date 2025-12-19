import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './core/home/home.component';
import { NotfoundComponent } from './core/notfound/notfound.component';
import { ListSuggestionComponent } from './features/suggestions/list-suggestion/list-suggestion.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // route par défaut
  { path: 'home', component: HomeComponent },
  //{ path: 'listSuggestion', component: ListSuggestionComponent },
  { path: 'suggestions', loadChildren: () => import('./features/suggestions/suggestions.module').then(m => m.SuggestionsModule) },
  { path: 'users', loadChildren: () => import('./features/users/users.module').then(m => m.UsersModule) },

 {
  path: 'suggestions',
  loadChildren: () =>
    import('./features/suggestions/suggestions.module').then(m => m.SuggestionsModule)
},
{
  path: 'users',
  loadChildren: () =>
    import('./features/users/users.module').then(m => m.UsersModule)
},
  { 
    path: '**', component: NotfoundComponent 
  } // Not found
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
