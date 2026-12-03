import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent, ToastController } from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  imports: [IonContent, IonButton],
})
export class HomePage implements OnInit {
  uid = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastController,
  ) {}

  async ngOnInit() {
    this.uid = (await this.auth.getUid()) ?? '';
  }

  async logout() {
    await this.auth.logout();
    const t = await this.toast.create({
      message: 'Sesión cerrada.',
      duration: 2000,
      position: 'top',
    });
    await t.present();
    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
