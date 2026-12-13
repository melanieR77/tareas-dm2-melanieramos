import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { forkJoin } from 'rxjs';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle,
  IonCardSubtitle, IonCardContent, IonList, IonItem, IonLabel, IonNote, IonRefresher,
  IonRefresherContent, IonSpinner, IonText
} from '@ionic/angular/standalone';
import { UserService } from '../../services/user-service';
import { AccountService } from '../../services/account-service';
import { PushNotificationService } from '../../services/push-notification.service';
import { User } from '../../models/user.model';
import { Account } from '../../models/account.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CurrencyPipe, DatePipe, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader,
    IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonItem, IonLabel, IonNote,
    IonRefresher, IonRefresherContent, IonSpinner, IonText
  ],
  template: `
    <ion-header>
      <ion-toolbar color="primary"><ion-title>Home</ion-title></ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-refresher slot="fixed" (ionRefresh)="refresh($event)">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>

      @if (loading) { <div class="ion-text-center ion-padding"><ion-spinner></ion-spinner></div> }
      @if (error) { <ion-text color="danger"><p class="ion-padding">{{ error }}</p></ion-text> }

      @if (user) { <h2 class="ion-padding-horizontal">Hola, {{ user.name }} 👋</h2> }

      @if (account) {
        <ion-card>
          <ion-card-header>
            <ion-card-subtitle>Cuenta {{ account.accountNumber }} · {{ account.status }}</ion-card-subtitle>
            <ion-card-title>{{ account.balance | currency: account.currency }}</ion-card-title>
          </ion-card-header>
          <ion-card-content>Saldo disponible</ion-card-content>
        </ion-card>

        <ion-list>
          @for (m of account.movements; track m.id) {
            <ion-item>
              <ion-label>
                <h3>{{ m.description }}</h3>
                <p>{{ m.category }} · {{ m.createdAtUtc | date: 'short' }}</p>
              </ion-label>
              <ion-note slot="end" [color]="isCredit(m.type) ? 'success' : 'danger'">
                {{ m.amount | currency: m.currency }}
              </ion-note>
            </ion-item>
          } @empty {
            <ion-item><ion-label>Sin movimientos</ion-label></ion-item>
          }
        </ion-list>
      }
    </ion-content>
  `
})
export class HomePage implements OnInit {
  user?: User;
  account?: Account;
  loading = false;
  error = '';

  constructor(
    private userService: UserService,
    private accountService: AccountService,
    private push: PushNotificationService
  ) {}

  ngOnInit() {
    this.load();
    this.push.init(); // pide permisos y guarda el FCM token en el API
  }

  load(done?: () => void) {
    this.loading = !done;
    this.error = '';
    forkJoin({ user: this.userService.getMe(), account: this.accountService.getAccount() }).subscribe({
      next: ({ user, account }) => {
        this.user = user;
        this.account = account;
        this.loading = false;
        done?.();
      },
      error: err => {
        this.error = 'Error cargando datos: ' + (err?.status ?? '') + ' ' + (err?.message ?? '');
        this.loading = false;
        done?.();
      }
    });
  }

  refresh(ev: any) {
    this.load(() => ev.target.complete());
  }

  isCredit(type: string): boolean {
    return ['credit', 'deposit', 'income', 'in'].includes((type ?? '').toLowerCase());
  }
}
