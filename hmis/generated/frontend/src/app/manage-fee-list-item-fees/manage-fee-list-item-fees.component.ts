import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { CategoryControllerApi } from '../api/category-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';

@Component({
  selector: 'app-manage-fee-list-item-fees',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addNewFeeForFeeListType()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="feeListType" formControlName="feeListType">
        <option [ngValue]="null">Select</option>
        @for (item of feeListTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to feeListType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(widget): p:inputText bound to total not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to totalItemFee not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to totalForForeigner not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:inputText bound to totalItemFeeForForeigners not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <dialog id="dlg_dlg">
        <button type="submit" [disabled]="submitting()">Save</button>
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
        <!-- TODO(widget-attributes): attributes bound to fee not reproduced: onfocus -->
        <label>Foreigner Fee</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ffee" type="text" formControlName="ffee" class="w-100" />
        <!-- TODO(widget-attributes): attributes bound to ffee not reproduced: onfocus -->
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to itemFeeManager.itemFees not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.updateItemAndFeeListees&#125; process=&#64;this update=gpFees gpTotals gpTotalsF) bound to feeListType: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.updateItemAndFeeListees&#125; process=&#64;this update=gpFees gpTotals gpTotalsF) bound to itemFeeManager.item: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-100 mt-2 ui-button-success event=action onclick=PF(&#39;dlg&#39;).show(); process=btnAddNewFee acIx) bound to offset:6805: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg&#39;).hide(); process=gpDetail &#64;this update=gpFees dlg msg tblFees gpTotals gpTotalsF) bound to itemFeeManager.addNewFeeForFeeListType: ajax_process_search_expression:gpDetail &#64;this -->
      <!-- TODO(p:ajax event= process=&#64;this update=gpDetail) bound to feeType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillDepartments()&#125; process=acIns update=gpSomDepartment) bound to itemFeeManager.itemFee.institution: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;itemFeeManager.fillStaff()&#125; process=&#64;this update=somEmployee) bound to itemFeeManager.itemFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFeeName update=:#&#123;p:resolveFirstComponentWithId(&#39;gpTotals&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpTotalsF&#39;,view).clientId&#125;) bound to name: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event= listener=#&#123;itemFeeManager.updateFee(f)&#125; process=&#64;this) bound to f.discountAllowed: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFeeVal update=:#&#123;p:resolveFirstComponentWithId(&#39;gpTotals&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpTotalsF&#39;,view).clientId&#125;) bound to fee: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=blur listener=#&#123;itemFeeManager.updateFee(f)&#125; process=txtFfeeVal update=:#&#123;p:resolveFirstComponentWithId(&#39;gpTotalsF&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;gpTotalsF&#39;,view).clientId&#125;) bound to ffee: ajax_listener_unresolved -->
    </form>
  `,
})
export class ManageFeeListItemFeesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeListTypesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly feeTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    feeListType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    feeType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discountAllowed: [false],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    fee: [0],
    ffee: [0],
  });


  protected categoryController: { feeListTypes: Record<string, string>[] } = { feeListTypes: [] };

  protected itemFeeManager: { totalItemFee: number | null; totalItemFeeForForeigners: number | null; departments: Record<string, string>[] } = { totalItemFee: null, totalItemFeeForForeigners: null, departments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.categoryController.feeListTypes = value;  },
      error: (error: unknown) => { console.error('categoryController.feeListTypes', error); },
    });
    this.itemFeeManagerApi.getTotalItemFee().subscribe({
      next: (value) => { this.itemFeeManager.totalItemFee = value;  },
      error: (error: unknown) => { console.error('itemFeeManager.totalItemFee', error); },
    });
    this.itemFeeManagerApi.getTotalItemFeeForForeigners().subscribe({
      next: (value) => { this.itemFeeManager.totalItemFeeForForeigners = value;  },
      error: (error: unknown) => { console.error('itemFeeManager.totalItemFeeForForeigners', error); },
    });
    this.itemFeeManagerApi.getDepartments().subscribe({
      next: (value) => { this.itemFeeManager.departments = value;  },
      error: (error: unknown) => { console.error('itemFeeManager.departments', error); },
    });
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.feeListTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('categoryController.feeListTypes items', error); },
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

  protected addNewFeeForFeeListType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:gpDetail @this: itemFeeManager.addNewFeeForFeeListType
    // business logic not yet extracted for addNewFeeForFeeListType — see eir::uir's module docs
    console.warn("addNewFeeForFeeListType: business logic not yet extracted — see eir::uir's module docs");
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
