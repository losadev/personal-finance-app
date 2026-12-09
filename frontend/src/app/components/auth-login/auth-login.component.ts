import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiRestService } from '@app/services/api-rest.service';
import { environment } from '../../../environments/environment.development';

@Component({
  selector: 'app-auth-login',
  standalone: false,
  templateUrl: './auth-login.component.html',
  styleUrl: './auth-login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLoginComponent implements OnInit {
  passwordVisible = false;

  formControl!: FormGroup;

  constructor(private apiRestService: ApiRestService) {}

  ngOnInit(): void {
    this.formControl = new FormGroup({
      email: new FormControl('', [Validators.email, Validators.required]),
      password: new FormControl('', [
        Validators.minLength(8),
        Validators.required,
        Validators.maxLength(255),
      ]),
    });
  }

  onSubmit() {
    this.apiRestService
      .post(environment.apiUrl, this.formControl.value)
      .subscribe((res) => console.log(res));
  }

  get email() {
    return this.formControl.get('email');
  }

  get password() {
    return this.formControl.get('password');
  }
}
