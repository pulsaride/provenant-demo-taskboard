import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';

@Component({
  selector: 'app-patient-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(p:ajax event= process=cmbTitle update=txtNewSex) bound to offset:623: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=cmbTitle update=txtNewSex) bound to offset:623: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=txtAgeStr calNewPtDob) bound to offset:1881: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=txtAgeStr calNewPtDob) bound to offset:2313: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this update=txtAgeStr calNewPtDob) bound to offset:2745: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=year month day txtAgeStr) bound to offset:3463: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PatientDetailComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected opdBillController: { title: Record<string, string>[]; sex: Record<string, string>[] } = { title: [], sex: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly opdBillControllerApi: OpdBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.opdBillControllerApi.getTitle().subscribe({
      next: (value) => { this.opdBillController.title = value;  },
      error: (error: unknown) => { console.error('opdBillController.title', error); },
    });
    this.opdBillControllerApi.getSex().subscribe({
      next: (value) => { this.opdBillController.sex = value;  },
      error: (error: unknown) => { console.error('opdBillController.sex', error); },
    });
  }
}
