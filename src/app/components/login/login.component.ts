import {Component} from '@angular/core';
import {Card} from 'primeng/card';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {PasswordDirective} from 'primeng/password';
import {InputText} from 'primeng/inputtext';
import {ButtonDirective} from 'primeng/button';


@Component({
  selector: 'app-login',
  imports: [
    Card,
    ReactiveFormsModule,
    PasswordDirective,
    InputText,
    ButtonDirective
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
form!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Login data:', this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
