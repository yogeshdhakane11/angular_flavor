import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { DashboardBaseRoutingModule } from './dashboard-base-routing.module';
import { DashboardBaseComponent } from './dashboard-base.component';

@NgModule({
  declarations: [DashboardBaseComponent, DashboardComponent],
imports: [CommonModule, DashboardBaseRoutingModule]
})
export class DashboardBaseModule { }
