import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';
import { ItemFeeManagerCollectingCentreItemFeeCountsView } from '../api/models';

@Component({
  selector: 'app-retire-all-collecting-centre-item-fees',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="loadCollectingCentreItemFeeCounts()" data-legacy-body>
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="submit" [disabled]="submitting()">Load Active Collecting Centre Item Fees </button>
      <span>{{ displayValues.totalActiveCollectingCentreItemFeesCount }}</span>
      <!-- TODO(widget): p:dataTable bound to itemFeeManager.collectingCentreItemFeeCounts not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(widget): p:command bound to retireAllCollectingCentreItemFees not emitted: command_script_not_carried:onclick -->
      <a routerLink="/collecting-centre-price-list-upload">collecting-centre-price-list-upload</a>
      <a routerLink="/download-item-fees-for-collecting-centres">download-item-fees-for-collecting-centres</a>
      <a routerLink="/manage-collecting-centre-item-fees">manage-collecting-centre-item-fees</a>
      <a routerLink="/upload-to-add-cc-fees-by-item-code">upload-to-add-cc-fees-by-item-code</a>
      <!-- TODO(p:commandButton class=ui-button-info mb-3 event=action process=&#64;this update=msg countPanel totalPanel) bound to itemFeeManager.loadCollectingCentreItemFeeCounts: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-100 ui-button-danger event=action onclick=return confirm(&#39;Are you absolutely sure you want to retire ALL collecting centre item fees? This action cannot be undone.&#39;); process=&#64;this update=msg countPanel totalPanel) bound to itemFeeManager.retireAllCollectingCentreItemFees: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class RetireAllCollectingCentreItemFeesComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalActiveCollectingCentreItemFeesCount: number } = { totalActiveCollectingCentreItemFeesCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected itemFeeManager: { totalActiveCollectingCentreItemFeesCount: number | null; collectingCentreItemFeeCounts: ItemFeeManagerCollectingCentreItemFeeCountsView[] } = { totalActiveCollectingCentreItemFeesCount: null, collectingCentreItemFeeCounts: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemFeeManagerApi.getTotalActiveCollectingCentreItemFeesCount().subscribe({
      next: (value) => { this.itemFeeManager.totalActiveCollectingCentreItemFeesCount = value;  },
      error: (error: unknown) => { console.error('itemFeeManager.totalActiveCollectingCentreItemFeesCount', error); },
    });
    this.itemFeeManagerApi.getCollectingCentreItemFeeCounts().subscribe({
      next: (value) => { this.itemFeeManager.collectingCentreItemFeeCounts = value;  },
      error: (error: unknown) => { console.error('itemFeeManager.collectingCentreItemFeeCounts', error); },
    });
  }

  protected loadCollectingCentreItemFeeCounts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemFeeManagerApi.loadCollectingCentreItemFeeCounts().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('loadCollectingCentreItemFeeCounts', error);
        this.submitting.set(false);
      },
    });
  }
}
