import { Component, OnInit } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { locationSharp } from 'ionicons/icons';
import { Branch } from '../../domain/branch.model';
import { GetBranchesUseCase } from '../../domain/get-branches.usecase';

@Component({
  selector: 'app-branches',
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonIcon],
  template: `
    <ion-header>
      <ion-toolbar><ion-title>Sucursales</ion-title></ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-list>
        @for (b of branches; track b.id) {
          <ion-item>
            <ion-icon slot="start" name="location-sharp" color="medium"></ion-icon>
            <ion-label>
              <h2>{{ b.name }}</h2>
              <p>{{ b.address }}, {{ b.city }}</p>
              <p>{{ b.schedule }}</p>
            </ion-label>
          </ion-item>
        }
      </ion-list>
    </ion-content>
  `
})
export class BranchesPage implements OnInit {
  branches: Branch[] = [];

  constructor(private getBranches: GetBranchesUseCase) {
    addIcons({ locationSharp });
  }

  ngOnInit() {
    this.getBranches.execute().subscribe(list => (this.branches = list));
  }
}
