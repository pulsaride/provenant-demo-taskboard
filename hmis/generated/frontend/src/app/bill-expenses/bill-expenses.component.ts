import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { BillExpenseControllerApi } from '../api/bill-expense-controller.api';
import { BillExpenseControllerPrepareAddRequest, BillExpenseControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-bill-expenses',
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
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="printName" type="text" formControlName="printName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to printName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consideredForCosting" type="checkbox" formControlName="consideredForCosting" />
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(p:commandButton class=m-1 ui-button-success w-25  event=action oncomplete=PrimeFaces.focus(&#39;form:txtName&#39;) process=btnAdd update=gpDetail) bound to billExpenseController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-success w-25  event=action oncomplete=PrimeFaces.focus(&#39;form:txtName&#39;) process=btnAdd update=gpDetail) bound to billExpenseController.prepareAdd: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                 return false; oncomplete=PrimeFaces.focus(&#39;form:lstSelect&#39;) process=btnDelete update=lstSelect gpDetail) bound to billExpenseController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                 return false; oncomplete=PrimeFaces.focus(&#39;form:lstSelect&#39;) process=btnDelete update=lstSelect gpDetail) bound to billExpenseController.delete: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:ajax event=change process=lstSelect update=gpDetail) bound to billExpenseController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning w-25 event=action oncomplete=PrimeFaces.focus(&#39;form:lstSelect&#39;) process=btnSave gpDetail update=lstSelect gpDetail) bound to billExpenseController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning w-25 event=action oncomplete=PrimeFaces.focus(&#39;form:lstSelect&#39;) process=btnSave gpDetail update=lstSelect gpDetail) bound to billExpenseController.saveSelected: ajax_script_not_carried:oncomplete -->
    </form>
  `,
})
export class BillExpensesComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    printName: [''],
    fullName: [''],
    code: [''],
    consideredForCosting: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly billExpenseControllerApi: BillExpenseControllerApi,
  ) {}

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentConsideredForCosting: this.form.getRawValue().consideredForCosting, currentFullName: this.form.getRawValue().fullName, currentName: this.form.getRawValue().name, currentPrintName: this.form.getRawValue().printName } as unknown as BillExpenseControllerPrepareAddRequest;
    this.billExpenseControllerApi.prepareAdd(body).subscribe({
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

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentCode: this.form.getRawValue().code, currentConsideredForCosting: this.form.getRawValue().consideredForCosting, currentFullName: this.form.getRawValue().fullName, currentName: this.form.getRawValue().name, currentPrintName: this.form.getRawValue().printName } as unknown as BillExpenseControllerSaveSelectedRequest;
    this.billExpenseControllerApi.saveSelected(body).subscribe({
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
