import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { AdmissionNumberControllerApi } from '../api/admission-number-controller.api';
import { AdmissionNumberControllerSelectedView } from '../api/models';

@Component({
  selector: 'app-inward-admission-number-management',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveSelected()" data-legacy-body>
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
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:dataTable bound to admissionNumberController.items not emitted: endpoint_not_available -->
      <label>Institution</label>
      <label>: </label>
      <label>Admission Type</label>
      <label>: </label>
      <label>Year</label>
      <label>: </label>
      <label>: </label>
      <!-- TODO(widget): p:inputText bound to lastAdmissionNumber not emitted: widget_attributes_unsupported (child:f:validateLongRange) -->
      <label>Next BHT to be Issued</label>
      <label>: </label>
      <button type="submit" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton event=action process=&#64;this update=:admissionNumberForm:editPanelHolder) bound to offset:2241: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this lastBhtInput update=:admissionNumberForm:admissionNumberTable :admissionNumberForm:editPanelHolder :admissionNumberForm:growl) bound to admissionNumberController.saveSelected: ajax_process_target_unresolved:lastBhtInput -->
    </form>
  `,
})
export class InwardAdmissionNumberManagementComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected admissionNumberController: { selected: AdmissionNumberControllerSelectedView | null } = { selected: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly admissionNumberControllerApi: AdmissionNumberControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.admissionNumberControllerApi.getSelected().subscribe({
      next: (value) => { this.admissionNumberController.selected = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } },
      error: (error: unknown) => { console.error('admissionNumberController.selected', error); },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:lastBhtInput: admissionNumberController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
