import { Component, computed, inject, signal } from '@angular/core';
import { KitsuneService } from '../services/kitsune';
import { Kitsune } from '../models/kitsune';

interface Combattant {
  kitsune: Kitsune;
  pv: number; // copie des PV, utilisée seulement pendant le combat
}

@Component({
  imports: [],
  selector: 'app-battle',
  styleUrl: './battle.css',
  templateUrl: './battle.html',
})

export class Battle {
  private service = inject(KitsuneService);
  private readonly delaiResultatMs = 3000;

  selection = signal<Kitsune[]>([]);
  enCombat = signal(false);
  resultat = signal<string | null>(null);

  disponibles = computed(() => {
    this.service.changements(); // dépendance : recalcule quand un repos change
    return this.service.getAll().filter(k => !k.enRepos);
  });

  peutCombattre = computed(
    () => this.selection().length === 2 && !this.enCombat()
  );

  estSelectionne(k: Kitsune): boolean {
    return this.selection().includes(k);
  }

  basculer(k: Kitsune): void {
    if (this.enCombat()) return;

    this.selection.update(liste =>
      liste.includes(k)
        ? liste.filter(x => x !== k)
        : liste.length < 2
          ? [...liste, k]
          : liste
    );
  }

  combattre(): void {
    if (!this.peutCombattre()) return;

    const [a, b] = this.selection();
    this.resultat.set(null);
    this.enCombat.set(true);

    const gagnant = this.simuler(a, b);
    const perdant = gagnant === a ? b : a;

    setTimeout(() => this.terminer(gagnant, perdant), this.delaiResultatMs);
  }

  // Calcule le gagnant, sans toucher aux vrais PV des kitsunes
  private simuler(a: Kitsune, b: Kitsune): Kitsune {
    const c1: Combattant = { kitsune: a, pv: a.boost ? a.pv * 2 : a.pv };
    const c2: Combattant = { kitsune: b, pv: b.boost ? b.pv * 2 : b.pv };

    let attaquant: Combattant;
    let defenseur: Combattant;

    if (a.vitesse > b.vitesse) {
      [attaquant, defenseur] = [c1, c2];
    } else if (a.vitesse < b.vitesse) {
      [attaquant, defenseur] = [c2, c1];
    } else {
      [attaquant, defenseur] = Math.random() < 0.5 ? [c1, c2] : [c2, c1];
    }

    while (true) {
      defenseur.pv -= attaquant.kitsune.force;
      if (defenseur.pv <= 0) return attaquant.kitsune;
      [attaquant, defenseur] = [defenseur, attaquant]; // on change de tour
    }
  }

  private terminer(gagnant: Kitsune, perdant: Kitsune): void {
    gagnant.victoires++;
    gagnant.boost = false;
    perdant.boost = false;
    this.service.mettreEnRepos(perdant);

    this.selection.set([]);
    this.resultat.set(`${gagnant.nom} a vaincu ${perdant.nom} !`);
    this.enCombat.set(false);
  }
}