import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StaffControllerApi } from '../api/staff-controller.api';

@Component({
  selector: 'app-admin-staff-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="createStaffList()" [disabled]="submitting()">Fill All</button>
      <button type="button" (click)="createStaffOnly()" [disabled]="submitting()">Fill Staff Only</button>
      <button type="button" (click)="createDoctorsOnly()" [disabled]="submitting()">Fill Doctors,Consultant</button>
      <button type="button" (click)="createStaffListWithOutSpecility()" [disabled]="submitting()">Fill staff without speciality</button>
      <!-- TODO(widget): p:dataTable bound to staffController.staffWithCode not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class AdminStaffListComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly staffControllerApi: StaffControllerApi,
  ) {}

  protected createStaffList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.createStaffList().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStaffList', error);
        this.submitting.set(false);
      },
    });
  }

  protected createStaffOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.createStaffOnly().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStaffOnly', error);
        this.submitting.set(false);
      },
    });
  }

  protected createDoctorsOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.createDoctorsOnly().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createDoctorsOnly', error);
        this.submitting.set(false);
      },
    });
  }

  protected createStaffListWithOutSpecility(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.staffControllerApi.createStaffListWithOutSpecility().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createStaffListWithOutSpecility', error);
        this.submitting.set(false);
      },
    });
  }
}
