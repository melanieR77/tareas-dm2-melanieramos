import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HomePage } from './presentation/home-page/home.page';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: HomePage }]), HomePage]
})
export class HomeModule {}
