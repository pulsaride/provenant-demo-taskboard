import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AgentReferenceBookControllerApi } from '../api/agent-reference-book-controller.api';

@Component({
  selector: 'app-report-collecting-center-referece-book',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="searchReferenceBooks()" data-legacy-body>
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
      <input id="frmDate" type="text" formControlName="frmDate" />
      <!-- TODO(widget-attributes): attributes bound to frmDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>To Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>Collecting Centre Name</label>
      <!-- TODO(widget): p:autoComplete bound to collectingCentre not emitted: entity_converter_not_proven:converter_attribute (converter) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to agentReferenceBookController.agentRefBookList not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action oncomplete=PF(&#39;edit&#39;).show() process=&#64;this update=edit) bound to offset:13264: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action oncomplete=PF(&#39;dlg&#39;).show() process=&#64;this update=dlg) bound to offset:14107: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportCollectingCenterRefereceBookComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    frmDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected agentReferenceBookController: { frmDate: string | null; toDate: string | null; comment: string | null } = { frmDate: null, toDate: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly agentReferenceBookControllerApi: AgentReferenceBookControllerApi,
  ) {}
  // TODO(nav): outcome "/collecting_centre/cc_book_edit_history?faces-redirect=true" -> /cc-book-edit-history; action method navigateToBookEditHistory(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/collecting_centre/report_collecting_center_referece_book.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.agentReferenceBookControllerApi.getFrmDate().subscribe({
      next: (value) => { this.agentReferenceBookController.frmDate = value; if (value != null) { this.form.patchValue({ frmDate: value }); } },
      error: (error: unknown) => { console.error('agentReferenceBookController.frmDate', error); },
    });
    this.agentReferenceBookControllerApi.getToDate().subscribe({
      next: (value) => { this.agentReferenceBookController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('agentReferenceBookController.toDate', error); },
    });
    this.agentReferenceBookControllerApi.getComment().subscribe({
      next: (value) => { this.agentReferenceBookController.comment = value; /* TODO(read): scalar_control_not_proven: agentReferenceBookController.comment */ },
      error: (error: unknown) => { console.error('agentReferenceBookController.comment', error); },
    });
  }

  protected searchReferenceBooks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: agentReferenceBookController.searchReferenceBooks
    // business logic not yet extracted for searchReferenceBooks — see eir::uir's module docs
    console.warn("searchReferenceBooks: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
