import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { KitsuneService } from '../services/kitsune';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-kitsune-add',
  styleUrl: './kitsune-add.css',
  templateUrl: './kitsune-add.html',
})
export class KitsuneAdd {
  private fb = inject(FormBuilder);
  private service = inject(KitsuneService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    nom: ['', [Validators.required, this.nomUnique()]],
    description: ['', Validators.required],
    pv: [100, [Validators.required, Validators.min(1)]],
    force: [10, [Validators.required, Validators.min(1)]],
    vitesse: [10, [Validators.required, Validators.min(1)]],
  });

  private nomUnique(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const nom = (control.value ?? '').trim().toLowerCase();
      if (!nom) return null;
      const existe = this.service
        .getAll()
        .some(k => k.nom.trim().toLowerCase() === nom);
      return existe ? { nomUtilise: true } : null;
    };
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valeurs = this.form.getRawValue();

    this.service.add({
      ...valeurs,
      nom: valeurs.nom.trim(),
      enRepos: false,
      victoires: 0,
      boost: false,
    });

    this.router.navigate(['/kitsunes']);
  }
}
