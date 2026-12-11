import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { AdmissionTypeControllerApi } from '../api/admission-type-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { RoomFacilityChargeControllerApi } from '../api/room-facility-charge-controller.api';
import { AdmissionTypeControllerPrepareAddRequest, AdmissionTypeControllerSaveSelectedRequest } from '../api/models';

@Component({
  selector: 'app-inward-admission-type',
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
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionTypeEnum" formControlName="admissionTypeEnum">
        <option [ngValue]="null">Select</option>
        @for (item of admissionTypeEnumOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionTypeEnum not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="admissionFee" type="text" formControlName="admissionFee" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to admissionFee not reproduced: autocomplete, validation_message:requiredMessage -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="roomFacilityCharge" type="text" autocomplete="off" [value]="label_roomFacilityCharge()" (input)="suggest_roomFacilityCharge($any($event.target).value)" (blur)="blur_roomFacilityCharge()" />
      <ul role="listbox" [hidden]="suggestions_roomFacilityCharge().length === 0">@for (suggestion of suggestions_roomFacilityCharge(); track suggestion['value']) {<li role="option" (mousedown)="pick_roomFacilityCharge(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to roomFacilityCharge not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="roomChargesAllowed" type="checkbox" formControlName="roomChargesAllowed" />
      <!-- TODO(widget-attributes): attributes bound to roomChargesAllowed not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="additionToCount" type="text" formControlName="additionToCount" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to additionToCount not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="generateSeparateAdmissionNumber" type="checkbox" formControlName="generateSeparateAdmissionNumber" />
      <!-- TODO(widget-attributes): attributes bound to generateSeparateAdmissionNumber not reproduced: class -->
      <!-- TODO(widget): p:toggleSwitch bound to allowToCalculateMargin not emitted: widget_not_proven -->
      <!-- TODO(p:commandButton class=w-25 ui-button-success event=action process=btnAdd update=lstSelect gpDetail detailFocus) bound to admissionTypeController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=w-25 mx-2 ui-button-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                         return false; process=lstSelect gpDetail &#64;this update=lstSelect) bound to admissionTypeController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to admissionTypeController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=btnSave gpDetail update=lstSelect selectFocus) bound to admissionTypeController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class InwardAdmissionTypeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly admissionTypeEnumOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    admissionTypeEnum: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    code: ['', [Validators.required]],
    admissionFee: [0, [Validators.required]],
    roomFacilityCharge: [''],
    roomChargesAllowed: [false],
    additionToCount: [0],
    generateSeparateAdmissionNumber: [false],
  });


  protected enumController: { admissionTypeEnum: Record<string, string>[] } = { admissionTypeEnum: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly admissionTypeControllerApi: AdmissionTypeControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly roomFacilityChargeControllerApi: RoomFacilityChargeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getAdmissionTypeEnum().subscribe({
      next: (value) => { this.enumController.admissionTypeEnum = value;  },
      error: (error: unknown) => { console.error('enumController.admissionTypeEnum', error); },
    });
    this.enumControllerApi.getAdmissionTypeEnum().subscribe({
      next: (value) => { this.admissionTypeEnumOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.admissionTypeEnum items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { currentAdditionToCount: this.form.getRawValue().additionToCount, currentAdmissionFee: this.form.getRawValue().admissionFee, currentAdmissionTypeEnum: this.form.getRawValue().admissionTypeEnum, currentCode: this.form.getRawValue().code, currentGenerateSeparateAdmissionNumber: this.form.getRawValue().generateSeparateAdmissionNumber, currentName: this.form.getRawValue().name, currentRoomChargesAllowed: this.form.getRawValue().roomChargesAllowed, currentRoomFacilityCharge: this.form.getRawValue().roomFacilityCharge } as unknown as AdmissionTypeControllerPrepareAddRequest;
    this.admissionTypeControllerApi.prepareAdd(body).subscribe({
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
    const body = { currentAdditionToCount: this.form.getRawValue().additionToCount, currentAdmissionFee: this.form.getRawValue().admissionFee, currentAdmissionTypeEnum: this.form.getRawValue().admissionTypeEnum, currentCode: this.form.getRawValue().code, currentGenerateSeparateAdmissionNumber: this.form.getRawValue().generateSeparateAdmissionNumber, currentName: this.form.getRawValue().name, currentRoomChargesAllowed: this.form.getRawValue().roomChargesAllowed, currentRoomFacilityCharge: this.form.getRawValue().roomFacilityCharge } as unknown as AdmissionTypeControllerSaveSelectedRequest;
    this.admissionTypeControllerApi.saveSelected(body).subscribe({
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

  protected readonly suggestions_roomFacilityCharge = signal<readonly Record<string, string>[]>([]);
  protected readonly label_roomFacilityCharge = signal<string>('');

  protected suggest_roomFacilityCharge(text: string): void {
    this.label_roomFacilityCharge.set(text);
    this.form.get('roomFacilityCharge')?.setValue('');
    if (text.length < 1) {
      this.suggestions_roomFacilityCharge.set([]);
      return;
    }
    this.roomFacilityChargeControllerApi.getCompleteRoomChargeAll({ query: text }).subscribe({
      next: (list) => this.suggestions_roomFacilityCharge.set(list ?? []),
      error: (error: unknown) => console.error('completeRoomChargeAll', error),
    });
  }

  protected pick_roomFacilityCharge(suggestion: Record<string, string>): void {
    this.label_roomFacilityCharge.set(suggestion['label']);
    this.form.get('roomFacilityCharge')?.setValue(suggestion['value']);
    this.suggestions_roomFacilityCharge.set([]);
  }

  protected blur_roomFacilityCharge(): void {
    this.suggestions_roomFacilityCharge.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('roomFacilityCharge')?.value === '') {
      this.label_roomFacilityCharge.set('');
    }
  }
}
