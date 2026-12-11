import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CollectingCentreSelfSearchControllerApi } from '../api/collecting-centre-self-search-controller.api';
import { CollectingCentreBillingType, CollectingCentreSelfSearchControllerSearchKeywordView } from '../api/models';

@Component({
  selector: 'app-cc-self-search-bills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchBills()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, placeholder, timeControlType) -->
        <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass, maxdate, placeholder, timeControlType) -->
        <button type="submit" [disabled]="submitting()">Search Bills</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="billNo" type="text" formControlName="billNo" class="w-100" placeholder="Enter bill number" />
        <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientName" type="text" formControlName="patientName" class="w-100" placeholder="Enter patient name" />
        <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="patientPhone" type="text" formControlName="patientPhone" class="w-100" placeholder="Enter patient phone number" />
        <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="ccBillingType" formControlName="ccBillingType">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of ccBillingTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to ccBillingType not reproduced: class -->
      <!-- TODO(widget): p:dataTable bound to collectingCentreSelfSearchController.bills not emitted: table_attributes_unsupported (column:class) -->
      }
      <!-- TODO(p:commandButton class=ui-button-warning w-100 mt-3 event=action process=&#64;form update=tblBills msg) bound to collectingCentreSelfSearchController.searchBills: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class CcSelfSearchBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly ccBillingTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    patientName: [''],
    patientPhone: [''],
    ccBillingType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected collectingCentreSelfSearchController: { fromDate: string | null; toDate: string | null; searchKeyword: CollectingCentreSelfSearchControllerSearchKeywordView | null; ccBillingType: CollectingCentreBillingType | null; ccBillingTypes: Record<string, string>[] } = { fromDate: null, toDate: null, searchKeyword: null, ccBillingType: null, ccBillingTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly collectingCentreSelfSearchControllerApi: CollectingCentreSelfSearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToReprintBill(path): argument binding unproven, no call emitted (source: src/main/webapp/collecting_centre/cc_self_search_bills.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-collecting-centre-cc-self-search-bills-xhtml');
    this.collectingCentreSelfSearchControllerApi.getFromDate().subscribe({
      next: (value) => { this.collectingCentreSelfSearchController.fromDate = value; /* TODO(read): scalar_control_not_proven: collectingCentreSelfSearchController.fromDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreSelfSearchController.fromDate', error); },
    });
    this.collectingCentreSelfSearchControllerApi.getToDate().subscribe({
      next: (value) => { this.collectingCentreSelfSearchController.toDate = value; /* TODO(read): scalar_control_not_proven: collectingCentreSelfSearchController.toDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreSelfSearchController.toDate', error); },
    });
    this.collectingCentreSelfSearchControllerApi.getSearchKeyword().subscribe({
      next: (value) => { this.collectingCentreSelfSearchController.searchKeyword = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreSelfSearchController.searchKeyword', error); },
    });
    this.collectingCentreSelfSearchControllerApi.getCcBillingType().subscribe({
      next: (value) => { this.collectingCentreSelfSearchController.ccBillingType = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreSelfSearchController.ccBillingType', error); },
    });
    this.collectingCentreSelfSearchControllerApi.getCcBillingTypes().subscribe({
      next: (value) => { this.collectingCentreSelfSearchController.ccBillingTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreSelfSearchController.ccBillingTypes', error); },
    });
    this.collectingCentreSelfSearchControllerApi.getCcBillingTypes().subscribe({
      next: (value) => { this.ccBillingTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('collectingCentreSelfSearchController.ccBillingTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('ccBillingType', this.ccBillingTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected searchBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: collectingCentreSelfSearchController.searchBills
    // business logic not yet extracted for searchBills — see eir::uir's module docs
    console.warn("searchBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
