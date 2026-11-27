import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { KitsuneService } from '../services/kitsune';
import { Kitsune } from '../models/kitsune';
import { KitsuneNotFound } from '../kitsune-not-found/kitsune-not-found';

@Component({
  imports: [KitsuneNotFound],
  selector: 'app-kitsune-detail',
  styleUrl: './kitsune-detail.css',
  templateUrl: './kitsune-detail.html',
})
export class KitsuneDetail {
  
  private route = inject(ActivatedRoute);
  private service = inject(KitsuneService);

  kitsune: Kitsune | undefined;
  echecs = 0;
  readonly maxEchecs = 3;
  readonly chanceBoost = 0.25;

  constructor() {
    const nom = this.route.snapshot.paramMap.get('nom');
    this.kitsune = nom ? this.service.getByName(nom) : undefined;
  }

  get boutonDesactive(): boolean {
    return !this.kitsune || this.kitsune.boost || this.echecs >= this.maxEchecs;
  }

  tenterBoost(): void {
    if (!this.kitsune || this.boutonDesactive) return;

    if (Math.random() < this.chanceBoost) {
      this.kitsune.boost = true;
    } else {
      this.echecs++;
    }
  }
}
