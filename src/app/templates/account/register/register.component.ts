import { Component } from '@angular/core';
import { SITE_LOGO, App_Name } from 'flavor/app_info';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  SITE_LOGO = SITE_LOGO;
  App_Name = App_Name;

  onSubmit(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const registerData = {
      mobile: formData.get('mobile'),
      email: formData.get('email'),
      password: formData.get('password')
    };

    console.log('Register Data:', registerData);
  }
}
