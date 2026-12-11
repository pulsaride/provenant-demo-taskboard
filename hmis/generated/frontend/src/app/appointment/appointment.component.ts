import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AppointmentControllerApi } from '../api/appointment-controller.api';

@Component({
  selector: 'app-appointment',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="prepareNewBill()">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <button type="submit" [disabled]="submitting()">New Payment</button>
      <label>APPOINTMENT BILL : </label>
      <label>Bill No</label>
      <label>:</label>
      <label>Date</label>
      <label>:</label>
      <label>Payment</label>
      <label>:</label>
      <label>Total</label>
      <label>..................</label>
    </form>
  `,
})
export class AppointmentComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly appointmentControllerApi: AppointmentControllerApi,
  ) {}
  // TODO(nav): outcome "inward_appointment" unresolved: target_view_not_captured (source: src/main/webapp/resources/inward/bill/appointment.xhtml@591)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/resources/inward/bill/appointment.xhtml@738)

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentControllerApi.prepareNewBill().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('prepareNewBill', error);
        this.submitting.set(false);
      },
    });
  }
}
