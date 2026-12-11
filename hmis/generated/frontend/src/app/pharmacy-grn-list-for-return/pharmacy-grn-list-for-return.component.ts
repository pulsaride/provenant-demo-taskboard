import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { SearchControllerApi } from '../api/search-controller.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-pharmacy-grn-list-for-return',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createGrnTable()" data-legacy-body>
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
      <div class="ui-messages ui-widget" aria-live="polite" id="messages">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="number" type="text" formControlName="number" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refBillNo" type="text" formControlName="refBillNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to refBillNo not reproduced: autocomplete -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (maxResults, queryDelay, scrollHeight) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromInstitution" type="text" formControlName="fromInstitution" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="total" type="text" formControlName="total" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy, filterBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnListForReturnDistributorVisible" type="checkbox" formControlName="pharmacyGrnListForReturnDistributorVisible" />
      <label for="pharmacyGrnListForReturnDistributorVisible">Distributor</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnListForReturnPoNoVisible" type="checkbox" formControlName="pharmacyGrnListForReturnPoNoVisible" />
      <label for="pharmacyGrnListForReturnPoNoVisible">PO No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnListForReturnGrnNoVisible" type="checkbox" formControlName="pharmacyGrnListForReturnGrnNoVisible" />
      <label for="pharmacyGrnListForReturnGrnNoVisible">GRN No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnListForReturnGrnAtVisible" type="checkbox" formControlName="pharmacyGrnListForReturnGrnAtVisible" />
      <label for="pharmacyGrnListForReturnGrnAtVisible">Grn at</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnListForReturnGrnByVisible" type="checkbox" formControlName="pharmacyGrnListForReturnGrnByVisible" />
      <label for="pharmacyGrnListForReturnGrnByVisible">Grn by</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnListForReturnPoValueVisible" type="checkbox" formControlName="pharmacyGrnListForReturnPoValueVisible" />
      <label for="pharmacyGrnListForReturnPoValueVisible">PO Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="pharmacyGrnListForReturnGrnValueVisible" type="checkbox" formControlName="pharmacyGrnListForReturnGrnValueVisible" />
      <label for="pharmacyGrnListForReturnGrnValueVisible">GRN Value</label>
    </form>
  `,
})
export class PharmacyGrnListForReturnComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    number: [''],
    refBillNo: [''],
    fromInstitution: [''],
    total: [''],
    netTotal: [''],
    pharmacyGrnListForReturnDistributorVisible: [false],
    pharmacyGrnListForReturnPoNoVisible: [false],
    pharmacyGrnListForReturnGrnNoVisible: [false],
    pharmacyGrnListForReturnGrnAtVisible: [false],
    pharmacyGrnListForReturnGrnByVisible: [false],
    pharmacyGrnListForReturnPoValueVisible: [false],
    pharmacyGrnListForReturnGrnValueVisible: [false],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected userSettingsController: { pharmacyGrnListForReturnDistributorVisible: boolean | null; pharmacyGrnListForReturnPoNoVisible: boolean | null; pharmacyGrnListForReturnGrnNoVisible: boolean | null; pharmacyGrnListForReturnGrnAtVisible: boolean | null; pharmacyGrnListForReturnGrnByVisible: boolean | null; pharmacyGrnListForReturnPoValueVisible: boolean | null; pharmacyGrnListForReturnGrnValueVisible: boolean | null } = { pharmacyGrnListForReturnDistributorVisible: null, pharmacyGrnListForReturnPoNoVisible: null, pharmacyGrnListForReturnGrnNoVisible: null, pharmacyGrnListForReturnGrnAtVisible: null, pharmacyGrnListForReturnGrnByVisible: null, pharmacyGrnListForReturnPoValueVisible: null, pharmacyGrnListForReturnGrnValueVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_reprint_grn_return?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_grn_list_for_return.xhtml@15886)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnListForReturnDistributorVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnListForReturnDistributorVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnListForReturnDistributorVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnListForReturnDistributorVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnListForReturnPoNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnListForReturnPoNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnListForReturnPoNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnListForReturnPoNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnListForReturnGrnNoVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnListForReturnGrnNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnListForReturnGrnNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnListForReturnGrnNoVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnListForReturnGrnAtVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnListForReturnGrnAtVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnListForReturnGrnAtVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnListForReturnGrnAtVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnListForReturnGrnByVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnListForReturnGrnByVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnListForReturnGrnByVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnListForReturnGrnByVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnListForReturnPoValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnListForReturnPoValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnListForReturnPoValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnListForReturnPoValueVisible', error); },
    });
    this.userSettingsControllerApi.getPharmacyGrnListForReturnGrnValueVisible().subscribe({
      next: (value) => { this.userSettingsController.pharmacyGrnListForReturnGrnValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.pharmacyGrnListForReturnGrnValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.pharmacyGrnListForReturnGrnValueVisible', error); },
    });
  }

  protected createGrnTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createGrnTable
    // business logic not yet extracted for createGrnTable — see eir::uir's module docs
    console.warn("createGrnTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
