import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="not-found-page">
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a routerLink="/" class="btn btn-primary">Go Home</a>
    </section>
  `,
  styles: [
    `
      .not-found-page {
        min-height: 50vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 10px;
        padding: 60px 20px;
      }
      h1 {
        font-size: 4rem;
        color: var(--primary);
        margin: 0;
      }
      p {
        color: var(--text-muted);
        margin-bottom: 10px;
      }
    `,
  ],
})
export class NotFoundComponent {}
