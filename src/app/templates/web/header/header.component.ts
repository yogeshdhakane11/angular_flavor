import { Component } from '@angular/core';
import { App_Name, SITE_LOGO, SITE_MOBILE } from 'flavor/app_info';
export * from 'flavor/app_info';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  App_Name = App_Name;
  SITE_LOGO = SITE_LOGO;
  SITE_MOBILE = SITE_MOBILE;
}
