import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemBatchArchivalControllerApi } from '../api/item-batch-archival-controller.api';
import { ItemBatchArchivalControllerLastResultView, ItemBatchArchivalControllerTrackerView } from '../api/models';

@Component({
  selector: 'app-archive-item-batch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="preview()" data-legacy-body>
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
      <input id="cutoffDate" type="text" formControlName="cutoffDate" />
      <!-- TODO(widget-attributes): attributes bound to cutoffDate not reproduced: class, inputStyleClass, navigator, pattern, showOn -->
      <!-- TODO(widget): p:inputNumber bound to batchSize not emitted: widget_not_proven -->
      <!-- TODO(widget): p:inputNumber bound to maxBatches not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dryRun" type="checkbox" formControlName="dryRun" />
      <button type="submit" [disabled]="submitting()">Preview Count</button>
      <!-- TODO(widget): p:command bound to run not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:progressBar bound to progressPercent not emitted: widget_not_proven -->
      <label>Rows archived</label>
      <label>Batches done</label>
      <label>Mode</label>
      <label>Candidates</label>
      <span>{{ itemBatchArchivalController.lastResult?.candidateCount }}</span>
      <label>Archived</label>
      <span>{{ itemBatchArchivalController.lastResult?.archivedCount }}</span>
      <label>Batches Run</label>
      <span>{{ itemBatchArchivalController.lastResult?.batchesRun }}</span>
      <label>Reached Batch Limit</label>
      <label>Started</label>
      <span>{{ itemBatchArchivalController.lastResult?.startedAt }}</span>
      <label>Ended</label>
      <span>{{ itemBatchArchivalController.lastResult?.endedAt }}</span>
      <label>Duration (ms)</label>
      <span>{{ itemBatchArchivalController.lastResult?.durationMillis }}</span>
      <label>Message</label>
      <span>{{ itemBatchArchivalController.lastResult?.message }}</span>
      <span>{{ displayValues.candidateCount }}</span>
      <!-- TODO(p:commandButton class=ui-button-info m-1 event=action update=archiveForm) bound to itemBatchArchivalController.preview: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success m-1 event=action onclick=if(#&#123;itemBatchArchivalController.tracker.running&#125;) return false; return confirm(&#39;Run archive now? Non-dry-run moves ItemBatch and Stock rows out of the live tables.&#39;); update=archiveForm) bound to itemBatchArchivalController.run: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class ArchiveItemBatchComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { candidateCount: number } = { candidateCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    cutoffDate: [null as string | null],
    dryRun: [false],
  });


  protected itemBatchArchivalController: { cutoffDate: string | null; batchSize: number | null; maxBatches: number | null; dryRun: boolean | null; tracker: ItemBatchArchivalControllerTrackerView | null; lastResult: ItemBatchArchivalControllerLastResultView | null; candidateCount: number | null } = { cutoffDate: null, batchSize: null, maxBatches: null, dryRun: null, tracker: null, lastResult: null, candidateCount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemBatchArchivalControllerApi: ItemBatchArchivalControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemBatchArchivalControllerApi.getCutoffDate().subscribe({
      next: (value) => { this.itemBatchArchivalController.cutoffDate = value; if (value != null) { this.form.patchValue({ cutoffDate: value }); } },
      error: (error: unknown) => { console.error('itemBatchArchivalController.cutoffDate', error); },
    });
    this.itemBatchArchivalControllerApi.getBatchSize().subscribe({
      next: (value) => { this.itemBatchArchivalController.batchSize = value;  },
      error: (error: unknown) => { console.error('itemBatchArchivalController.batchSize', error); },
    });
    this.itemBatchArchivalControllerApi.getMaxBatches().subscribe({
      next: (value) => { this.itemBatchArchivalController.maxBatches = value;  },
      error: (error: unknown) => { console.error('itemBatchArchivalController.maxBatches', error); },
    });
    this.itemBatchArchivalControllerApi.getDryRun().subscribe({
      next: (value) => { this.itemBatchArchivalController.dryRun = value; /* TODO(read): scalar_control_not_proven: itemBatchArchivalController.dryRun */ },
      error: (error: unknown) => { console.error('itemBatchArchivalController.dryRun', error); },
    });
    this.itemBatchArchivalControllerApi.getTracker().subscribe({
      next: (value) => { this.itemBatchArchivalController.tracker = value;  },
      error: (error: unknown) => { console.error('itemBatchArchivalController.tracker', error); },
    });
    this.itemBatchArchivalControllerApi.getLastResult().subscribe({
      next: (value) => { this.itemBatchArchivalController.lastResult = value;  },
      error: (error: unknown) => { console.error('itemBatchArchivalController.lastResult', error); },
    });
    this.itemBatchArchivalControllerApi.getCandidateCount().subscribe({
      next: (value) => { this.itemBatchArchivalController.candidateCount = value;  },
      error: (error: unknown) => { console.error('itemBatchArchivalController.candidateCount', error); },
    });
  }

  protected preview(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: itemBatchArchivalController.preview
    // business logic not yet extracted for preview — see eir::uir's module docs
    console.warn("preview: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
