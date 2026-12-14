import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BranchesPage } from './presentation/branches-page/branches.page';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: BranchesPage }]), BranchesPage]
})
export class BranchesModule {}
