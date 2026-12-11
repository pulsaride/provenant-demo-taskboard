import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-sent-bulk-sms-to-bills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createAllBillContacts()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="string" formControlName="string" (change)="ajax_string_change()">
        <option value="0">All</option>
        <option value="1">Channel Only</option>
        <option value="2">OPD Only</option>
        <option value="3">Pharmacy Only</option>
      </select>
      <!-- TODO(widget): p:autoComplete bound to area not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="string1" formControlName="string1">
        <option value="0">All</option>
        <option value="1">Less Than</option>
        <option value="2">Grater Than</option>
        <option value="3">Between</option>
      </select>
      <!-- TODO(widget): p:inputText bound to from not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:inputText bound to to not emitted: widget_attributes_unsupported (disabled) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="smsText" type="text" formControlName="smsText" />
      <!-- TODO(widget-attributes): attributes bound to smsText not reproduced: maxlength -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="uniqueSmsText" type="text" formControlName="uniqueSmsText" />
      <!-- TODO(widget-attributes): attributes bound to uniqueSmsText not reproduced: maxlength -->
      <!-- TODO(widget): p:dataTable bound to searchController.telephoneNumbers not emitted: repeat_source_unproven -->
      <!-- TODO(f:ajax event=change process=&#64;this update=panGrup1) bound to string1: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class SentBulkSmsToBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    string: [''],
    string1: [''],
    smsText: [''],
    uniqueSmsText: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; smsText: string | null; uniqueSmsText: string | null } = { fromDate: null, toDate: null, smsText: null, uniqueSmsText: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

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
    this.searchControllerApi.getSmsText().subscribe({
      next: (value) => { this.searchController.smsText = value; if (value != null) { this.form.patchValue({ smsText: value }); } },
      error: (error: unknown) => { console.error('searchController.smsText', error); },
    });
    this.searchControllerApi.getUniqueSmsText().subscribe({
      next: (value) => { this.searchController.uniqueSmsText = value; if (value != null) { this.form.patchValue({ uniqueSmsText: value }); } },
      error: (error: unknown) => { console.error('searchController.uniqueSmsText', error); },
    });
  }

  protected createAllBillContacts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field staff: entity_relation: searchController.createAllBillContacts
    // business logic not yet extracted for createAllBillContacts — see eir::uir's module docs
    console.warn("createAllBillContacts: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_string_change(): void {
    if (this.form.controls['string'].invalid) {
      this.form.controls['string'].markAsTouched();
      return;
    }
    this.searchControllerApi.listnerBillTypeChange().subscribe({
      next: () => {
        this.reload_acnp();
      },
      error: (error: unknown) => {
        console.error('listnerBillTypeChange', error);
      },
    });
  }

  private reload_acnp(): void {
  }
}
