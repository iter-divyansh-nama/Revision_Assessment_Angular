import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthFacade } from './store/auth/auth.facade';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private authFacade = inject(AuthFacade);

  ngOnInit(): void {
    // Attempt to restore the session from local storage on app startup
    this.authFacade.autoLogin();
  }
}
