import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProfilePage } from './presentation/profile-page/profile.page';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: ProfilePage }]), ProfilePage]
})
export class ProfileModule {}
