import { Component } from '@angular/core';
import { SITE_LOGO, App_Name } from 'flavor/app_info';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  SITE_LOGO = SITE_LOGO;
  App_Name = App_Name;

  onSubmit(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const loginData = {
      username: formData.get('username'),
      password: formData.get('password')
    };

    console.log('Login Data:', loginData);
  }
}
