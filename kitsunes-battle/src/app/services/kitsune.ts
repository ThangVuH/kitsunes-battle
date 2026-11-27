import { Injectable } from '@angular/core';
import { Kitsune } from '../models/kitsune';

@Injectable({ providedIn: 'root' })
export class KitsuneService {
  private kitsunes: Kitsune[] = [
    { nom: 'Akira', description: '...', pv: 100, force: 12, vitesse: 8,
      enRepos: false, victoires: 0, boost: false },
    { nom: 'Bob', description: '...', pv: 100, force: 10, vitesse: 5,
      enRepos: false, victoires: 0, boost: false },
    { nom: 'Celine', description: '...', pv: 100, force: 8, vitesse: 6,
      enRepos: false, victoires: 0, boost: false },
    { nom: 'Dylan', description: '...', pv: 100, force: 14, vitesse: 10,
      enRepos: false, victoires: 0, boost: false },
    { nom: 'Eric', description: '...', pv: 100, force: 11, vitesse: 9,
      enRepos: false, victoires: 0, boost: false },
  ];

  getAll(): Kitsune[] { return this.kitsunes; }

  getByName(nom: string): Kitsune | undefined {
    return this.kitsunes.find(k => k.nom === nom);
  }

  add(k: Kitsune): void { this.kitsunes.push(k); }
}