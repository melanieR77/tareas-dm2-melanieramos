import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput, IonButton, IonIcon,
  IonSpinner, ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { camera, personOutline, cardOutline, callOutline, mailOutline, person, logOutOutline } from 'ionicons/icons';

import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { AuthApiService } from '../../services/auth-api.service';
import { UserService } from '../../services/user-service';
import { CloudinaryService } from '../../services/cloudinary.service';
import { UpdateUserRequest } from '../../models/user.model';

// Datos del usuario (se usan si el API aún no los tiene)
const DEFAULT_PROFILE = {
  name: 'Melanie Ramos',
  dni: '0318-2005-01540',
  phoneNumber: '9934-5566',
  email: 'melanievchavez2@gmail.com'
};

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput, IonButton, IonIcon, IonSpinner],
  template: `
    <ion-header>
      <ion-toolbar color="primary"><ion-title>Perfil</ion-title></ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="center">
        <div class="avatar" (click)="onPickImage()">
          @if (imageSrc) {
            <img [src]="imageSrc" alt="Foto de perfil" />
          } @else {
            <ion-icon name="person"></ion-icon>
          }
          <span class="badge"><ion-icon name="camera"></ion-icon></span>
        </div>
        <h2>{{ form.name }}</h2>
        <p class="muted">{{ joinedText }}</p>
      </div>

      <ion-item>
        <ion-icon slot="start" name="person-outline"></ion-icon>
        <ion-input label="Nombre completo" labelPlacement="stacked" [(ngModel)]="form.name"></ion-input>
      </ion-item>
      <ion-item>
        <ion-icon slot="start" name="card-outline"></ion-icon>
        <ion-input label="Número de identidad" labelPlacement="stacked" [(ngModel)]="form.dni"></ion-input>
      </ion-item>
      <ion-item>
        <ion-icon slot="start" name="call-outline"></ion-icon>
        <ion-input label="Número de teléfono" labelPlacement="stacked" type="tel" [(ngModel)]="form.phoneNumber"></ion-input>
      </ion-item>
      <ion-item>
        <ion-icon slot="start" name="mail-outline"></ion-icon>
        <ion-input label="Correo electrónico" labelPlacement="stacked" [value]="email" [readonly]="true"></ion-input>
      </ion-item>

      <ion-button expand="block" class="ion-margin-top" (click)="save()" [disabled]="saving">
        @if (saving) { <ion-spinner name="dots"></ion-spinner> } @else { Guardar }
      </ion-button>

      <ion-button expand="block" color="danger" class="ion-margin-top" (click)="logout()" [disabled]="saving">
        <ion-icon slot="start" name="log-out-outline"></ion-icon>
        Cerrar sesión
      </ion-button>
    </ion-content>
  `,
  styles: [`
    .center { text-align: center; margin-bottom: 16px; }
    .avatar { position: relative; width: 120px; height: 120px; margin: 8px auto; border-radius: 50%;
      border: 3px solid #8bc3b4; background: #f3e9d8; display: flex; align-items: center; justify-content: center; }
    .avatar img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
    .avatar > ion-icon { font-size: 64px; color: #8a7a6a; }
    .badge { position: absolute; right: 0; bottom: 0; width: 34px; height: 34px; border-radius: 50%;
      background: #5a31b8; display: flex; align-items: center; justify-content: center; }
    .badge ion-icon { color: #fff; font-size: 18px; }
    h2 { margin: 8px 0 0; font-weight: 700; }
    .muted { color: #8b8b8b; margin: 4px 0 0; }
  `]
})
export class ProfilePage implements OnInit {
  form = { name: DEFAULT_PROFILE.name, dni: DEFAULT_PROFILE.dni, phoneNumber: DEFAULT_PROFILE.phoneNumber };
  email = DEFAULT_PROFILE.email;
  uid = 'user';
  joinedText = '';

  imageSrc = '';          // lo que se muestra (URL de Cloudinary o foto recién tomada)
  imageUrl = '';          // URL guardada en Cloudinary (imageProfile)
  private pendingImage = ''; // foto nueva (data URL) pendiente de subir

  saving = false;

  constructor(
    private auth: AuthService,
    private authApi: AuthApiService,
    private userService: UserService,
    private cloudinary: CloudinaryService,
    private router: Router,
    private toast: ToastController
  ) {
    addIcons({ camera, personOutline, cardOutline, callOutline, mailOutline, person, logOutOutline });
  }

  ngOnInit() {
    this.userService.getMe().subscribe({
      next: user => {
        this.uid = user.uid || this.uid;
        this.form = {
          name: user.name || this.form.name,
          dni: user.dni || this.form.dni,
          phoneNumber: user.phoneNumber || this.form.phoneNumber
        };
        this.email = user.email || this.email;
        this.imageUrl = user.imageProfile ?? '';
        this.imageSrc = this.imageUrl;
        this.joinedText = this.joined(user.createdAtUtc);
      },
      error: err => console.error('No se pudo cargar el perfil', err)
    });
  }

  /** Cámara o galería */
  async onPickImage() {
    try {
      const photo = await Camera.getPhoto({
        quality: 80,
        width: 800,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
        saveToGallery: false,
        promptLabelHeader: 'Seleccionar una opción',
        promptLabelPicture: 'Tomar una foto',
        promptLabelPhoto: 'Elegir de galería'
      });
      if (!photo?.dataUrl) return;
      this.pendingImage = photo.dataUrl;
      this.imageSrc = photo.dataUrl;
    } catch (e) {
      console.log('Selección de imagen cancelada', e);
    }
  }

  /** Sube la foto a Cloudinary y envía el PUT /users/me */
  async save() {
    this.saving = true;
    try {
      let imageProfile = this.imageUrl;

      if (this.pendingImage) {
        imageProfile = await firstValueFrom(
          this.cloudinary.upload(this.pendingImage, environment.cloudinary.folder, `${this.uid}_${Date.now()}`)
        );
        this.imageUrl = imageProfile;
        this.imageSrc = imageProfile;
        this.pendingImage = '';
      }

      const body: UpdateUserRequest = {
        name: this.form.name.trim(),
        phoneNumber: this.form.phoneNumber.trim(),
        dni: this.form.dni.trim(),
        imageProfile
      };
      await firstValueFrom(this.userService.updateMe(body));
      await this.showToast('Perfil actualizado', 'success');
    } catch (e) {
      console.error(e);
      await this.showToast('No se pudo guardar el perfil', 'danger');
    } finally {
      this.saving = false;
    }
  }

  /** POST /Auth/logout y salir */
  async logout() {
    try {
      await firstValueFrom(this.authApi.logout());
    } catch (e) {
      console.error('Error en logout del API', e);
    }
    await this.auth.logout();
    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  private async showToast(message: string, color: 'success' | 'danger') {
    const t = await this.toast.create({ message, color, duration: 2500, position: 'top' });
    await t.present();
  }

  private joined(iso?: string): string {
    if (!iso) return '';
    const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (days < 1) return 'Se unió hoy';
    if (days < 7) return `Se unió hace ${days} ${days === 1 ? 'día' : 'días'}`;
    if (days < 30) { const w = Math.floor(days / 7); return `Se unió hace ${w} ${w === 1 ? 'semana' : 'semanas'}`; }
    if (days < 365) { const m = Math.floor(days / 30); return `Se unió hace ${m} ${m === 1 ? 'mes' : 'meses'}`; }
    const y = Math.floor(days / 365); return `Se unió hace ${y} ${y === 1 ? 'año' : 'años'}`;
  }
}
