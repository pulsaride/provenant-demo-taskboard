import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { AdmissionTypeControllerApi } from '../api/admission-type-controller.api';
import { AdmissionTypeControllerCategoryItemListView } from '../api/models';

@Component({
  selector: 'app-inward-admission-items-and-fees',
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
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="current" formControlName="current">
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to current not reproduced: class, filter -->
      <button type="button" (click)="fillCategoryItems()" [disabled]="submitting()">Fill </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="items" formControlName="items">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of inwardItemsOptions(); track $index) {
          <option [ngValue]="item">{{ item.name }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to items not reproduced: autoWidth, child:p:column, class, filter, var -->
      <span>{{ displayValues.name }}</span>
      <button type="button" (click)="addItemForAdmissionType()" [disabled]="submitting()">Add </button>
      <table>
        <thead>
          <tr>
            <th>Item</th>
          </tr>
        </thead>
        <tbody>
          @for (ci of admissionTypeController.categoryItemList; track $index) {
            <tr>
              <td>
                  {{ ci.item?.name }}
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(p:commandButton class=m-1 ui-button-success event=action) bound to admissionTypeController.fillCategoryItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd update=lstSelect itm tbl) bound to admissionTypeController.addItemForAdmissionType: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardAdmissionItemsAndFeesComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Item>); not extracted yet
  protected readonly inwardItemsOptions = signal<ReadonlyArray<{ name: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    current: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    items: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected admissionTypeController: { categoryItemList: AdmissionTypeControllerCategoryItemListView[] } = { categoryItemList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly admissionTypeControllerApi: AdmissionTypeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.admissionTypeControllerApi.getCategoryItemList().subscribe({
      next: (value) => { this.admissionTypeController.categoryItemList = value;  },
      error: (error: unknown) => { console.error('admissionTypeController.categoryItemList', error); },
    });
  }

  protected fillCategoryItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: admissionTypeController.fillCategoryItems
    // business logic not yet extracted for fillCategoryItems — see eir::uir's module docs
    console.warn("fillCategoryItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addItemForAdmissionType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: admissionTypeController.addItemForAdmissionType
    // business logic not yet extracted for addItemForAdmissionType — see eir::uir's module docs
    console.warn("addItemForAdmissionType: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
