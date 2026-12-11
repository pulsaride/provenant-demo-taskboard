import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { PharmaceuticalItemCategoryControllerApi } from '../api/pharmaceutical-item-category-controller.api';
import { PharmaceuticalItemCategoryControllerDeleteRequest, PharmaceuticalItemCategoryControllerDownloadAsExcelRequest, PharmaceuticalItemCategoryControllerPrepareAddRequest, PharmaceuticalItemCategoryControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-pharmaceutical-item-category',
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
      <button type="button" (click)="downloadAsExcel()" [disabled]="submitting()">Excel</button>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="form-control" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="saleMargin" type="text" formControlName="saleMargin" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to saleMargin not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="wholeSaleMargin" type="text" formControlName="wholeSaleMargin" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to wholeSaleMargin not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="profitMargin" type="text" formControlName="profitMargin" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to profitMargin not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="description" formControlName="description" class="form-control"></textarea>
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(p:commandButton class=w-25 ui-button-success event=action update=gpDetail lstSelect detailFocus msg) bound to pharmaceuticalItemCategoryController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to pharmaceuticalItemCategoryController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=w-50 ui-button-warning event=action process=gpDetail update=lstSelect selectFocus msg) bound to pharmaceuticalItemCategoryController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PharmaceuticalItemCategoryComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    code: [''],
    saleMargin: [0],
    wholeSaleMargin: [0],
    profitMargin: [0],
    description: [''],
  });


  protected pharmaceuticalItemCategoryController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly pharmaceuticalItemCategoryControllerApi: PharmaceuticalItemCategoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmaceuticalItemCategoryControllerApi.getItems().subscribe({
      next: (value) => { this.pharmaceuticalItemCategoryController.items = value;  },
      error: (error: unknown) => { console.error('pharmaceuticalItemCategoryController.items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name, currentProfitMargin: this.form.getRawValue().profitMargin, currentSaleMargin: this.form.getRawValue().saleMargin, currentWholeSaleMargin: this.form.getRawValue().wholeSaleMargin } as unknown as PharmaceuticalItemCategoryControllerPrepareAddRequest;
    this.pharmaceuticalItemCategoryControllerApi.prepareAdd(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('prepareAdd', error);
        this.submitting.set(false);
      },
    });
  }

  protected delete(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name, currentProfitMargin: this.form.getRawValue().profitMargin, currentSaleMargin: this.form.getRawValue().saleMargin, currentWholeSaleMargin: this.form.getRawValue().wholeSaleMargin } as unknown as PharmaceuticalItemCategoryControllerDeleteRequest;
    this.pharmaceuticalItemCategoryControllerApi.delete(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('delete', error);
        this.submitting.set(false);
      },
    });
  }

  protected downloadAsExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name, currentProfitMargin: this.form.getRawValue().profitMargin, currentSaleMargin: this.form.getRawValue().saleMargin, currentWholeSaleMargin: this.form.getRawValue().wholeSaleMargin } as unknown as PharmaceuticalItemCategoryControllerDownloadAsExcelRequest;
    this.pharmaceuticalItemCategoryControllerApi.downloadAsExcel(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('downloadAsExcel', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentDescription: this.form.getRawValue().description, currentName: this.form.getRawValue().name, currentProfitMargin: this.form.getRawValue().profitMargin, currentSaleMargin: this.form.getRawValue().saleMargin, currentWholeSaleMargin: this.form.getRawValue().wholeSaleMargin } as unknown as PharmaceuticalItemCategoryControllerSaveSelectedRequest;
    this.pharmaceuticalItemCategoryControllerApi.saveSelected(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('saveSelected', error);
        this.submitting.set(false);
      },
    });
  }
}
