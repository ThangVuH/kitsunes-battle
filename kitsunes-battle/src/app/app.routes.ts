import { Routes } from '@angular/router';
import { KitsuneList } from './kitsune-list/kitsune-list';
import { KitsuneDetail } from './kitsune-detail/kitsune-detail';
import { KitsuneAdd } from './kitsune-add/kitsune-add';
import { Battle } from './battle/battle';
import { KitsuneNotFound } from './kitsune-not-found/kitsune-not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'kitsunes', pathMatch: 'full' },
  { path: 'kitsunes', component: KitsuneList },
  { path: 'kitsunes/:nom', component: KitsuneDetail },
  { path: 'add', component: KitsuneAdd },
  { path: 'battle', component: Battle },
  { path: '**', component: KitsuneNotFound },
];