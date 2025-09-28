import { Component } from '@angular/core';
import {NgClass} from '@angular/common';
import {ButtonDirective, ButtonIcon} from 'primeng/button';

@Component({
  selector: 'app-navbar',
  imports: [
    ButtonDirective,
    ButtonIcon
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

}
