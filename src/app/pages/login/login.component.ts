import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProfileService } from '../../services/profile.service';
import { InteractionService } from '../../services/interaction.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  errorMessage = '';
  loading = false;
  demoCredentials: { email: string; password: string } | null = null;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private profiles: ProfileService,
    private interactions: InteractionService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    this.demoCredentials = await this.auth.getDemoCredentials();
  }

  fillDemo(): void {
    if (this.demoCredentials) {
      this.form.patchValue({ email: this.demoCredentials.email, password: this.demoCredentials.password });
    }
  }

  async submit(): Promise<void> {
    this.errorMessage = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    const { email, password } = this.form.value;
    const result = await this.auth.login(email!, password!);
    this.loading = false;
    if (result.success) {
      if (result.profile) {
        this.profiles.upsertIntoCache(result.profile);
        await this.interactions.loadForProfile(result.profile.id);
      }
      this.router.navigateByUrl('/dashboard');
    } else {
      this.errorMessage = result.message || 'Login failed.';
    }
  }
}
