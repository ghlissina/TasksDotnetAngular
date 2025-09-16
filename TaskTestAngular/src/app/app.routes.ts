import { Routes } from '@angular/router';
import { List } from './components/Tasks/list/list';
import { Home } from './shared/home/home';

export const routes: Routes = [

{path : 'tasks', component : List},


{path : 'dashboard', component : Home},
];
