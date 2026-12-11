import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-session-instance-management',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <label>Speciality</label>
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent (onfocus) -->
      <label>Doctor</label>
      <!-- TODO(widget): p:autoComplete bound to currentStaff not emitted: entity_converter_not_proven:source_shape (onfocus) -->
      <label>Sessions</label>
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneListbox bound to currentSessionInstance not emitted: widget_not_proven -->
      <button type="button" (click)="saveNewSessioninstance()" [disabled]="submitting()">Save</button>
      <!-- TODO(widget): p:inputText bound to name not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:inputText bound to sessionDate not emitted: converter_type_unproven -->
      <!-- TODO(widget): p:datePicker bound to startingTime not emitted: widget_type_unproven (inputStyleClass, timeOnly, timeZone) -->
      <!-- TODO(widget): p:datePicker bound to endingTime not emitted: widget_type_unproven (inputStyleClass, timeOnly, timeZone) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maxNo" type="text" formControlName="maxNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to maxNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="duration" type="text" formControlName="duration" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to duration not reproduced: autocomplete -->
      <!-- TODO(widget): p:inputText bound to roomNo not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): p:autoComplete bound to afterSession not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="refundable" type="checkbox" formControlName="refundable" />
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="specialNoticeSessionInstance" formControlName="specialNoticeSessionInstance" class="mx-2 w-100" rows="4"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sessionWeekday" formControlName="sessionWeekday">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option [ngValue]="1">Sunday</option>
        <option [ngValue]="2">Monday</option>
        <option [ngValue]="3">Tuesday</option>
        <option [ngValue]="4">Wednesday</option>
        <option [ngValue]="5">Thursday</option>
        <option [ngValue]="6">Friday</option>
        <option [ngValue]="7">Saturday</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to sessionWeekday not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="sessionDate" type="text" formControlName="sessionDate" />
      <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="reserveNumbers" type="text" formControlName="reserveNumbers" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to reserveNumbers not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="displayCount" type="text" formControlName="displayCount" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to displayCount not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="displayPercent" type="text" formControlName="displayPercent" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to displayPercent not reproduced: autocomplete -->
      <!-- TODO(widget): p:autoComplete bound to sessionNumberGenerator not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditNumbers" type="text" formControlName="creditNumbers" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to creditNumbers not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cashNumbers" type="text" formControlName="cashNumbers" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to cashNumbers not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="agencyNumbers" type="text" formControlName="agencyNumbers" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to agencyNumbers not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="reserveName" type="text" formControlName="reserveName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to reserveName not reproduced: autocomplete -->
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.totalForForeigner }}</span>
      <!-- TODO(widget): p:dataTable bound to channelScheduleController.itemFees not emitted: endpoint_not_available -->
      <span>{{ displayValues.professionalFee }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="additionalItemToAdd" type="text" autocomplete="off" [value]="label_additionalItemToAdd()" (input)="suggest_additionalItemToAdd($any($event.target).value)" (blur)="blur_additionalItemToAdd()" />
      <ul role="listbox" [hidden]="suggestions_additionalItemToAdd().length === 0">@for (suggestion of suggestions_additionalItemToAdd(); track suggestion['value']) {<li role="option" (mousedown)="pick_additionalItemToAdd(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to additionalItemToAdd not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
      <button type="button" (click)="addAdditionalItems()" [disabled]="submitting()">Add Item to Session</button>
      <!-- TODO(widget): p:dataTable bound to channelScheduleController.additionalItemsAddedForCurrentSession not emitted: endpoint_not_available -->
      <span>{{ displayValues.id }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.editedAt }}</span>
      <button type="button" routerLink="/channel-booking">channel-booking</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to channelScheduleController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=scStaff update=lstSelect gpDetail) bound to channelScheduleController.currentStaff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=click listener=#&#123;channelScheduleController.handleSessionSelectionSessionManagement&#125; process=lstSelect update=gpDetail lstSelectSi) bound to channelScheduleController.current: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=click listener=#&#123;channelScheduleController.assignOlddateAndOldTimFromCurrentSessionInstance()&#125; process=lstSelectSi update=gpDetail lstSelectSi) bound to channelScheduleController.currentSessionInstance: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to additionalItemToAdd: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton event=action process=btnAddAdditionalItem acAdditionalItem update=:form:msg acAdditionalItem tblAdditionalItems) bound to channelScheduleController.addAdditionalItems: ajax_process_target_unresolved:btnAddAdditionalItem -->
      <!-- TODO(p:commandButton event=action process=btnRemoveAdditionalItem update=tblAdditionalItems) bound to channelScheduleController.removeAdditionalItems: ajax_process_target_unresolved:btnRemoveAdditionalItem -->
    </form>
  `,
})
export class SessionInstanceManagementComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; totalForForeigner: number; professionalFee: number; id: number; name: string; createdAt: string; editedAt: string } = { total: 0, totalForForeigner: 0, professionalFee: 0, id: 0, name: '', createdAt: '', editedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    maxNo: [0],
    duration: [0],
    refundable: [false],
    specialNoticeSessionInstance: [''],
    sessionWeekday: [0],
    sessionDate: [null as string | null],
    reserveNumbers: [''],
    displayCount: [0],
    displayPercent: [0],
    creditNumbers: [''],
    cashNumbers: [''],
    agencyNumbers: [''],
    reserveName: [''],
    additionalItemToAdd: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  protected saveNewSessioninstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelScheduleController.saveNewSessioninstance
    // business logic not yet extracted for saveNewSessioninstance — see eir::uir's module docs
    console.warn("saveNewSessioninstance: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addAdditionalItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelScheduleController.addAdditionalItems
    // business logic not yet extracted for addAdditionalItems — see eir::uir's module docs
    console.warn("addAdditionalItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_additionalItemToAdd = signal<readonly Record<string, string>[]>([]);
  protected readonly label_additionalItemToAdd = signal<string>('');

  protected suggest_additionalItemToAdd(text: string): void {
    this.label_additionalItemToAdd.set(text);
    this.form.get('additionalItemToAdd')?.setValue('');
    if (text.length < 1) {
      this.suggestions_additionalItemToAdd.set([]);
      return;
    }
    this.itemControllerApi.getCompleteAllServicesAndInvestigations({ query: text }).subscribe({
      next: (list) => this.suggestions_additionalItemToAdd.set(list ?? []),
      error: (error: unknown) => console.error('completeAllServicesAndInvestigations', error),
    });
  }

  protected pick_additionalItemToAdd(suggestion: Record<string, string>): void {
    this.label_additionalItemToAdd.set(suggestion['label']);
    this.form.get('additionalItemToAdd')?.setValue(suggestion['value']);
    this.suggestions_additionalItemToAdd.set([]);
  }

  protected blur_additionalItemToAdd(): void {
    this.suggestions_additionalItemToAdd.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('additionalItemToAdd')?.value === '') {
      this.label_additionalItemToAdd.set('');
    }
  }
}
