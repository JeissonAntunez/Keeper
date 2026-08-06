import {Injectable, signal, computed, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {Observable, tap} from 'rxjs';
import {LoginRequest, RegisterRequest, AuthResponse} from '../models/auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);  
  private readonly apiUrl = 'http://localhost:7029/api/auth';

// Estado reactivo global de autenticación
    private currentUserSignal = signal<AuthResponse | null>(this.loadFromStorage());
    isAuthenticated = computed(() => this.currentUserSignal() !== null);
    currentUser = computed(() => this.currentUserSignal());

    private loadFromStorage(): AuthResponse | null {
        const raw = localStorage.getItem('auth');
        return raw ? JSON.parse(raw) : null;
    }

    login(credentials: LoginRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
            tap(response =>  this.setSession(response))
            
        );
    }

    register(data: RegisterRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
            tap(response => this.setSession(response))
        );
    }

    logout(): void {
        localStorage.removeItem('auth');
        this.currentUserSignal.set(null);
        this.router.navigate(['/login']);
    }

    getToken(): string | null {
        return this.currentUserSignal()?.token ?? null;
    }

    // es comun el localStorage para guardar el token de autenticación y la información del usuario, pero en aplicaciones más complejas se pueden usar otras estrategias como cookies seguras o almacenamiento en memoria. Como httpOnly cookies no son accesibles desde JavaScript, son más seguras frente a ataques XSS, pero requieren configuración adicional en el servidor y el cliente para manejar la autenticación.

    private setSession(response: AuthResponse): void {
        localStorage.setItem('auth', JSON.stringify(response));
        this.currentUserSignal.set(response);
    }




}