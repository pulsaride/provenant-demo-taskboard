import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BillSearchApi } from '../api/bill-search.api';

@Component({
  selector: 'app-opd-cancellation-bill-admin',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="saveViewingBillData()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="navigateToViewBillByAtomicBillType()" [disabled]="submitting()">View Original Batch Bill</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to backwardReferenceBill not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdminBillByAtomicBillType()" [disabled]="submitting()">Admin</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to referenceBill not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToViewBillByAtomicBillType()" [disabled]="submitting()">View Original Bill</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to billedBill not emitted: widget_not_proven -->
      <button type="button" (click)="navigateToAdminBillByAtomicBillType()" [disabled]="submitting()">Admin</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to billedBill not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to billSearch.viewingBillPayments not emitted: endpoint_not_available -->
      <dialog id="dlg_editBill">
        <header>Edit Bill</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <label>Reffering Doctor</label>
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
        <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape (scrollHeight) -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <!-- TODO(ui_text): text_expression_not_carried -->
        <button type="button" (click)="editBillDetails()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="hide_editBill()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_dlg">
        <header>Add New Doctor</header>
        <!-- TODO(ui_text): layout_incomplete_row -->
        <label>Name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" />
        <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
        <label>Phone</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="phone" type="text" formControlName="phone" />
        <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
        <label>Fax</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="fax" type="text" formControlName="fax" />
        <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
        <label>Mobile</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="mobile" type="text" formControlName="mobile" />
        <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
        <label>Address</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="address" type="text" formControlName="address" />
        <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
        <label>Code</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" />
        <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
        <label>Speciality</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="speciality" formControlName="speciality">
          <option [ngValue]="null">Please select a speciality</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <label>Registration</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="registration" type="text" formControlName="registration" />
        <!-- TODO(widget-attributes): attributes bound to registration not reproduced: autocomplete -->
        <label>Qualification</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="qualification" type="text" formControlName="qualification" />
        <!-- TODO(widget-attributes): attributes bound to qualification not reproduced: autocomplete -->
        <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
        <button type="button" class="buttons" (click)="saveSelected()" [disabled]="submitting()">Add New </button>
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:class -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=btnAddNewDoc update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to doctorController.prepareAdd: ajax_process_target_unresolved:btnAddNewDoc -->
    </form>
  `,
})
export class OpdCancellationBillAdminComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    phone: [''],
    fax: [''],
    mobile: [''],
    address: [''],
    code: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly billSearchApi: BillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-view-opd-cancellation-bill-admin-xhtml');
  }

  protected saveViewingBillData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: billSearch.saveViewingBillData
    // business logic not yet extracted for saveViewingBillData — see eir::uir's module docs
    console.warn("saveViewingBillData: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToViewBillByAtomicBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/view/opd_cancellation_bill_admin.xhtml)
    this.billSearchApi.navigateToViewBillByAtomicBillType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToViewBillByAtomicBillType', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdminBillByAtomicBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/view/opd_cancellation_bill_admin.xhtml)
    this.billSearchApi.navigateToAdminBillByAtomicBillType().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdminBillByAtomicBillType', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: doctorController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected editBillDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: billSearch.editBillDetails
    // business logic not yet extracted for editBillDetails — see eir::uir's module docs
    console.warn("editBillDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: doctorController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_editBill(): void {
    (document.getElementById('dlg_editBill') as HTMLDialogElement | null)?.show();
  }

  protected hide_editBill(): void {
    (document.getElementById('dlg_editBill') as HTMLDialogElement | null)?.close();
  }

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }
}
