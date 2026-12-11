import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';

@Component({
  selector: 'app-manage-item-fees-multiple',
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <dialog id="dlg_dlg">
        <header>Adding New Fee</header>
        <button type="button" (click)="createItemFessForSelectedItems()" [disabled]="submitting()">Add Fee to all Selected Items</button>
        <div class="ui-panel">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <label>Fee Name</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="name" type="text" formControlName="name" (keyup)="ajax_name_keyup()" />
            <label>Fee Type</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="feeType" formControlName="feeType">
              <option [ngValue]="null">Select Fee Type</option>
              @for (item of feeTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <label>Discounts Allowed</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="discountAllowed" type="checkbox" formControlName="discountAllowed" />
      @if (form.get('discountAllowed')?.value) {<label for="discountAllowed">Discounts Allowed</label>} @else {<label for="discountAllowed">Discounts NOT Allowed</label>}
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:force_selection_absent -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="department" formControlName="department">
              @for (item of departmentsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="staff" formControlName="staff">
              <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
            </select>
            <label>Fee</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fee" type="text" formControlName="fee" />
            <label>Foreigner Fee</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="ffee" type="text" formControlName="ffee" />
          </div>
        </div>
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <button type="button" (click)="clearItemFees()" [disabled]="submitting()">Clear Selected Items </button>
      <button type="button" (click)="createItemFessForItemsWithoutFee()" [disabled]="submitting()">Add Fees For Selected Items </button>
      <button type="button" (click)="updateSelectedItemFees()" [disabled]="submitting()">Fix Items Totals </button>
      <button type="button" (click)="updateSelectedFeesForDiscountAllow()" [disabled]="submitting()">Fix Discount Allowed Property </button>
      <button type="button" (click)="refreshInvestigationsAndServices()" [disabled]="submitting()">Process Items </button>
      <!-- TODO(widget): p:dataTable bound to itemController.investigationsAndServices not emitted: table_attributes_unsupported (column:headerText, column:selectRow, column:sortBy, selection, selectionMode) -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg&#39;).hide(); process=tblItems &#64;this update=gpDetail) bound to itemFeeManager.createItemFessForSelectedItems: ajax_process_target_unresolved:tblItems -->
      <!-- TODO(p:ajax event= process=&#64;this update=gpDetail) bound to feeType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillDepartments()&#125; process=acIns update=gpSomDepartment) bound to itemFeeManager.itemFee.institution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillStaff()&#125; process=&#64;this update=somEmployee) bound to itemFeeManager.itemFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action onclick=PF(&#39;dlg&#39;).show(); process=btnToAddNewFees tblItems) bound to offset:7272: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ManageItemFeesMultipleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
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
    protected readonly facesMessages: FacesMessages,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
  ) {}
  // TODO(nav): outcome "${itemFeeManager.toManageItemFees()}" unresolved: faces_mapping_not_suffix_only (source: src/main/webapp/admin/pricing/manage_item_fees_multiple.xhtml@13677)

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

  protected createItemFessForSelectedItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:tblItems: itemFeeManager.createItemFessForSelectedItems
    // business logic not yet extracted for createItemFessForSelectedItems — see eir::uir's module docs
    console.warn("createItemFessForSelectedItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected createItemFessForItemsWithoutFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.createItemFessForItemsWithoutFee().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('createItemFessForItemsWithoutFee', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateSelectedItemFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.updateSelectedItemFees().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('updateSelectedItemFees', error);
        this.submitting.set(false);
      },
    });
  }

  protected updateSelectedFeesForDiscountAllow(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.updateSelectedFeesForDiscountAllow().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('updateSelectedFeesForDiscountAllow', error);
        this.submitting.set(false);
      },
    });
  }

  protected refreshInvestigationsAndServices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.refreshInvestigationsAndServices().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('refreshInvestigationsAndServices', error);
        this.submitting.set(false);
      },
    });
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
