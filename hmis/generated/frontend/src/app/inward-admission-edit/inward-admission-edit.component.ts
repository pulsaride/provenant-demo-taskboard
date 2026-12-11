import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RoomFacilityChargeControllerApi } from '../api/room-facility-charge-controller.api';

@Component({
  selector: 'app-inward-admission-edit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="updateBHTNo()" data-legacy-body>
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
      <label>Select BHT with Errors</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <label>Admission Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">Select Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <label>BHT</label>
      <span>{{ displayValues.bhtNo }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNo" type="text" formControlName="bhtNo" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="roomFacilityCharge" type="text" autocomplete="off" [value]="label_roomFacilityCharge()" (input)="suggest_roomFacilityCharge($any($event.target).value)" (blur)="blur_roomFacilityCharge()" />
      <ul role="listbox" [hidden]="suggestions_roomFacilityCharge().length === 0">@for (suggestion of suggestions_roomFacilityCharge(); track suggestion['value']) {<li role="option" (mousedown)="pick_roomFacilityCharge(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <button type="submit" [disabled]="submitting()">Update BHT</button>
      <!-- TODO(f:ajax event=change process=&#64;this update=panelAdmissionDetails :#&#123;p:resolveFirstComponentWithId(&#39;panPrint&#39;,view).clientId&#125;) bound to current: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;panPrint&#39; -->
    </form>
  `,
})
export class InwardAdmissionEditComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { bhtNo: string } = { bhtNo: '' };
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    bhtNo: [''],
    roomFacilityCharge: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly roomFacilityChargeControllerApi: RoomFacilityChargeControllerApi,
  ) {}

  protected updateBHTNo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: admissionController.updateBHTNo
    // business logic not yet extracted for updateBHTNo — see eir::uir's module docs
    console.warn("updateBHTNo: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_roomFacilityCharge = signal<readonly Record<string, string>[]>([]);
  protected readonly label_roomFacilityCharge = signal<string>('');

  protected suggest_roomFacilityCharge(text: string): void {
    this.label_roomFacilityCharge.set(text);
    this.form.get('roomFacilityCharge')?.setValue('');
    if (text.length < 1) {
      this.suggestions_roomFacilityCharge.set([]);
      return;
    }
    this.roomFacilityChargeControllerApi.getCompleteRoom({ query: text }).subscribe({
      next: (list) => this.suggestions_roomFacilityCharge.set(list ?? []),
      error: (error: unknown) => console.error('completeRoom', error),
    });
  }

  protected pick_roomFacilityCharge(suggestion: Record<string, string>): void {
    this.label_roomFacilityCharge.set(suggestion['label']);
    this.form.get('roomFacilityCharge')?.setValue(suggestion['value']);
    this.suggestions_roomFacilityCharge.set([]);
  }

  protected blur_roomFacilityCharge(): void {
    this.suggestions_roomFacilityCharge.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('roomFacilityCharge')?.value === '') {
      this.label_roomFacilityCharge.set('');
    }
  }
}
