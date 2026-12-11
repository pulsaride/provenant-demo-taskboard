import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { SearchControllerApi } from '../api/search-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-agent-channel-bookings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="processAgentChannelBookings()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1527')) {
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="row">
          <div class="col-md-12">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>From</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">To</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
            <div class="form-group fp-label">
              <i class="fa-solid fa-user-secret"></i>
              <div class="fp-label-text"><label>Agent</label></div>
            </div>
            <!-- TODO(widget): p:autoComplete bound to creditCompany not emitted: widget_attributes_unsupported (maxResults, onfocus) -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Booked Institution</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="institution" formControlName="institution">
              <option [ngValue]="null">All Institutions</option>
              @for (item of companiesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
            <div class="form-group fp-label">
              <span class="fa mr-2"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Booked Site</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="site" formControlName="site">
              <option [ngValue]="null">All Institutions</option>
              @for (item of sitesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to site not reproduced: class, filter -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Booked Department</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="department" formControlName="department">
              <option [ngValue]="null">All Departments</option>
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Channel Institution</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="toInstitution" formControlName="toInstitution">
              <option [ngValue]="null">All Institutions</option>
              @for (item of companiesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: class, filter -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Channel Site</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="toSite" formControlName="toSite">
              <option [ngValue]="null">All Institutions</option>
              @for (item of sitesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to toSite not reproduced: class, filter -->
            <div class="form-group fp-label">
              <span class="fa"></span>
              <div class="fp-label-text"><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>Channel Department</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="toDepartment" formControlName="toDepartment">
              <option [ngValue]="null">All Departments</option>
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, filter -->
            <div class="form-group fp-label">
              <div class="fp-label-text"><label>User</label></div>
            </div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="webUser" formControlName="webUser">
              <option [ngValue]="null">Select a user</option>
              @for (item of itemsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to webUser not reproduced: class, filter -->
            <div class="my-3">
              <button type="submit" [disabled]="submitting()">View List</button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
            </div>
          </div>
        </div>
      <!-- TODO(widget): p:dataTable bound to searchController.agentBookings not emitted: table_attributes_unsupported (column:class, column:headerText, column:rendered) -->
      }
      <button type="button" routerLink="/agent-channel-bookings-print">agent-channel-bookings-print</button>
      <!-- TODO(f:ajax event=itemSelect process=creditCom) bound to searchController.creditCompany: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=cmbSite update=cmbDept) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=cmbToIns update=cmbToDept) bound to toInstitution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=cmbToSite update=cmbToDept) bound to toSite: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AgentChannelBookingsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toSite: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    webUser: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null; hosTotal: number | null; staffTotal: number | null; grossTotal: number | null; discountTotal: number | null; amountTotal: number | null } = { fromDate: null, toDate: null, hosTotal: null, staffTotal: null, grossTotal: null, discountTotal: null, amountTotal: null };

  protected webUserController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-agent-channel-bookings-xhtml');
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.webUserController.items = value;  },
      error: (error: unknown) => { console.error('webUserController.items', error); },
    });
    this.searchControllerApi.getHosTotal().subscribe({
      next: (value) => { this.searchController.hosTotal = value;  },
      error: (error: unknown) => { console.error('searchController.hosTotal', error); },
    });
    this.searchControllerApi.getStaffTotal().subscribe({
      next: (value) => { this.searchController.staffTotal = value;  },
      error: (error: unknown) => { console.error('searchController.staffTotal', error); },
    });
    this.searchControllerApi.getGrossTotal().subscribe({
      next: (value) => { this.searchController.grossTotal = value;  },
      error: (error: unknown) => { console.error('searchController.grossTotal', error); },
    });
    this.searchControllerApi.getDiscountTotal().subscribe({
      next: (value) => { this.searchController.discountTotal = value;  },
      error: (error: unknown) => { console.error('searchController.discountTotal', error); },
    });
    this.searchControllerApi.getAmountTotal().subscribe({
      next: (value) => { this.searchController.amountTotal = value;  },
      error: (error: unknown) => { console.error('searchController.amountTotal', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('webUserController.items items', error); },
    });
  }

  protected processAgentChannelBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.processAgentChannelBookings
    // business logic not yet extracted for processAgentChannelBookings — see eir::uir's module docs
    console.warn("processAgentChannelBookings: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
