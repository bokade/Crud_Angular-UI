import { Routes } from '@angular/router';
import { CompanyFormComponent } from './components/company-form/company-form.component';
import { CompanyListComponent } from './components/company-list/company-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'save-company', pathMatch: 'full' },
  { path: 'save-company', component: CompanyFormComponent },
  { path: 'save-company/:id', component: CompanyFormComponent },
  { path: 'companies', component: CompanyListComponent }
];
