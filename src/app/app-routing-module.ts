//Name: Gustavo Miranda
//StudentID: 101488574

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Missiondetails } from './missiondetails/missiondetails';
import { Missionlist } from './missionlist/missionlist';

const routes: Routes = [
  { path: '', component: Missionlist },
  { path: 'missions/:flightNumber', component: Missiondetails },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }
