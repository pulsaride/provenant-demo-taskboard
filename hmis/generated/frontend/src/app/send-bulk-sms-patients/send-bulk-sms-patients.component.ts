import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AreaControllerApi } from '../api/area-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SmsControllerApi } from '../api/sms-controller.api';
import { Sex, SmsControllerSearchPatientsForBulkSmsRequest, SmsControllerSendBulkSmsToPatientsRequest } from '../api/models';

@Component({
  selector: 'app-send-bulk-sms-patients',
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
      <label class="w-100">Age From</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageFrom" type="text" formControlName="ageFrom" class="w-100" />
      <label class="w-100">Age To</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ageTo" type="text" formControlName="ageTo" class="w-100" />
      <label class="w-100">Max Number to List</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maxNumberToList" type="text" formControlName="maxNumberToList" class="w-100" />
      <label>Sex</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Sex</option>
        @for (item of genderOptions(); track $index) {
          <option [ngValue]="item">{{ item }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <label>Area</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="area" type="text" autocomplete="off" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to area not reproduced: class, inputStyleClass -->
      <button type="button" (click)="searchPatientsForBulkSms()" [disabled]="submitting()">Search</button>
      <label>SMS Template</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="smsTemplate" formControlName="smsTemplate" class="w-100"></textarea>
      <button type="button" (click)="sendBulkSmsToPatients()" [disabled]="submitting()">Send SMS</button>
      <!-- TODO(widget): p:dataTable bound to smsController.patientsForSms not emitted: table_attributes_unsupported (column:selectionBox, column:sortBy, selection, selectionMode) -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action update=tbl) bound to smsController.searchPatientsForBulkSms: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class SendBulkSmsPatientsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly genderOptions = signal<ReadonlyArray<unknown>>([]);
  protected readonly form = this.fb.nonNullable.group({
    ageFrom: [0],
    ageTo: [0],
    maxNumberToList: [0],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    area: [''],
    smsTemplate: [''],
  });


  protected enumController: { gender: Sex[] } = { gender: [] };

  protected smsController: { ageFrom: number | null; ageTo: number | null; maxNumberToList: number | null; sex: Sex | null; smsTemplate: string | null } = { ageFrom: null, ageTo: null, maxNumberToList: null, sex: null, smsTemplate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly smsControllerApi: SmsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.smsControllerApi.getAgeFrom().subscribe({
      next: (value) => { this.smsController.ageFrom = value; /* TODO(read): scalar_control_not_proven: smsController.ageFrom */ },
      error: (error: unknown) => { console.error('smsController.ageFrom', error); },
    });
    this.smsControllerApi.getAgeTo().subscribe({
      next: (value) => { this.smsController.ageTo = value; /* TODO(read): scalar_control_not_proven: smsController.ageTo */ },
      error: (error: unknown) => { console.error('smsController.ageTo', error); },
    });
    this.smsControllerApi.getMaxNumberToList().subscribe({
      next: (value) => { this.smsController.maxNumberToList = value; /* TODO(read): scalar_control_not_proven: smsController.maxNumberToList */ },
      error: (error: unknown) => { console.error('smsController.maxNumberToList', error); },
    });
    this.smsControllerApi.getSex().subscribe({
      next: (value) => { this.smsController.sex = value;  },
      error: (error: unknown) => { console.error('smsController.sex', error); },
    });
    this.enumControllerApi.getGender().subscribe({
      next: (value) => { this.enumController.gender = value;  },
      error: (error: unknown) => { console.error('enumController.gender', error); },
    });
    this.smsControllerApi.getSmsTemplate().subscribe({
      next: (value) => { this.smsController.smsTemplate = value; if (value != null) { this.form.patchValue({ smsTemplate: value }); } },
      error: (error: unknown) => { console.error('smsController.smsTemplate', error); },
    });
    this.enumControllerApi.getGender().subscribe({
      next: (value) => { this.genderOptions.set(value as unknown as ReadonlyArray<unknown>); },
      error: (error: unknown) => { console.error('enumController.gender items', error); },
    });
  }

  protected searchPatientsForBulkSms(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { ageFrom: this.form.getRawValue().ageFrom, ageTo: this.form.getRawValue().ageTo, area: this.form.getRawValue().area, maxNumberToList: this.form.getRawValue().maxNumberToList, sex: this.form.getRawValue().sex, smsTemplate: this.form.getRawValue().smsTemplate } as unknown as SmsControllerSearchPatientsForBulkSmsRequest;
    this.smsControllerApi.searchPatientsForBulkSms(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('searchPatientsForBulkSms', error);
        this.submitting.set(false);
      },
    });
  }

  protected sendBulkSmsToPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { ageFrom: this.form.getRawValue().ageFrom, ageTo: this.form.getRawValue().ageTo, area: this.form.getRawValue().area, maxNumberToList: this.form.getRawValue().maxNumberToList, sex: this.form.getRawValue().sex, smsTemplate: this.form.getRawValue().smsTemplate } as unknown as SmsControllerSendBulkSmsToPatientsRequest;
    this.smsControllerApi.sendBulkSmsToPatients(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sendBulkSmsToPatients', error);
        this.submitting.set(false);
      },
    });
  }

  protected readonly suggestions_area = signal<readonly Record<string, string>[]>([]);
  protected readonly label_area = signal<string>('');

  protected suggest_area(text: string): void {
    this.label_area.set(text);
    this.form.get('area')?.setValue('');
    if (text.length < 1) {
      this.suggestions_area.set([]);
      return;
    }
    this.areaControllerApi.getCompleteArea({ query: text }).subscribe({
      next: (list) => this.suggestions_area.set(list ?? []),
      error: (error: unknown) => console.error('completeArea', error),
    });
  }

  protected pick_area(suggestion: Record<string, string>): void {
    this.label_area.set(suggestion['label']);
    this.form.get('area')?.setValue(suggestion['value']);
    this.suggestions_area.set([]);
  }

  protected blur_area(): void {
    this.suggestions_area.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('area')?.value === '') {
      this.label_area.set('');
    }
  }
}
