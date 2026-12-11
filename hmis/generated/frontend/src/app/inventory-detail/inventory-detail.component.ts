import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-inventory-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="addItem()">
      <dialog id="dlg_dlgAdd">
        <header>Add Chiled Item</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="item" type="text" autocomplete="off" [value]="label_item()" (input)="suggest_item($any($event.target).value)" (blur)="blur_item()" />
      <ul role="listbox" [hidden]="suggestions_item().length === 0">@for (suggestion of suggestions_item(); track suggestion['value']) {<li role="option" (mousedown)="pick_item(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to item not reproduced: autocomplete_columns_not_carried -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="tmpQty" type="text" formControlName="tmpQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to tmpQty not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="freeQty" type="text" formControlName="freeQty" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to freeQty not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="purchaseRate" type="text" formControlName="purchaseRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to purchaseRate not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="retailRate" type="text" formControlName="retailRate" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to retailRate not reproduced: autocomplete -->
        <!-- TODO(widget): p:calendar bound to doe not emitted: widget_type_unproven -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="stringValue" type="text" formControlName="stringValue" class="numericTxt" />
        <!-- TODO(widget-attributes): attributes bound to stringValue not reproduced: autocomplete -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="make" formControlName="make">
          <option [ngValue]="null">Select a Make</option>
          @for (item of itemsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="model" type="text" formControlName="model" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="code" type="text" formControlName="code" />
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="description" formControlName="description"></textarea>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="barcode" type="text" formControlName="barcode" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="serialNo" type="text" formControlName="serialNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="registrationNo" type="text" formControlName="registrationNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="chassisNo" type="text" formControlName="chassisNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="engineNo" type="text" formControlName="engineNo" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="colour" type="text" formControlName="colour" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="warrentyCertificateNumber" type="text" formControlName="warrentyCertificateNumber" />
        <span>{{ displayValues.warrentyDuration }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="deprecitionRate" type="text" formControlName="deprecitionRate" />
        <!-- TODO(widget): p:autoComplete bound to manufacturer not emitted: entity_converter_not_proven:force_selection_absent -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="otherNotes" formControlName="otherNotes"></textarea>
        <button type="submit" [disabled]="submitting()">Add Item</button>
        <button type="button" (click)="hide_dlgAdd()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;storeGrnController.createSerialNumber()&#125; process=&#64;this update=txtInventoryCode) bound to item: ajax_event_unsupported:itemSelect -->
      <!-- TODO(f:ajax event=blur listener=#&#123;storeGrnController.purchaseRateListener(storeGrnController.currentBillItem.pharmaceuticalBillItem)&#125; process=&#64;this update=tmpRetail) bound to purchaseRate: ajax_listener_unresolved -->
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;storeGrnController.setBatch()&#125; process=&#64;this update=tmp) bound to storeGrnController.currentBillItem.pharmaceuticalBillItem.doe: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InventoryDetailComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Make>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { warrentyDuration: number } = { warrentyDuration: 0 };
  protected readonly form = this.fb.nonNullable.group({
    item: [''],
    tmpQty: [0],
    freeQty: [0],
    purchaseRate: [0],
    retailRate: [0],
    stringValue: [''],
    make: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    model: [''],
    code: [''],
    description: [''],
    barcode: [''],
    serialNo: [''],
    registrationNo: [''],
    chassisNo: [''],
    engineNo: [''],
    colour: [''],
    warrentyCertificateNumber: [''],
    deprecitionRate: [0],
    otherNotes: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  protected addItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storeGrnController.addItem
    // business logic not yet extracted for addItem — see eir::uir's module docs
    console.warn("addItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgAdd(): void {
    (document.getElementById('dlg_dlgAdd') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgAdd(): void {
    (document.getElementById('dlg_dlgAdd') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_item = signal<readonly Record<string, string>[]>([]);
  protected readonly label_item = signal<string>('');

  protected suggest_item(text: string): void {
    this.label_item.set(text);
    this.form.get('item')?.setValue('');
    if (text.length < 1) {
      this.suggestions_item.set([]);
      return;
    }
    this.itemControllerApi.getCompleteStoreItem({ query: text }).subscribe({
      next: (list) => this.suggestions_item.set(list ?? []),
      error: (error: unknown) => console.error('completeStoreItem', error),
    });
  }

  protected pick_item(suggestion: Record<string, string>): void {
    this.label_item.set(suggestion['label']);
    this.form.get('item')?.setValue(suggestion['value']);
    this.suggestions_item.set([]);
  }

  protected blur_item(): void {
    this.suggestions_item.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('item')?.value === '') {
      this.label_item.set('');
    }
  }
}
