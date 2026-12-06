import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { person, logOutOutline } from 'ionicons/icons';
import { GetProfileUseCase } from '../../../domain/usecases/get-profile.usecase';
import { SignOutUseCase } from '../../../domain/usecases/sign-out.usecase';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.html',
  styleUrls: ['./profile-page.scss'],
  imports: [IonContent, IonButton, IonIcon],
})
export class ProfilePage {
  private getProfile = inject(GetProfileUseCase);
  private signOutUseCase = inject(SignOutUseCase);
  private router = inject(Router);

  profile = this.getProfile.execute();

  constructor() {
    addIcons({ person, logOutOutline });
  }

  signOut(): void {
    this.signOutUseCase.execute();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
