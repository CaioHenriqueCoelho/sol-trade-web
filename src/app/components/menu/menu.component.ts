import { Component } from '@angular/core';
import {MenuItem} from 'primeng/api';
import {PanelMenu} from 'primeng/panelmenu';

@Component({
  selector: 'app-menu',
  imports: [
    PanelMenu
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {

  items: MenuItem[];

  constructor() {
    this.items = [
      {
        label: 'Início',
        icon: 'pi pi-home',
        routerLink: '/'
      },
      {
        label: 'Configurações',
        icon: 'pi pi-cog',
        routerLink: '/config'
      },
      {
        label: 'Logout',
        icon: 'pi pi-sign-out',
        routerLink: '/logout'
      }
    ];
  }

  logout() {
    console.log('Logout clicado');
    // Coloque aqui sua lógica de logout real
  }
}
