import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { History } from './history/history';

export const routes: Routes = [
{ path: '', component: Dashboard },
{ path: 'history', component: History },
];
