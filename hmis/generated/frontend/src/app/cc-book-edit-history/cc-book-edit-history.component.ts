import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AgentReferenceBookControllerApi } from '../api/agent-reference-book-controller.api';
import { AgentReferenceBookControllerRefBookEditDetailsView } from '../api/models';

@Component({
  selector: 'app-cc-book-edit-history',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToBackCCBookSearch()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Back To Search </button>
      <table>
        <thead>
          <tr>
            <th style="width: 4em;">S. No</th>
            <th style="width: 15em;">Date / Time</th>
            <th style="width: 15em;">Edit By</th>
            <th>Book Changes</th>
          </tr>
        </thead>
        <tbody>
          @for (audit of pageOf(agentReferenceBookController.refBookEditDetails, tablePage1(), tableSize1()); track $index) {
            <tr>
              <td>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
              <td>
      <!-- TODO(widget): element bound to agentReferenceBookController.refBookEditDetails not emitted: not_modelled_in_repeat -->
              </td>
              <td>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
              </td>
              <td>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <nav class="paginator">
        <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(agentReferenceBookController.refBookEditDetails, tableSize1()))"></button>
        <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(agentReferenceBookController.refBookEditDetails, tableSize1()))"></button>
        @for (n of pageNumbers(agentReferenceBookController.refBookEditDetails, tableSize1()); track n) {
          <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
        }
        <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(agentReferenceBookController.refBookEditDetails, tableSize1()))"></button>
        <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(agentReferenceBookController.refBookEditDetails, tableSize1()) - 1, pageCount(agentReferenceBookController.refBookEditDetails, tableSize1()))"></button>
        <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
          <option value="20">20</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="500">500</option>
        </select>
      </nav>
    </form>
  `,
})
export class CcBookEditHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected agentReferenceBookController: { refBookEditDetails: AgentReferenceBookControllerRefBookEditDetailsView[] } = { refBookEditDetails: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(20);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly agentReferenceBookControllerApi: AgentReferenceBookControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.agentReferenceBookControllerApi.getRefBookEditDetails().subscribe({
      next: (value) => { this.agentReferenceBookController.refBookEditDetails = value;  },
      error: (error: unknown) => { console.error('agentReferenceBookController.refBookEditDetails', error); },
    });
  }

  protected navigateToBackCCBookSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.agentReferenceBookControllerApi.navigateToBackCCBookSearch().subscribe({
      next: () => {
        void this.router.navigateByUrl('/report-collecting-center-referece-book');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackCCBookSearch', error);
        this.submitting.set(false);
      },
    });
  }
}
