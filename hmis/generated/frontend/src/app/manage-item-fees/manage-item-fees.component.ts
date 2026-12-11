import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';

@Component({
  selector: 'app-manage-item-fees',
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults) -->
      <span>{{ displayValues.code }}</span>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.totalForForeigner }}</span>
      <button type="button" (click)="clearItemFees()" [disabled]="submitting()">Clear </button>
      <button type="button" (click)="navigateToItemFees()" [disabled]="submitting()">Back </button>
      <dialog id="dlg_dlg">
        <button type="button" (click)="addNewFee()" [disabled]="submitting()">Save</button>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <label>Fee Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" (keyup)="ajax_name_keyup()" class="w-100" />
        <label>Fee Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="feeType" formControlName="feeType">
          <option [ngValue]="null">Select Fee Type</option>
          @for (item of feeTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to feeType not reproduced: class, filter, filterMatchMode -->
        <label>Discounts Allowed</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      @if (form.get('discountAllowed')?.value) {<label for="discountAllowed">Discounts Allowed</label>} @else {<label for="discountAllowed">Discounts NOT Allowed</label>}
        <!-- TODO(widget-attributes): attributes bound to discountAllowed not reproduced: class -->
        <label>Service Charge Allowed</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="marginAllowed" type="checkbox" formControlName="marginAllowed" />
      @if (form.get('marginAllowed')?.value) {<label for="marginAllowed">Service Charge Allowed</label>} @else {<label for="marginAllowed">Service Charge NOT Allowed</label>}
        <!-- TODO(widget-attributes): attributes bound to marginAllowed not reproduced: class -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="department" formControlName="department">
          <option [ngValue]="null">Select</option>
          @for (item of departmentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="staff" formControlName="staff">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to staff not reproduced: class -->
        <label>Fee</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fee" type="text" formControlName="fee" class="w-100" />
        <label>Foreigner Fee</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ffee" type="text" formControlName="ffee" class="w-100" />
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" (click)="updateFee()" [disabled]="submitting()">Update</button>
      <!-- TODO(widget): p:dataTable bound to itemFeeManager.itemFees not emitted: endpoint_not_available -->
      <button type="button" (click)="fixIssueToReferralFees()" [disabled]="submitting()">Issue to Referral</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillFees()&#125; process=&#64;this update=gpFees lblTotal lblCode) bound to itemFeeManager.item: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 mt-2 ui-button-success event=action onclick=PF(&#39;dlg&#39;).show(); process=acIx) bound to offset:4417: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg&#39;).hide(); process=gpDetail &#64;this update=gpFees lblTotal dlg lblTotalF msg) bound to itemFeeManager.addNewFee: ajax_process_search_expression:gpDetail &#64;this -->
      <!-- TODO(p:ajax event= process=&#64;this update=gpDetail) bound to feeType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillDepartments()&#125; process=acIns update=gpSomDepartment) bound to itemFeeManager.itemFee.institution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillStaff()&#125; process=&#64;this update=somEmployee) bound to itemFeeManager.itemFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this tblFees update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblTotalF&#39;,view).clientId&#125;) bound to itemFeeManager.updateFee: ajax_process_target_unresolved:tblFees -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFeeName update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125;) bound to name: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event= listener=#&#123;itemFeeManager.updateFee(f)&#125; process=&#64;this) bound to discountAllowed: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event= listener=#&#123;itemFeeManager.updateFee(f)&#125; process=&#64;this) bound to marginAllowed: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFeeVal update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotal&#39;,view).clientId&#125;) bound to fee: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFfeeVal update=:#&#123;p:resolveFirstComponentWithId(&#39;lblTotalF&#39;,view).clientId&#125;) bound to ffee: ajax_listener_unresolved -->
    </form>
  `,
})
export class ManageItemFeesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { code: string; total: number; totalForForeigner: number } = { code: '', total: 0, totalForForeigner: 0 };
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discountAllowed: [false],
    marginAllowed: [null as boolean | null],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fee: [0],
    ffee: [0],
  });


  protected itemFeeManager: { departments: Record<string, string>[] } = { departments: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemFeeManagerApi.getDepartments().subscribe({
      next: (value) => { this.itemFeeManager.departments = value;  },
      error: (error: unknown) => { console.error('itemFeeManager.departments', error); },
    });
    this.enumControllerApi.getFeeTypes$1().subscribe({
      next: (value) => { this.feeTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.feeTypes~1 items', error); },
    });
    this.itemFeeManagerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('itemFeeManager.departments items', error); },
    });
  }

  protected clearItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: itemFeeManager.clearItemFees
    // business logic not yet extracted for clearItemFees — see eir::uir's module docs
    console.warn("clearItemFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.navigateToItemFees().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/manage-item-fees');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToItemFees', error);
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
}
