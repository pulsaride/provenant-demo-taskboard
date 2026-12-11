import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InvestigationControllerApi } from '../api/investigation-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';

@Component({
  selector: 'app-manage-fees',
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
      <button type="button" (click)="navigateToManageInvestigation()" [disabled]="submitting()">Back</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.totalForForeigner }}</span>
      <dialog id="dlg_dlg">
        <header>Adding New Fee</header>
        <div class="row ">
          <div class="col-11"></div>
          <div class="col-1">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="addNewFee()" [disabled]="submitting()">Save </button>
          </div>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="row mt-3">
          <div class="col-3"><label class="mt-2">Fee Name</label></div>
          <div class="col-1"><label class="mt-2">:</label></div>
          <div class="col-8 ">
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="name" type="text" formControlName="name" (keyup)="ajax_name_keyup()" class="w-100" />
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Fee Type</label></div>
          <div class="col-1"><label class="mt-2">:</label></div>
          <div class="col-8 ">
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="feeType" formControlName="feeType">
              <option [ngValue]="null">Select Fee Type</option>
              @for (item of feeTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: class -->
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Discounts Allowed</label></div>
          <div class="col-1"><label class="mt-2">:</label></div>
          <div class="col-8 ">
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      @if (form.get('discountAllowed')?.value) {<label for="discountAllowed">Discounts Allowed</label>} @else {<label for="discountAllowed">Discounts NOT Allowed</label>}
            <!-- TODO(widget-attributes): attributes bound to discountAllowed not reproduced: class -->
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          @for (item of departmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="staff" formControlName="staff">
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to staff not reproduced: class -->
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Fee</label></div>
          <div class="col-1"><label class="mt-2">:</label></div>
          <div class="col-8 ">
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fee" type="text" formControlName="fee" class="w-100" />
          </div>
        </div>
        <div class="row mt-2">
          <div class="col-3"><label class="mt-2">Foreigner Fee</label></div>
          <div class="col-1"><label class="mt-2">:</label></div>
          <div class="col-8 ">
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="ffee" type="text" formControlName="ffee" class="w-100" />
          </div>
        </div>
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="updateFee()" [disabled]="submitting()">Update</button>
      <!-- TODO(widget): p:dataTable bound to itemFeeManager.itemFees not emitted: endpoint_not_available -->
      <button type="button" (click)="fixIssueToReferralFees()" [disabled]="submitting()">Issue to Referral</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillFees()&#125; process=&#64;this update=gpFees lblTotal) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-success event=action onclick=PF(&#39;dlg&#39;).show(); process=acIx) bound to offset:3679: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=PF(&#39;dlg&#39;).hide(); process=gpDetail &#64;this update=gpFees lblTotal dlg lblTotalF) bound to itemFeeManager.addNewFee: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=gpDetail) bound to feeType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillDepartments()&#125; process=acIns update=gpSomDepartment) bound to itemFeeManager.itemFee.institution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillStaff()&#125; process=&#64;this update=somEmployee) bound to itemFeeManager.itemFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this tblFees update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblTotalF&#39;,view).clientId&#125;) bound to itemFeeManager.updateFee: ajax_process_target_unresolved:tblFees -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFeeName update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125;) bound to name: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event= listener=#&#123;itemFeeManager.updateFee(f)&#125; process=&#64;this) bound to discountAllowed: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFeeVal update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125;) bound to fee: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFfeeVal update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotalF&#39;,view).clientId&#125;) bound to ffee: ajax_listener_unresolved -->
    </form>
  `,
})
export class ManageFeesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; totalForForeigner: number } = { total: 0, totalForForeigner: 0 };
  protected readonly form = this.fb.nonNullable.group({
    item: [''],
    name: [''],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discountAllowed: [false],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fee: [0],
    ffee: [0],
  });


  protected itemFeeManager: { departments: Record<string, string>[] } = { departments: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly investigationControllerApi: InvestigationControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemFeeManagerApi.getDepartments().subscribe({
      next: (value) => { this.itemFeeManager.departments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('itemFeeManager.departments', error); },
    });
    this.enumControllerApi.getFeeTypes$1().subscribe({
      next: (value) => { this.feeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.feeTypes~1 items', error); },
    });
    this.itemFeeManagerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('itemFeeManager.departments items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('department', this.departmentsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToManageInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/admin/lims/manage_fees.xhtml)
    this.investigationControllerApi.navigateToManageInvestigation().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageInvestigation', error);
        this.submitting.set(false);
      },
    });
  }

  protected addNewFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: itemFeeManager.addNewFee
    // business logic not yet extracted for addNewFee — see eir::uir's module docs
    console.warn("addNewFee: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updateFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:tblFees: itemFeeManager.updateFee
    // business logic not yet extracted for updateFee — see eir::uir's module docs
    console.warn("updateFee: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fixIssueToReferralFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: itemFeeManager.fixIssueToReferralFees
    // business logic not yet extracted for fixIssueToReferralFees — see eir::uir's module docs
    console.warn("fixIssueToReferralFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_name_keyup(): void {
    if (this.form.controls['name'].invalid) {
      this.form.controls['name'].markAsTouched();
      return;
    }
  }

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteAllServicesAndInvestigations({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeAllServicesAndInvestigations', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
