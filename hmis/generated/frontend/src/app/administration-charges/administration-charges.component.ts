import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-administration-charges',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.patientRooms not emitted: endpoint_not_available -->
    </form>
  `,
})
export class AdministrationChargesComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
