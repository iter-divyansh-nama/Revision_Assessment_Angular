import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthFacade } from '../../store/auth/auth.facade';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.css',
})
export class UnauthorizedComponent {
  private authFacade = inject(AuthFacade);
  private router = inject(Router);

  isAdmin$ = this.authFacade.isAdmin$;

  goToMyDashboard(): void {
    this.authFacade.isAdmin$.subscribe((isAdmin) => {
      this.router.navigate([isAdmin ? '/admin' : '/user']);
    });
  }

  logout(): void {
    this.authFacade.logout();
  }
}
