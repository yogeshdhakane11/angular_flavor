import { Component } from '@angular/core';
import { App_Name, Footer_name, SITE_MOBILE, SITE_EMAIL } from 'flavor/app_info';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  App_Name = App_Name;
  Footer_name = Footer_name;
  SITE_MOBILE = SITE_MOBILE;
  SITE_EMAIL = SITE_EMAIL;
}
