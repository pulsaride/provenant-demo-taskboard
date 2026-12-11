import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { CategoryControllerApi } from '../api/category-controller.api';
import { ItemFeeManagerApi } from '../api/item-fee-manager.api';
import { ItemFeeManagerLoadCollectingCentresForFeeAssignmentRequest } from '../api/models';

@Component({
  selector: 'app-assign-fee-lists-to-collecting-centres',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="loadCollectingCentresForFeeAssignment()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Load All Collecting Centres </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="selectedFeeListForAssignment" formControlName="selectedFeeListForAssignment">
        <option [ngValue]="null">Select Fee List</option>
        @for (item of feeListTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to selectedFeeListForAssignment not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): p:command bound to assignFeeListToSelectedCentres not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to itemFeeManager.collectingCentresForFeeAssignment not emitted: table_attributes_unsupported (column:selectionMode, column:sortBy, filteredValue, globalFilter, selection, selectionMode) -->
      <a routerLink="/collecting-centre-price-list-upload">collecting-centre-price-list-upload</a>
      <a routerLink="/download-item-fees-for-collecting-centres">download-item-fees-for-collecting-centres</a>
      <a routerLink="/manage-collecting-centre-item-fees">manage-collecting-centre-item-fees</a>
      <a routerLink="/retire-all-collecting-centre-item-fees">retire-all-collecting-centre-item-fees</a>
      <!-- TODO(p:commandButton class=ui-button-info mb-3 event=action process=&#64;this update=msg ccTable totalPanel assignmentPanel) bound to itemFeeManager.loadCollectingCentresForFeeAssignment: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action onclick=return confirm(&#39;Are you sure you want to assign the selected fee list to all selected collecting centres?&#39;); process=&#64;this feeListSelect update=msg ccTable totalPanel) bound to itemFeeManager.assignFeeListToSelectedCentres: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=keyup update=ccTable) bound to globalFilterValue: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class AssignFeeListsToCollectingCentresComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly feeListTypesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    selectedFeeListForAssignment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected categoryController: { feeListTypes: Record<string, string>[] } = { feeListTypes: [] };

  protected itemFeeManager: { globalFilterValue: string | null } = { globalFilterValue: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly itemFeeManagerApi: ItemFeeManagerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.categoryController.feeListTypes = value;  },
      error: (error: unknown) => { console.error('categoryController.feeListTypes', error); },
    });
    this.itemFeeManagerApi.getGlobalFilterValue().subscribe({
      next: (value) => { this.itemFeeManager.globalFilterValue = value; /* TODO(read): scalar_control_not_proven: itemFeeManager.globalFilterValue */ },
      error: (error: unknown) => { console.error('itemFeeManager.globalFilterValue', error); },
    });
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.feeListTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('categoryController.feeListTypes items', error); },
    });
  }

  protected loadCollectingCentresForFeeAssignment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: itemFeeManager.loadCollectingCentresForFeeAssignment
    // business logic not yet extracted for loadCollectingCentresForFeeAssignment — see eir::uir's module docs
    console.warn("loadCollectingCentresForFeeAssignment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
