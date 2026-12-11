import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { BillControllerApi } from '../api/bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { StaffControllerApi } from '../api/staff-controller.api';
import { Sex } from '../api/models';

@Component({
  selector: 'app-hr-staff-without-doctors-admin',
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
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        <option [ngValue]="null">Select Title</option>
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to title not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="zoneCode" type="text" formControlName="zoneCode" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to zoneCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="initials" type="text" formControlName="initials" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to initials not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="surName" type="text" formControlName="surName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to surName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fullName" type="text" formControlName="fullName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to fullName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nameWithInitials" type="text" formControlName="nameWithInitials" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to nameWithInitials not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="lastName" type="text" formControlName="lastName" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to lastName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="nic" type="text" formControlName="nic" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to nic not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="w-100 mx-2"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dob" type="text" formControlName="dob" />
      <!-- TODO(widget-attributes): attributes bound to dob not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="sex" formControlName="sex">
        <option [ngValue]="null">Select Gender</option>
        <!-- TODO(options): not emitted: item_mapping_absent -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to sex not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="acNo" type="text" formControlName="acNo" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to acNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="epfNo" type="text" formControlName="epfNo" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to epfNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="registration" type="text" formControlName="registration" class="w-100 mx-2" />
      <!-- TODO(widget-attributes): attributes bound to registration not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="qualification" formControlName="qualification" class="w-100 mx-2"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dateJoined" type="text" formControlName="dateJoined" />
      <!-- TODO(widget-attributes): attributes bound to dateJoined not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="tempRetireDate" type="text" formControlName="tempRetireDate" />
      <!-- TODO(widget-attributes): attributes bound to tempRetireDate not reproduced: class, inputStyleClass, pattern -->
      <span>{{ displayValues.dateLeft }}</span>
      <!-- TODO(widget): p:selectBooleanCheckbox bound to removeResign not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withOutNotice" type="checkbox" formControlName="withOutNotice" (change)="ajax_withOutNotice_change()" />
      <!-- TODO(widget-attributes): attributes bound to withOutNotice not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="dateWithOutNotice" type="text" formControlName="dateWithOutNotice" />
      <!-- TODO(widget-attributes): attributes bound to dateWithOutNotice not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:calendar bound to dateRetired not emitted: widget_type_unproven (disabled, inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="speciality" formControlName="speciality">
        <option [ngValue]="null">Please select a speciality</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(p:commandButton class=ui-button-success w-25 event=action process=btnAdd update=gpDetail detailFocus) bound to staffController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger w-25 mx-1 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                                         return false; process=btnDelete update=lstSelect gpDetail msg) bound to staffController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;staffController.changeStaffWithoutDoctor()&#125; process=lstSelect update=gpDetail) bound to staffController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class= m-1 ui-button-warning w-25 event=action process=btnSave gpDetail update=lstSelect selectFocus msg gpDetail) bound to staffController.saveSelected: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class HrStaffWithoutDoctorsAdminComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { dateLeft: string } = { dateLeft: '' };
  protected readonly form = this.fb.nonNullable.group({
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    zoneCode: [''],
    initials: [''],
    surName: [''],
    name: [''],
    fullName: [''],
    nameWithInitials: [''],
    lastName: [''],
    nic: [''],
    mobile: [''],
    phone: [''],
    email: [''],
    address: [''],
    dob: [null as string | null],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    acNo: [''],
    code: [''],
    epfNo: [''],
    registration: [''],
    qualification: [''],
    dateJoined: [null as string | null],
    tempRetireDate: [null as string | null],
    withOutNotice: [false],
    dateWithOutNotice: [null as string | null],
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { gender: Sex[] } = { gender: [] };

  protected staffController: { tempRetireDate: string | null; removeResign: boolean | null } = { tempRetireDate: null, removeResign: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly billControllerApi: BillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly staffControllerApi: StaffControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.enumControllerApi.getGender().subscribe({
      next: (value) => { this.enumController.gender = value;  },
      error: (error: unknown) => { console.error('enumController.gender', error); },
    });
    this.staffControllerApi.getTempRetireDate().subscribe({
      next: (value) => { this.staffController.tempRetireDate = value; if (value != null) { this.form.patchValue({ tempRetireDate: value }); } },
      error: (error: unknown) => { console.error('staffController.tempRetireDate', error); },
    });
    this.staffControllerApi.getRemoveResign().subscribe({
      next: (value) => { this.staffController.removeResign = value; /* TODO(read): scalar_control_not_proven: staffController.removeResign */ },
      error: (error: unknown) => { console.error('staffController.removeResign', error); },
    });
    this.billControllerApi.getTitle$2().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('billController.title~2 items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: staffController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_withOutNotice_change(): void {
    if (this.form.controls['withOutNotice'].invalid) {
      this.form.controls['withOutNotice'].markAsTouched();
      return;
    }
    this.staffControllerApi.listenerWithNotice().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_cal();
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('listenerWithNotice', error);
      },
    });
  }

  private reload_cal(): void {
  }
}
