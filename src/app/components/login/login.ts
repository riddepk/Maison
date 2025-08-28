import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  //standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})


export class Login {
  protected readonly title = signal('Maisonnette');

  private readonly _httpClient = inject(HttpClient);
  private readonly _formBuilder = inject(FormBuilder);
  private readonly _toastrService = inject(ToastrService);

  protected readonly loginFormGroup = this._formBuilder.group({
    username: new FormControl('', [Validators.required, Validators.minLength(4), Validators.maxLength(30)]),
    password: new FormControl('', [Validators.required, Validators.minLength(4), Validators.maxLength(30)])
  });

  login(): void {
    if (!this.loginFormGroup.valid) {
      this._toastrService.warning('Veuillez remplir correctement le formulaire');
      return;
    }

    this._httpClient.post<void>('http://localhost:5118/api/user', this.loginFormGroup.value).subscribe({
      next: () => {
        this._toastrService.success('Bienvenue !');
        this.loginFormGroup.reset();
      },
      error: (err) => {
        this._toastrService.error('Erreur lors de la connexion');
        console.error(err);
      }
    });
  }

  getFieldErrors(controlName: string): string[] {
    const control = this.loginFormGroup.get(controlName);
    if (!control || !control.errors || !(control.touched || control.dirty)) {
      return [];
    }

    const messages: string[] = [];

    if (control.hasError('required')) {
      messages.push(`${controlName} est requis`);
    }
    if (control.hasError('minlength')) {
      const requiredLength = control.getError('minlength').requiredLength;
      messages.push(`${controlName} doit contenir au moins ${requiredLength} caractères`);
    }
    if (control.hasError('maxlength')) {
      const maxLength = control.getError('maxlength').requiredLength;
      messages.push(`${controlName} ne peut pas dépasser ${maxLength} caractères`);
    }

    return messages;
  }
}
