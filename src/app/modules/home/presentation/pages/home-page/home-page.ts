import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { IonContent } from '@ionic/angular/standalone';
import { Account } from '../../../domain/entities/account.entity';
import { Transaction } from '../../../domain/entities/transaction.entity';
import { GetAccountUseCase } from '../../../domain/usecases/get-account.usecase';
import { GetTransactionsUseCase } from '../../../domain/usecases/get-transactions.usecase';

const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.html',
  styleUrls: ['./home-page.scss'],
  imports: [IonContent],
})
export class HomePage implements OnInit {
  private getAccount = inject(GetAccountUseCase);
  private getTransactions = inject(GetTransactionsUseCase);

  account = signal<Account | null>(null);
  transactions = signal<Transaction[]>([]);

  balanceInteger = computed(() =>
    Math.floor(this.account()?.balance ?? 0).toLocaleString('en-US'),
  );
  balanceDecimals = computed(() =>
    String(Math.round((this.account()?.balance ?? 0) * 100) % 100).padStart(2, '0'),
  );

  ngOnInit(): void {
    this.getAccount.execute().subscribe((a) => this.account.set(a));
    this.getTransactions.execute().subscribe((t) => this.transactions.set(t));
  }

  formatAmount(amount: number): string {
    const sign = amount < 0 ? '-' : '+';
    const value = Math.abs(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${sign}L ${value}`;
  }

  formatDate(date: Date): string {
    const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    const now = new Date();
    const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const diffDays = Math.round((startOfDay(now) - startOfDay(date)) / 86_400_000);

    if (diffDays === 0) return `Hoy ${time}`;
    if (diffDays === 1) return `Ayer ${time}`;
    return `${MONTHS[date.getMonth()]} ${date.getDate()} ${time}`;
  }
}
