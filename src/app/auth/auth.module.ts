import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoginPage } from './presentation/login-page/login.page';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: LoginPage }]), LoginPage]
})
export class AuthModule {}
