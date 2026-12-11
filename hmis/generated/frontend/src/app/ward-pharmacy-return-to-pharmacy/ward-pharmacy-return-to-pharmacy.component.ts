import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { WardPharmacyReturnToPharmacyControllerApi } from '../api/ward-pharmacy-return-to-pharmacy-controller.api';
import { WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView } from '../api/models';

@Component({
  selector: 'app-ward-pharmacy-return-to-pharmacy',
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
      <!-- TODO(widget): p:dataTable bound to wardPharmacyReturnToPharmacyController.receiveBills not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:header -->
      <!-- TODO(widget): p:autoComplete bound to porter not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="toDepartment" formControlName="toDepartment">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of pharmaciesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): p:dataTable bound to wardPharmacyReturnToPharmacyController.returnLines not emitted: table_attributes_unsupported (ajax, editable) -->
      <!-- TODO(widget): p:command bound to settle not emitted: command_script_not_carried:onclick -->
      <dialog id="dlg_confirmCancelReturnDialog">
        <header>Confirmation</header>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Please provide a comment for the cancellation" />
        <!-- TODO(widget-attributes): attributes bound to comment not reproduced: widgetVar -->
        <button type="button" (click)="cancelReturnBill()" [disabled]="submitting()">Yes</button>
        <button type="button" (click)="hide_confirmCancelReturnDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:minHeight -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to wardPharmacyReturnToPharmacyController.returnBill.billItems not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToNewReturn()" [disabled]="submitting()">New Return</button>
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action oncomplete=PF(&#39;dlgPreviewReceiveBill&#39;).show(); process=&#64;this update=:formWardReturnToPharmacy:dlgPreviewReceiveBill) bound to offset:3455: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action oncomplete=PF(&#39;dlgPreviewReceiveBill&#39;).show(); process=&#64;this update=:formWardReturnToPharmacy:dlgPreviewReceiveBill) bound to offset:3455: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action process=&#64;this update=:formWardReturnToPharmacy:panelReturnItems :formWardReturnToPharmacy:selReturnToDepartment :formWardReturnToPharmacy:btnConfirmReturn) bound to offset:4087: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;wardPharmacyReturnToPharmacyController.onEditing&#125; update=tblReturnItems) bound to wardPharmacyReturnToPharmacyController.returnLines: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;wardPharmacyReturnToPharmacyController.onEditing&#125; update=tblReturnItems) bound to wardPharmacyReturnToPharmacyController.returnLines: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action onclick=if (!confirm(&#39;Return the entered quantities to the pharmacy via the selected porter? This cannot be undone.&#39;)) &#123;                                     return false;                                 &#125; update=:formWardReturnToPharmacy) bound to wardPharmacyReturnToPharmacyController.settle: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-1 event=action onclick=PF(&#39;confirmCancelReturnDialog&#39;).show();) bound to offset:15204: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-2 ui-button-warning event=action oncomplete=PF(&#39;confirmCancelReturnDialog&#39;).hide(); update=:formWardReturnToPharmacy) bound to wardPharmacyReturnToPharmacyController.cancelReturnBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;confirmCancelReturnDialog&#39;).hide();) bound to offset:17198: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WardPharmacyReturnToPharmacyComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly pharmaciesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comment: [''],
  });


  protected wardPharmacyReturnToPharmacyController: { pharmacies: Record<string, string>[]; selectedReceiveBill: WardPharmacyReturnToPharmacyControllerSelectedReceiveBillView | null; comment: string | null } = { pharmacies: [], selectedReceiveBill: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly wardPharmacyReturnToPharmacyControllerApi: WardPharmacyReturnToPharmacyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-ward-ward-pharmacy-return-to-pharmacy-xhtml');
    this.wardPharmacyReturnToPharmacyControllerApi.getPharmacies().subscribe({
      next: (value) => { this.wardPharmacyReturnToPharmacyController.pharmacies = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('wardPharmacyReturnToPharmacyController.pharmacies', error); },
    });
    this.wardPharmacyReturnToPharmacyControllerApi.getSelectedReceiveBill().subscribe({
      next: (value) => { this.wardPharmacyReturnToPharmacyController.selectedReceiveBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('wardPharmacyReturnToPharmacyController.selectedReceiveBill', error); },
    });
    this.wardPharmacyReturnToPharmacyControllerApi.getComment().subscribe({
      next: (value) => { this.wardPharmacyReturnToPharmacyController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('wardPharmacyReturnToPharmacyController.comment', error); },
    });
    this.wardPharmacyReturnToPharmacyControllerApi.getPharmacies().subscribe({
      next: (value) => { this.pharmaciesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('wardPharmacyReturnToPharmacyController.pharmacies items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('toDepartment', this.pharmaciesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected cancelReturnBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: wardPharmacyReturnToPharmacyController.cancelReturnBill
    // business logic not yet extracted for cancelReturnBill — see eir::uir's module docs
    console.warn("cancelReturnBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToNewReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: wardPharmacyReturnToPharmacyController.navigateToNewReturn
    // business logic not yet extracted for navigateToNewReturn — see eir::uir's module docs
    console.warn("navigateToNewReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/ward/ward_pharmacy_return_to_pharmacy.xhtml)
    this.submitting.set(false);
  }

  protected show_confirmCancelReturnDialog(): void {
    (document.getElementById('dlg_confirmCancelReturnDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_confirmCancelReturnDialog(): void {
    (document.getElementById('dlg_confirmCancelReturnDialog') as HTMLDialogElement | null)?.close();
  }
}
