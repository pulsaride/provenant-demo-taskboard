import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-collecting-center-credit-note-bill-search-own',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCollectingCenterCreditNoteTable()" data-legacy-body>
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
      <label>From Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>To Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <label>Bill No</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <label>Agent</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromInstitution" type="text" formControlName="fromInstitution" class="form-control my-1" />
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete -->
      <label>Agent Code</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="number" type="text" formControlName="number" class="form-control my-1" />
      <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
      <label>Value</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="form-control my-1" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
      <button type="button" routerLink="/collecting-center-credit-note-bill-reprint">collecting-center-credit-note-bill-reprint</button>
    </form>
  `,
})
export class CollectingCenterCreditNoteBillSearchOwnComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    fromInstitution: [''],
    number: [''],
    netTotal: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "agent_bill_reprint" unresolved: target_view_not_captured (source: src/main/webapp/collecting_centre/collecting_center_credit_note_bill_search_own.xhtml@9116)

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
  }

  protected createCollectingCenterCreditNoteTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCollectingCenterCreditNoteTable
    // business logic not yet extracted for createCollectingCenterCreditNoteTable — see eir::uir's module docs
    console.warn("createCollectingCenterCreditNoteTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
