
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WebBaseComponent } from './web-base.component';
import { WebBaseRoutingModule } from './web-base-routing.module';
import { HomeComponent } from '../home/home.component';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    WebBaseComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    WebBaseRoutingModule
  ]
})
export class WebBaseModule { }
