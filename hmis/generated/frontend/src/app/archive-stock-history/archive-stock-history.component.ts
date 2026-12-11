import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StockHistoryArchivalControllerApi } from '../api/stock-history-archival-controller.api';
import { StockHistoryArchivalControllerLastResultView, StockHistoryArchivalControllerTrackerView } from '../api/models';

@Component({
  selector: 'app-archive-stock-history',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:inputNumber bound to retentionDays not emitted: widget_not_proven -->
      <button type="button" (click)="recalculateCutoff()" [disabled]="submitting()">Apply</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cutoffDate" type="text" formControlName="cutoffDate" />
      <!-- TODO(widget-attributes): attributes bound to cutoffDate not reproduced: class, inputStyleClass, navigator, pattern, showOn -->
      <!-- TODO(widget): p:inputNumber bound to batchSize not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to maxBatches not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dryRun" type="checkbox" formControlName="dryRun" />
      <button type="button" (click)="preview()" [disabled]="submitting()">Preview Count</button>
      <!-- TODO(widget): p:command bound to run not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:progressBar bound to progressPercent not emitted: widget_not_proven -->
      <label>Rows archived</label>
      <label>Batches done</label>
      <label>Mode</label>
      <label>Candidates</label>
      <span>{{ stockHistoryArchivalController.lastResult?.candidateCount }}</span>
      <label>Archived</label>
      <span>{{ stockHistoryArchivalController.lastResult?.archivedCount }}</span>
      <label>Batches Run</label>
      <span>{{ stockHistoryArchivalController.lastResult?.batchesRun }}</span>
      <label>Reached Batch Limit</label>
      <label>Started</label>
      <span>{{ stockHistoryArchivalController.lastResult?.startedAt }}</span>
      <label>Ended</label>
      <span>{{ stockHistoryArchivalController.lastResult?.endedAt }}</span>
      <label>Duration (ms)</label>
      <span>{{ stockHistoryArchivalController.lastResult?.durationMillis }}</span>
      <label>Message</label>
      <span>{{ stockHistoryArchivalController.lastResult?.message }}</span>
      <span>{{ displayValues.candidateCount }}</span>
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action process=&#64;form update=cutoff messages) bound to stockHistoryArchivalController.recalculateCutoff: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info m-1 event=action update=archiveForm) bound to stockHistoryArchivalController.preview: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action onclick=if(#&#123;stockHistoryArchivalController.tracker.running&#125;) return false; return confirm(&#39;Run archive now? Non-dry-run moves rows out of STOCKHISTORY.&#39;); update=archiveForm) bound to stockHistoryArchivalController.run: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ArchiveStockHistoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { candidateCount: number } = { candidateCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    cutoffDate: [null as string | null],
    dryRun: [false],
  });


  protected stockHistoryArchivalController: { retentionDays: number | null; cutoffDate: string | null; batchSize: number | null; maxBatches: number | null; dryRun: boolean | null; tracker: StockHistoryArchivalControllerTrackerView | null; lastResult: StockHistoryArchivalControllerLastResultView | null; candidateCount: number | null } = { retentionDays: null, cutoffDate: null, batchSize: null, maxBatches: null, dryRun: null, tracker: null, lastResult: null, candidateCount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly stockHistoryArchivalControllerApi: StockHistoryArchivalControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.stockHistoryArchivalControllerApi.getRetentionDays().subscribe({
      next: (value) => { this.stockHistoryArchivalController.retentionDays = value;  },
      error: (error: unknown) => { console.error('stockHistoryArchivalController.retentionDays', error); },
    });
    this.stockHistoryArchivalControllerApi.getCutoffDate().subscribe({
      next: (value) => { this.stockHistoryArchivalController.cutoffDate = value; if (value != null) { this.form.patchValue({ cutoffDate: value }); } },
      error: (error: unknown) => { console.error('stockHistoryArchivalController.cutoffDate', error); },
    });
    this.stockHistoryArchivalControllerApi.getBatchSize().subscribe({
      next: (value) => { this.stockHistoryArchivalController.batchSize = value;  },
      error: (error: unknown) => { console.error('stockHistoryArchivalController.batchSize', error); },
    });
    this.stockHistoryArchivalControllerApi.getMaxBatches().subscribe({
      next: (value) => { this.stockHistoryArchivalController.maxBatches = value;  },
      error: (error: unknown) => { console.error('stockHistoryArchivalController.maxBatches', error); },
    });
    this.stockHistoryArchivalControllerApi.getDryRun().subscribe({
      next: (value) => { this.stockHistoryArchivalController.dryRun = value; /* TODO(read): scalar_control_not_proven: stockHistoryArchivalController.dryRun */ },
      error: (error: unknown) => { console.error('stockHistoryArchivalController.dryRun', error); },
    });
    this.stockHistoryArchivalControllerApi.getTracker().subscribe({
      next: (value) => { this.stockHistoryArchivalController.tracker = value;  },
      error: (error: unknown) => { console.error('stockHistoryArchivalController.tracker', error); },
    });
    this.stockHistoryArchivalControllerApi.getLastResult().subscribe({
      next: (value) => { this.stockHistoryArchivalController.lastResult = value;  },
      error: (error: unknown) => { console.error('stockHistoryArchivalController.lastResult', error); },
    });
    this.stockHistoryArchivalControllerApi.getCandidateCount().subscribe({
      next: (value) => { this.stockHistoryArchivalController.candidateCount = value;  },
      error: (error: unknown) => { console.error('stockHistoryArchivalController.candidateCount', error); },
    });
  }

  protected recalculateCutoff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: stockHistoryArchivalController.recalculateCutoff
    // business logic not yet extracted for recalculateCutoff — see eir::uir's module docs
    console.warn("recalculateCutoff: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected preview(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: stockHistoryArchivalController.preview
    // business logic not yet extracted for preview — see eir::uir's module docs
    console.warn("preview: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
