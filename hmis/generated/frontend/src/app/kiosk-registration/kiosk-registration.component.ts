import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { ConversationContext } from '../api/conversation';
import { KioskControllerApi } from '../api/kiosk-controller.api';

@Component({
  selector: 'app-kiosk-registration',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div class="ui-growl ui-widget" id="globalMessages">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <div class="kiosk-card">
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchPhone" type="text" formControlName="searchPhone" class="form-control" placeholder="e.g. 0771234567" />
        <!-- TODO(widget-attributes): attributes bound to searchPhone not reproduced: maxlength -->
        <button type="button" (click)="searchByPhone()" [disabled]="submitting()">Search</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <span>{{ kioskController.searchPhone }}</span>
      <!-- TODO(widget): ui:repeat bound to kioskController.searchResults not emitted: endpoint_not_available -->
        <button type="button" (click)="startNewPatient()" [disabled]="submitting()">Register as New Patient</button>
        <button type="button" (click)="reset()" [disabled]="submitting()">Back</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="title" formControlName="title" (change)="ajax_title_change()">
          <!-- TODO(options): not emitted: literal_value_type_unproven -->
          @for (item of titlesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="name" type="text" formControlName="name" class="form-control" placeholder="Enter your full name" />
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="sex" formControlName="sex">
          <!-- TODO(options): not emitted: literal_value_type_unproven -->
          @for (item of sexValuesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ageYearsComponent" type="text" formControlName="ageYearsComponent" class="form-control age-input" placeholder="YY" />
        <!-- TODO(widget-attributes): attributes bound to ageYearsComponent not reproduced: maxlength, oninput -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ageMonthsComponent" type="text" formControlName="ageMonthsComponent" class="form-control age-input" placeholder="MM" />
        <!-- TODO(widget-attributes): attributes bound to ageMonthsComponent not reproduced: maxlength, oninput -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="ageDaysComponent" type="text" formControlName="ageDaysComponent" class="form-control age-input" placeholder="DD" />
        <!-- TODO(widget-attributes): attributes bound to ageDaysComponent not reproduced: maxlength -->
        <!-- TODO(widget): p:datePicker bound to dob not emitted: widget_type_unproven (monthNavigator, placeholder, yearNavigator) -->
        <label class="field-label">Mobile Number</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="searchPhone" type="text" formControlName="searchPhone" class="form-control" />
        <label class="field-label">NIC / Passport No</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="nic" type="text" formControlName="nic" class="form-control" placeholder="Enter NIC or Passport number" />
        <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
        <button type="button" (click)="saveNewPatient()" [disabled]="submitting()">Register</button>
        <button type="button" (click)="reset()" [disabled]="submitting()">Back</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to kioskController.patient.person.name not emitted: endpoint_not_available -->
        <button type="button" (click)="reset()" [disabled]="submitting()">Start Over</button>
      </div>
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(p:commandButton event=action update=form) bound to kioskController.searchByPhone: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=form) bound to kioskController.selectExistingPatient: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=form) bound to kioskController.startNewPatient: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=form) bound to kioskController.reset: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=ageYears update=newPatientDob) bound to ageYearsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur process=ageMonths update=newPatientDob) bound to ageMonthsComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=blur process=ageDays update=newPatientDob) bound to ageDaysComponent: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect process=newPatientDob update=ageYears ageMonths ageDays) bound to kioskController.patient.person.dob: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=form globalMessages) bound to kioskController.saveNewPatient: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=form) bound to kioskController.reset: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=form) bound to kioskController.reset: ajax_owner_not_emitted -->
    </form>
  `,
})
export class KioskRegistrationComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly titlesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexValuesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(duplicate_control): searchPhone is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / text(readonly=false):string:-:disabled=true); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    searchPhone: [''],
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    ageYearsComponent: [0],
    ageMonthsComponent: [0],
    ageDaysComponent: [0],
    nic: [''],
  });


  protected kioskController: { searchPhone: string | null; titles: Record<string, string>[]; sexValues: Record<string, string>[] } = { searchPhone: null, titles: [], sexValues: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly conversation: ConversationContext,
    private readonly kioskControllerApi: KioskControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.kioskControllerApi.getSearchPhone().subscribe({
      next: (value) => { this.kioskController.searchPhone = value; if (value != null) { this.form.patchValue({ searchPhone: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('kioskController.searchPhone', error); },
    });
    this.kioskControllerApi.getTitles().subscribe({
      next: (value) => { this.kioskController.titles = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('kioskController.titles', error); },
    });
    this.kioskControllerApi.getSexValues().subscribe({
      next: (value) => { this.kioskController.sexValues = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('kioskController.sexValues', error); },
    });
    this.kioskControllerApi.getTitles().subscribe({
      next: (value) => { this.titlesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('kioskController.titles items', error); },
    });
    this.kioskControllerApi.getSexValues().subscribe({
      next: (value) => { this.sexValuesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('kioskController.sexValues items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('title', this.titlesOptions(), (item) => item.value);
    this.defaultFirstOption('sex', this.sexValuesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected searchByPhone(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: kioskController.searchByPhone
    // business logic not yet extracted for searchByPhone — see eir::uir's module docs
    console.warn("searchByPhone: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected startNewPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: kioskController.startNewPatient
    // business logic not yet extracted for startNewPatient — see eir::uir's module docs
    console.warn("startNewPatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected reset(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: kioskController.reset
    // business logic not yet extracted for reset — see eir::uir's module docs
    console.warn("reset: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveNewPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:patient.person.dob:widget_type_unproven: kioskController.saveNewPatient
    // business logic not yet extracted for saveNewPatient — see eir::uir's module docs
    console.warn("saveNewPatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_title_change(): void {
    if (this.form.controls['title'].invalid) {
      this.form.controls['title'].markAsTouched();
      return;
    }
    this.kioskControllerApi.updateSexByTitle().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_genderGroup();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('updateSexByTitle', error);
      },
    });
  }

  private reload_genderGroup(): void {
    this.kioskControllerApi.getSexValues().subscribe({
      next: (value) => { this.kioskController.sexValues = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('kioskController.sexValues', error); },
    });
  }
}
