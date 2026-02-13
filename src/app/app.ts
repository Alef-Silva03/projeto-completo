import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit , OnDestroy{
  isAuthenticated = false;
   private authSubscription!: Subscription;
 
   constructor(
     private authService: AuthService,
     private router: Router
   ) {}
 
   ngOnInit() {
     // Verifica se o usuário já está autenticado ao iniciar
     this.isAuthenticated = this.authService.isAuthenticad();
     
     // Assina o observable para atualizar o estado quando o login/logout acontecer
     this.authSubscription = this.authService.isLoggedIn$.subscribe(
       (loggedIn) => this.isAuthenticated = loggedIn
     );
   }
 
   ngOnDestroy() {
     // Previne memory leak
     this.authSubscription.unsubscribe();
   }
 
   logout() {
     this.authService.logout();     // Remove o token do localStorage
     this.router.navigate(['/login']); // 
   }
 }
 