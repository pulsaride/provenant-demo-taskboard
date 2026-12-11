import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AppointmentActivityControllerApi } from '../api/appointment-activity-controller.api';
import { AppointmentActivityControllerAddAppointmentActivityRequest, AppointmentActivityControllerDeleteAppointMentActivityRequest, AppointmentActivityControllerSaveCurrentRequest } from '../api/models';

@Component({
  selector: 'app-channel-scheduling-appointment-activity-management',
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
      <button type="button" (click)="addAppointmentActivity()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="deleteAppointMentActivity()" [disabled]="submitting()">Delete </button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 mx-2" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100 mx-2" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="discription" formControlName="discription" class="w-100 mx-2"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="imageLink" type="text" formControlName="imageLink" class="w-100 mx-2" />
      <button type="button" (click)="saveCurrent()" [disabled]="submitting()">Save </button>
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to appointmentActivityController.current: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelSchedulingAppointmentActivityManagementComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    discription: [''],
    imageLink: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly appointmentActivityControllerApi: AppointmentActivityControllerApi,
  ) {}

  protected addAppointmentActivity(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDiscription: this.form.getRawValue().discription, currentImageLink: this.form.getRawValue().imageLink, currentName: this.form.getRawValue().name } as unknown as AppointmentActivityControllerAddAppointmentActivityRequest;
    this.appointmentActivityControllerApi.addAppointmentActivity(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('addAppointmentActivity', error);
        this.submitting.set(false);
      },
    });
  }

  protected deleteAppointMentActivity(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDiscription: this.form.getRawValue().discription, currentImageLink: this.form.getRawValue().imageLink, currentName: this.form.getRawValue().name } as unknown as AppointmentActivityControllerDeleteAppointMentActivityRequest;
    this.appointmentActivityControllerApi.deleteAppointMentActivity(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('deleteAppointMentActivity', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveCurrent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDiscription: this.form.getRawValue().discription, currentImageLink: this.form.getRawValue().imageLink, currentName: this.form.getRawValue().name } as unknown as AppointmentActivityControllerSaveCurrentRequest;
    this.appointmentActivityControllerApi.saveCurrent(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveCurrent', error);
        this.submitting.set(false);
      },
    });
  }
}
