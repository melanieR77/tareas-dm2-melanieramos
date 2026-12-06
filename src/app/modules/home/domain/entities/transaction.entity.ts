export type TransactionKind = 'walmart' | 'netflix' | 'deposit';

export interface Transaction {
  id: number;
  title: string;
  kind: TransactionKind;
  /** Negativo = egreso, positivo = ingreso */
  amount: number;
  date: Date;
}
