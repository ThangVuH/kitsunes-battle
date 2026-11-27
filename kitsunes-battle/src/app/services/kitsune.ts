import { Injectable, signal } from '@angular/core';
import { Kitsune } from '../models/kitsune';

const DUREE_REPOS_MS = 60_000;

@Injectable({ providedIn: 'root' })
export class KitsuneService {
  private kitsunes: Kitsune[] = [
    { nom: 'Akira', description: 'hey', pv: 100, force: 12, vitesse: 8,
      enRepos: false, victoires: 3, boost: true },
    { nom: 'Bob', description: 'hi', pv: 120, force: 10, vitesse: 5,
      enRepos: true, victoires: 0, boost: false },
    { nom: 'Celine', description: '...', pv: 110, force: 8, vitesse: 6,
      enRepos: false, victoires: 0, boost: false },
    { nom: 'Dylan', description: '...', pv: 150, force: 14, vitesse: 10,
      enRepos: true, victoires: 5, boost: true },
    { nom: 'Eric', description: '...', pv: 95, force: 11, vitesse: 9,
      enRepos: false, victoires: 0, boost: false },
  ];

  getAll(): Kitsune[] { return this.kitsunes; }

  getByName(nom: string): Kitsune | undefined {
    return this.kitsunes.find(k => k.nom === nom);
  }

  add(k: Kitsune): void { this.kitsunes.push(k); }
  
  readonly changements = signal(0);
  mettreEnRepos(k: Kitsune): void {
    k.enRepos = true;
    this.changements.update(n => n + 1);

    setTimeout(() => {
      k.enRepos = false;
      this.changements.update(n => n + 1);
    }, DUREE_REPOS_MS);
  }
}