import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KitsuneService } from '../services/kitsune';

@Component({
  imports: [RouterLink],
  selector: 'app-kitsune-list',
  styleUrl: './kitsune-list.css',
  templateUrl: './kitsune-list.html',
})
export class KitsuneList {
  private service = inject(KitsuneService);
  kitsunes = this.service.getAll();
}
