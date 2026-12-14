import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonIcon, IonButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, cardOutline, callOutline, mailOutline, logOutOutline } from 'ionicons/icons';
import { GetProfileUseCase } from '../../domain/get-profile.usecase';
import { LogoutUseCase } from '../../domain/logout.usecase';
import { User } from '../../../shared/domain/models/user.model';
import { joinedLabel } from '../../../shared/utils/date-label';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonIcon, IonButton],
  template: `
    <ion-header>
      <ion-toolbar><ion-title>Perfil</ion-title></ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div class="center">
        @if (user?.imageProfile) {
          <img class="avatar" [src]="user?.imageProfile" alt="Foto de perfil" />
        } @else {
          <div class="avatar initials">{{ initial }}</div>
        }
        <h2>{{ user?.name }}</h2>
        <p class="muted">{{ joined }}</p>
      </div>

      <ion-list lines="full">
        <ion-item>
          <ion-icon slot="start" name="person-outline"></ion-icon>
          <ion-label><p>Nombre completo</p><h3>{{ user?.name }}</h3></ion-label>
        </ion-item>
        <ion-item>
          <ion-icon slot="start" name="card-outline"></ion-icon>
          <ion-label><p>Número de identidad</p><h3>{{ user?.dni }}</h3></ion-label>
        </ion-item>
        <ion-item>
          <ion-icon slot="start" name="call-outline"></ion-icon>
          <ion-label><p>Número de teléfono</p><h3>{{ user?.phoneNumber }}</h3></ion-label>
        </ion-item>
        <ion-item>
          <ion-icon slot="start" name="mail-outline"></ion-icon>
          <ion-label><p>Correo electrónico</p><h3>{{ user?.email }}</h3></ion-label>
        </ion-item>
      </ion-list>

      <ion-button expand="block" color="danger" class="ion-margin-top" (click)="logout()">
        <ion-icon slot="start" name="log-out-outline"></ion-icon>
        Cerrar sesión
      </ion-button>
    </ion-content>
  `,
  styles: [`
    .center { text-align: center; margin-bottom: 16px; }
    .avatar { width: 110px; height: 110px; border-radius: 50%; object-fit: cover; margin: 8px auto;
      border: 3px solid #8bc3b4; background: #f3e9d8; display: block; }
    .avatar.initials { display: flex; align-items: center; justify-content: center; font-size: 44px; font-weight: 700; color: #26067f; }
    h2 { margin: 8px 0 0; font-weight: 700; }
    .muted { color: #8b8b8b; margin: 4px 0 0; }
  `]
})
export class ProfilePage implements OnInit {
  user?: User;

  constructor(private getProfile: GetProfileUseCase, private logoutUseCase: LogoutUseCase, private router: Router) {
    addIcons({ personOutline, cardOutline, callOutline, mailOutline, logOutOutline });
  }

  get initial(): string {
    return ((this.user?.name ?? '?')[0] ?? '?').toUpperCase();
  }

  get joined(): string {
    return joinedLabel(this.user?.createdAtUtc);
  }

  ngOnInit() {
    this.getProfile.execute().subscribe({
      next: user => (this.user = user),
      error: err => console.error('No se pudo cargar el perfil', err)
    });
  }

  async logout() {
    await this.logoutUseCase.execute();
    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
