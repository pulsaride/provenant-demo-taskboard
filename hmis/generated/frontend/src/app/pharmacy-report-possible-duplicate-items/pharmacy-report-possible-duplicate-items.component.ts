import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { DuplicatePharmaceuticalItemControllerApi } from '../api/duplicate-pharmaceutical-item-controller.api';

@Component({
  selector: 'app-pharmacy-report-possible-duplicate-items',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="detectDuplicates()" data-legacy-body>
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
      <div class="ui-messages ui-widget" aria-live="polite" id="msgs">
        @for (message of facesMessages.list(); track $index) {
          <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
            <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
          </div>
        }
      </div>
      <label for="detectByCode">Same Code</label>
      <input id="detectByCode" type="checkbox" formControlName="detectByCode" />
      <label for="detectByBarcode">Same Barcode</label>
      <input id="detectByBarcode" type="checkbox" formControlName="detectByBarcode" />
      <label for="detectByName">Same Name</label>
      <input id="detectByName" type="checkbox" formControlName="detectByName" />
      <label for="detectByFuzzyName">Similar Name (fuzzy)</label>
      <input id="detectByFuzzyName" type="checkbox" formControlName="detectByFuzzyName" />
      <!-- TODO(widget): p:spinner bound to fuzzyMaxDistance not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Detect Duplicates</button>
      <span>{{ displayValues.totalDuplicateGroups }}</span>
      <!-- TODO(widget): p:dataTable bound to duplicatePharmaceuticalItemController.duplicateGroups not emitted: table_attributes_unsupported (column:headerText) -->
      <!-- TODO(p:commandButton event=action update=dupForm) bound to duplicatePharmaceuticalItemController.detectDuplicates: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyReportPossibleDuplicateItemsComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalDuplicateGroups: number } = { totalDuplicateGroups: 0 };
  protected readonly form = this.fb.nonNullable.group({
    detectByCode: [false],
    detectByBarcode: [false],
    detectByName: [false],
    detectByFuzzyName: [false],
  });


  protected duplicatePharmaceuticalItemController: { fuzzyMaxDistance: number | null } = { fuzzyMaxDistance: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly duplicatePharmaceuticalItemControllerApi: DuplicatePharmaceuticalItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.duplicatePharmaceuticalItemControllerApi.getFuzzyMaxDistance().subscribe({
      next: (value) => { this.duplicatePharmaceuticalItemController.fuzzyMaxDistance = value;  },
      error: (error: unknown) => { console.error('duplicatePharmaceuticalItemController.fuzzyMaxDistance', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected detectDuplicates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: duplicatePharmaceuticalItemController.detectDuplicates
    // business logic not yet extracted for detectDuplicates — see eir::uir's module docs
    console.warn("detectDuplicates: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
