import { Component, OnInit } from '@angular/core';
import {
  IonContent, IonIcon, IonSpinner, IonRefresher, IonRefresherContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowUp, arrowDown, swapHorizontal, chevronForward, receiptOutline } from 'ionicons/icons';
import { GetHomeDataUseCase } from '../../domain/get-home-data.usecase';
import { User } from '../../../shared/domain/models/user.model';
import { Account, Movement } from '../../../shared/domain/models/account.model';
import { movementDateLabel } from '../../../shared/utils/date-label';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonContent, IonIcon, IonSpinner, IonRefresher, IonRefresherContent],
  template: `
    <ion-content [fullscreen]="true">
      <ion-refresher slot="fixed" (ionRefresh)="refresh($event)">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>

      <section class="hero">
        <div class="greet">
          @if (user?.imageProfile) {
            <img class="avatar" [src]="user?.imageProfile" alt="Foto de perfil" />
          } @else {
            <div class="avatar initials">{{ initial }}</div>
          }
          <span>Hola {{ firstName }}!</span>
        </div>

        <div class="balance-card">
          <span class="label">Tu saldo</span>
          <div class="amount">
            {{ account?.currency ?? 'HNL' }} {{ balanceInt }}<small>.{{ balanceDec }}</small>
          </div>
          <div class="actions">
            <button type="button"><ion-icon name="arrow-up"></ion-icon><span>Recargá</span></button>
            <i></i>
            <button type="button"><ion-icon name="arrow-down"></ion-icon><span>Retirá</span></button>
            <i></i>
            <button type="button"><ion-icon name="swap-horizontal"></ion-icon><span>Transferí</span></button>
          </div>
        </div>
      </section>

      <section class="tx">
        <h3>Transacciones</h3>

        @if (loading) { <div class="center"><ion-spinner></ion-spinner></div> }
        @if (error) { <p class="error">{{ error }}</p> }

        @for (m of movements; track m.id) {
          <div class="row">
            <div class="icon" [class.credit]="isCredit(m)">
              <ion-icon [name]="isCredit(m) ? 'arrow-up' : 'receipt-outline'"></ion-icon>
            </div>
            <div class="info">
              <strong>{{ m.description }}</strong>
              <small>{{ dateLabel(m.createdAtUtc) }}</small>
            </div>
            <span class="value" [class.plus]="isCredit(m)" [class.minus]="!isCredit(m)">
              {{ isCredit(m) ? '+' : '-' }}L {{ money(m.amount) }}
            </span>
            <ion-icon class="chev" name="chevron-forward"></ion-icon>
          </div>
        } @empty {
          @if (!loading && !error) { <p class="empty">Aún no tienes transacciones</p> }
        }
      </section>
    </ion-content>
  `,
  styles: [`
    .hero { background: linear-gradient(180deg, #26067f 0%, #3a12b0 100%); color: #fff;
      padding: calc(env(safe-area-inset-top, 0px) + 20px) 20px 28px; }
    .greet { display: flex; align-items: center; gap: 12px; font-size: 18px; font-weight: 600; }
    .avatar { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; background: #f3e9d8; }
    .avatar.initials { display: flex; align-items: center; justify-content: center; color: #26067f; font-weight: 700; font-size: 20px; }
    .balance-card { margin-top: 18px; padding: 22px 16px 14px; border-radius: 22px; text-align: center;
      background: rgba(255, 255, 255, 0.12); }
    .label { font-size: 13px; opacity: 0.7; }
    .amount { font-size: 36px; font-weight: 800; margin: 6px 0 16px; }
    .amount small { font-size: 18px; font-weight: 600; opacity: 0.8; }
    .actions { display: flex; align-items: center; justify-content: space-around; }
    .actions i { width: 1px; height: 36px; background: rgba(255, 255, 255, 0.25); }
    .actions button { background: none; border: none; color: #fff; display: flex; flex-direction: column;
      align-items: center; gap: 6px; font-size: 13px; padding: 4px 12px; }
    .actions ion-icon { font-size: 20px; }
    .tx { padding: 18px 20px 24px; }
    .tx h3 { text-align: center; margin: 0 0 12px; font-size: 16px; }
    .center { text-align: center; padding: 16px; }
    .error { color: #c5192d; }
    .empty { text-align: center; color: #8b8b8b; }
    .row { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #eee; }
    .icon { width: 40px; height: 40px; border-radius: 10px; background: #e9eefc; color: #3a5bd6;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .icon.credit { background: #ece6ff; color: #5b2fd6; }
    .info { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .info strong { font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .info small { color: #8b8b8b; }
    .value { font-size: 14px; font-weight: 600; }
    .plus { color: #1b9e4b; }
    .minus { color: #d33a3a; }
    .chev { color: #9a9aa8; font-size: 14px; }
  `]
})
export class HomePage implements OnInit {
  user?: User;
  account?: Account;
  loading = false;
  error = '';

  constructor(private getHomeData: GetHomeDataUseCase) {
    addIcons({ arrowUp, arrowDown, swapHorizontal, chevronForward, receiptOutline });
  }

  ngOnInit() {
    this.load();
  }

  get movements(): Movement[] {
    return this.account?.movements ?? [];
  }

  get firstName(): string {
    const name = (this.user?.name ?? '').trim();
    return name.split(' ')[0] || name;
  }

  get initial(): string {
    return (this.firstName[0] ?? '?').toUpperCase();
  }

  get balanceInt(): string {
    return this.formatBalance().split('.')[0];
  }

  get balanceDec(): string {
    return this.formatBalance().split('.')[1] ?? '00';
  }

  private formatBalance(): string {
    return this.money(this.account?.balance ?? 0);
  }

  money(n: number): string {
    return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(n));
  }

  isCredit(m: Movement): boolean {
    return ['credit', 'deposit', 'income', 'in', 'topup', 'recharge', 'cashin'].includes((m.type ?? '').toLowerCase());
  }

  dateLabel(iso: string): string {
    return movementDateLabel(iso);
  }

  load(done?: () => void) {
    this.loading = !done;
    this.error = '';
    this.getHomeData.execute().subscribe({
      next: ({ user, account }) => {
        this.user = user;
        this.account = account;
        this.loading = false;
        done?.();
      },
      error: err => {
        this.error = 'No se pudo cargar tu información (' + (err?.status ?? 'error') + ')';
        this.loading = false;
        done?.();
      }
    });
  }

  refresh(ev: any) {
    this.load(() => ev.target.complete());
  }
}
