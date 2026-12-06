import { Component, OnInit, inject, signal } from '@angular/core';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { locationOutline, timeOutline } from 'ionicons/icons';
import { Branch } from '../../../domain/entities/branch.entity';
import { GetBranchesUseCase } from '../../../domain/usecases/get-branches.usecase';

@Component({
  selector: 'app-branches-page',
  templateUrl: './branches-page.html',
  styleUrls: ['./branches-page.scss'],
  imports: [IonContent, IonIcon],
})
export class BranchesPage implements OnInit {
  private getBranches = inject(GetBranchesUseCase);
  branches = signal<Branch[]>([]);

  constructor() {
    addIcons({ locationOutline, timeOutline });
  }

  ngOnInit(): void {
    this.getBranches.execute().subscribe((b) => this.branches.set(b));
  }
}
