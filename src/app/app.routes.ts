import { Routes } from '@angular/router';
import {LoginComponent} from './components/login/login.component';
import {ConfigComponent} from './components/config/config.component';
import {LogoutComponent} from './components/logout/logout.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'config', component: ConfigComponent },
  { path: 'logout', component: LogoutComponent },

];
