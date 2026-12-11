import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PersonInstitutionControllerApi } from '../api/person-institution-controller.api';
import { PersonInstitutionControllerWithOutInstitutionPersonsStaffsView } from '../api/models';

@Component({
  selector: 'app-person-institution',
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
      <!-- TODO(widget): au:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(widget): au:completeDoctorSpeciality bound to speciality not emitted: widget_not_proven -->
      <button type="button" (click)="createWithOutInstitutionPersonsStaffs()" [disabled]="submitting()">Fill Doctors</button>
      <!-- TODO(widget): p:dataTable bound to personInstitutionController.withOutInstitutionPersonsStaffs not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, selection, selectionMode) -->
      <button type="button" (click)="addStaffToInstitutionPersons()" [disabled]="submitting()">Add Doctors</button>
      <!-- TODO(widget): au:institution bound to institution not emitted: widget_not_proven -->
      <!-- TODO(widget): au:completeDoctorSpeciality bound to speciality not emitted: widget_not_proven -->
      <!-- TODO(widget): au:completeConsultant bound to staff not emitted: widget_not_proven -->
      <button type="button" (click)="fillStaffInstitutionPersons()" [disabled]="submitting()">Fill Person Institutions</button>
      <!-- TODO(widget): p:dataTable bound to personInstitutionController.institutionPersons not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
    </form>
  `,
})
export class PersonInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected personInstitutionController: { withOutInstitutionPersonsStaffs: PersonInstitutionControllerWithOutInstitutionPersonsStaffsView[] } = { withOutInstitutionPersonsStaffs: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly personInstitutionControllerApi: PersonInstitutionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.personInstitutionControllerApi.getWithOutInstitutionPersonsStaffs().subscribe({
      next: (value) => { this.personInstitutionController.withOutInstitutionPersonsStaffs = value;  },
      error: (error: unknown) => { console.error('personInstitutionController.withOutInstitutionPersonsStaffs', error); },
    });
  }

  protected createWithOutInstitutionPersonsStaffs(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.personInstitutionControllerApi.createWithOutInstitutionPersonsStaffs().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createWithOutInstitutionPersonsStaffs', error);
        this.submitting.set(false);
      },
    });
  }

  protected addStaffToInstitutionPersons(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.personInstitutionControllerApi.addStaffToInstitutionPersons().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('addStaffToInstitutionPersons', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillStaffInstitutionPersons(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.personInstitutionControllerApi.fillStaffInstitutionPersons().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillStaffInstitutionPersons', error);
        this.submitting.set(false);
      },
    });
  }
}
