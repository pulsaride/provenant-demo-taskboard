import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpdTabPreBillControllerApi } from '../api/opd-tab-pre-bill-controller.api';

@Component({
  selector: 'app-opd-prebill-for-tab',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): content_outside_define -->
      <!-- TODO(widget): p:badge bound to tokenNumber not emitted: widget_not_proven -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <button type="button" (click)="settleBill()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="navigateToOpdQueue()" [disabled]="submitting()">Back</button>
      <!-- TODO(widget): ui:repeat bound to opdTabPreBillController.opdItemDepartments not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:selectOneListbox bound to itemLight not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qty" type="text" formControlName="qty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to qty not reproduced: autocomplete -->
      <button type="button" (click)="addToBill()" [disabled]="submitting()">Add</button>
      <label>Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:selectOneListbox bound to selectedCurrentlyWorkingStaff not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to opdTabPreBillController.lstBillFees not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to opdTabPreBillController.lstBillEntries not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to opdTabPreBillController.lstBillComponents not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="comment" type="text" formControlName="comment" class="w-100" placeholder="Comments" />
      <button type="button" (click)="markAsForeigner()" [disabled]="submitting()">Mark Foreigner</button>
      <button type="button" (click)="markAsLocal()" [disabled]="submitting()">Mark Local</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referredByInstitution" type="text" formControlName="referredByInstitution" placeholder="Type at least 4 letters to search" />
      <!-- TODO(widget-attributes): attributes bound to referredByInstitution not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fax" type="text" formControlName="fax" />
      <!-- TODO(widget-attributes): attributes bound to fax not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="address" type="text" formControlName="address" />
      <!-- TODO(widget-attributes): attributes bound to address not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="speciality" formControlName="speciality">
        <option [ngValue]="null">Please select a speciality</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="registration" type="text" formControlName="registration" />
      <!-- TODO(widget-attributes): attributes bound to registration not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="qualification" type="text" formControlName="qualification" />
      <!-- TODO(widget-attributes): attributes bound to qualification not reproduced: autocomplete -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Add New</button>
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="navigateToCollectingCenter()" [disabled]="submitting()">&#160;(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="collectingCentre" type="text" formControlName="collectingCentre" placeholder="Type at least 4 letters to search" />
      <!-- TODO(widget-attributes): attributes bound to collectingCentre not reproduced: autocomplete_columns_not_carried, class, inputStyleClass -->
      <button type="button" (click)="navigateToCreditCompany()" [disabled]="submitting()">&#160;(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">&#160;(+)</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" placeholder="Type at least 4 letters to search" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="prepareNewBill()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(p:commandButton class=m-1 #&#123;dept eq opdTabPreBillController.selectedOpdItemDepartment ? &#39;ui-button-success&#39; : &#39;ui-button-primary&#39;&#125; event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acIx&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;departments&#39;,view).clientId&#125;) bound to opdTabPreBillController.departmentChanged: ajax_attribute_el:class -->
      <!-- TODO(p:commandButton class=w-100 mx-1 my-1 ui-button-success event=action onerror=Please Select Item process=acIx btnAddIx txtQty panelBillItems update=focusIx :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opdTabPreBillController.addToBill: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 mx-1 my-1 ui-button-success event=action onerror=Please Select Item process=acIx btnAddIx txtQty panelBillItems update=focusIx :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opdTabPreBillController.addToBill: ajax_script_not_carried:onerror -->
      <!-- TODO(p:ajax event= process=&#64;this) bound to opdTabPreBillController.selectedCurrentlyWorkingStaff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup listener=#&#123;opdTabPreBillController.feeChangeListener(bif)&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tblRequests&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to bif.feeGrossValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=drSp update=drs) bound to speciality: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class OpdPrebillForTabComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; total: number; discount: number; netTotal: number } = { nameWithTitle: '', total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    qty: [0],
    comment: [''],
    referredByInstitution: [''],
    name: [''],
    phone: [''],
    fax: [''],
    mobile: [''],
    address: [''],
    code: [''],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    registration: [''],
    qualification: [''],
    collectingCentre: [''],
    creditCompany: [''],
  });


  protected opdTabPreBillController: { total: number | null; discount: number | null; netTotal: number | null; comment: string | null } = { total: null, discount: null, netTotal: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opdTabPreBillControllerApi: OpdTabPreBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-token-opd-prebill-for-tab-xhtml');
    this.opdTabPreBillControllerApi.getTotal().subscribe({
      next: (value) => { this.opdTabPreBillController.total = value;  },
      error: (error: unknown) => { console.error('opdTabPreBillController.total', error); },
    });
    this.opdTabPreBillControllerApi.getDiscount().subscribe({
      next: (value) => { this.opdTabPreBillController.discount = value;  },
      error: (error: unknown) => { console.error('opdTabPreBillController.discount', error); },
    });
    this.opdTabPreBillControllerApi.getNetTotal().subscribe({
      next: (value) => { this.opdTabPreBillController.netTotal = value;  },
      error: (error: unknown) => { console.error('opdTabPreBillController.netTotal', error); },
    });
    this.opdTabPreBillControllerApi.getComment().subscribe({
      next: (value) => { this.opdTabPreBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('opdTabPreBillController.comment', error); },
    });
  }

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdTabPreBillController.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/opd/token/opd_prebill_for_tab.xhtml)
    this.submitting.set(false);
  }

  protected navigateToOpdQueue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdTokenController.navigateToOpdQueue
    // business logic not yet extracted for navigateToOpdQueue — see eir::uir's module docs
    console.warn("navigateToOpdQueue: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-queue; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/token/opd_prebill_for_tab.xhtml)
    this.submitting.set(false);
  }

  protected addToBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdTabPreBillController.addToBill
    // business logic not yet extracted for addToBill — see eir::uir's module docs
    console.warn("addToBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markAsForeigner(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdTabPreBillController.markAsForeigner
    // business logic not yet extracted for markAsForeigner — see eir::uir's module docs
    console.warn("markAsForeigner: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markAsLocal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdTabPreBillController.markAsLocal
    // business logic not yet extracted for markAsLocal — see eir::uir's module docs
    console.warn("markAsLocal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: collectingCentreController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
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

  protected navigateToCollectingCenter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCollectingCenter().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/collecting-centre');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCollectingCenter', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCreditCompany().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareNewBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdTabPreBillController.prepareNewBill
    // business logic not yet extracted for prepareNewBill — see eir::uir's module docs
    console.warn("prepareNewBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
