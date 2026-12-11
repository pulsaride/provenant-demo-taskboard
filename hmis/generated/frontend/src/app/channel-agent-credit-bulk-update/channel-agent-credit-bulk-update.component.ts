import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DataAdministrationControllerApi } from '../api/data-administration-controller.api';

@Component({
  selector: 'app-channel-agent-credit-bulk-update',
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
      <button type="button" (click)="fillAgencies()" [disabled]="submitting()">Fill Agents</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bool1" type="checkbox" formControlName="bool1" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="val1" type="text" formControlName="val1" [attr.disabled]="((dataAdministrationController.bool1 !== true)) ? '' : null" />
      <!-- TODO(widget-attributes): attributes bound to val1 not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bool2" type="checkbox" formControlName="bool2" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="val2" type="text" formControlName="val2" [attr.disabled]="((dataAdministrationController.bool2 !== true)) ? '' : null" />
      <!-- TODO(widget-attributes): attributes bound to val2 not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bool3" type="checkbox" formControlName="bool3" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="val3" type="text" formControlName="val3" [attr.disabled]="((dataAdministrationController.bool3 !== true)) ? '' : null" />
      <!-- TODO(widget-attributes): attributes bound to val3 not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bool4" type="checkbox" formControlName="bool4" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="val4" type="text" formControlName="val4" [attr.disabled]="((dataAdministrationController.bool4 !== true)) ? '' : null" />
      <!-- TODO(widget-attributes): attributes bound to val4 not reproduced: autocomplete -->
      <button type="button" (click)="changeCreditLimts()" [disabled]="submitting()">Update</button>
      <!-- TODO(widget): p:dataTable bound to dataAdministrationController.institutions not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, selection, selectionMode) -->
      <!-- TODO(f:ajax event=change process=&#64;this update=txt) bound to bool1: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change process=&#64;this update=txt1) bound to bool2: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change process=&#64;this update=txt2) bound to bool3: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=change process=&#64;this update=txt3) bound to bool4: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelAgentCreditBulkUpdateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    bool1: [false],
    val1: [0],
    bool2: [false],
    val2: [0],
    bool3: [false],
    val3: [0],
    bool4: [false],
    val4: [0],
  });


  protected dataAdministrationController: { bool1: boolean | null; val1: number | null; bool2: boolean | null; val2: number | null; bool3: boolean | null; val3: number | null; bool4: boolean | null; val4: number | null } = { bool1: null, val1: null, bool2: null, val2: null, bool3: null, val3: null, bool4: null, val4: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly dataAdministrationControllerApi: DataAdministrationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataAdministrationControllerApi.getBool1().subscribe({
      next: (value) => { this.dataAdministrationController.bool1 = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.bool1 */ },
      error: (error: unknown) => { console.error('dataAdministrationController.bool1', error); },
    });
    this.dataAdministrationControllerApi.getVal1().subscribe({
      next: (value) => { this.dataAdministrationController.val1 = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.val1 */ },
      error: (error: unknown) => { console.error('dataAdministrationController.val1', error); },
    });
    this.dataAdministrationControllerApi.getBool2().subscribe({
      next: (value) => { this.dataAdministrationController.bool2 = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.bool2 */ },
      error: (error: unknown) => { console.error('dataAdministrationController.bool2', error); },
    });
    this.dataAdministrationControllerApi.getVal2().subscribe({
      next: (value) => { this.dataAdministrationController.val2 = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.val2 */ },
      error: (error: unknown) => { console.error('dataAdministrationController.val2', error); },
    });
    this.dataAdministrationControllerApi.getBool3().subscribe({
      next: (value) => { this.dataAdministrationController.bool3 = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.bool3 */ },
      error: (error: unknown) => { console.error('dataAdministrationController.bool3', error); },
    });
    this.dataAdministrationControllerApi.getVal3().subscribe({
      next: (value) => { this.dataAdministrationController.val3 = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.val3 */ },
      error: (error: unknown) => { console.error('dataAdministrationController.val3', error); },
    });
    this.dataAdministrationControllerApi.getBool4().subscribe({
      next: (value) => { this.dataAdministrationController.bool4 = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.bool4 */ },
      error: (error: unknown) => { console.error('dataAdministrationController.bool4', error); },
    });
    this.dataAdministrationControllerApi.getVal4().subscribe({
      next: (value) => { this.dataAdministrationController.val4 = value; /* TODO(read): scalar_control_not_proven: dataAdministrationController.val4 */ },
      error: (error: unknown) => { console.error('dataAdministrationController.val4', error); },
    });
  }

  protected fillAgencies(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.fillAgencies
    // business logic not yet extracted for fillAgencies — see eir::uir's module docs
    console.warn("fillAgencies: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected changeCreditLimts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: dataAdministrationController.changeCreditLimts
    // business logic not yet extracted for changeCreditLimts — see eir::uir's module docs
    console.warn("changeCreditLimts: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
