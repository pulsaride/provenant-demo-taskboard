import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { CategoryControllerApi } from '../api/category-controller.api';
import { CollectingCentreControllerApi } from '../api/collecting-centre-controller.api';

@Component({
  selector: 'app-collecting-centre',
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
      <div class="ui-growl ui-widget" id="growl">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add New </button>
      <!-- TODO(widget): p:command bound to delete not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
      <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" class="longText" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="chequePrintingName" type="text" formControlName="chequePrintingName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to chequePrintingName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institutionCode" type="text" formControlName="institutionCode" class="w-100 form-control m-1" />
      <!-- TODO(widget-attributes): attributes bound to institutionCode not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
      <button type="button" (click)="generateAndAssignCode()" [disabled]="submitting()">generateAndAssignCode</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="descreption" formControlName="descreption" class="longText" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="route" formControlName="route">
        <option [ngValue]="null">Select the Route</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to route not reproduced: class, filter -->
      <!-- TODO(widget): p:autoComplete bound to labInstitution not emitted: widget_attributes_unsupported (maxResults) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="labDepartment" formControlName="labDepartment">
        <option [ngValue]="null">Select Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to labDepartment not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="accountNo" type="text" formControlName="accountNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to accountNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="percentage" type="text" formControlName="percentage" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to percentage not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="collectingCentrePaymentMethod" formControlName="collectingCentrePaymentMethod">
        <option [ngValue]="null">Select the Payment Method</option>
        @for (item of collectingCentrePaymentMethodOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to collectingCentrePaymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="feeListType" formControlName="feeListType">
        <option [ngValue]="null">Select</option>
        @for (item of feeListTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to feeListType not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(widget): output bound to collectingCentreController.current.ballance not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedCredit" type="text" formControlName="allowedCredit" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to allowedCredit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedCreditLimit" type="text" formControlName="allowedCreditLimit" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to allowedCreditLimit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="maxCreditLimit" type="text" formControlName="maxCreditLimit" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to maxCreditLimit not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="ownerName" type="text" formControlName="ownerName" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to ownerName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="address" formControlName="address" class="longText" class="w-100"></textarea>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="web" type="text" formControlName="web" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to web not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to collectingCentreController.departmentsOfCurrentCollectingCentre not emitted: endpoint_not_available -->
      <button type="button" (click)="createSingleDepartmentForCollectingCentre()" [disabled]="submitting()">Create New Department for this Centre</button>
      <!-- TODO(widget): p:selectBooleanButton bound to inactive not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
      <!-- TODO(widget): output bound to collectingCentreController.current.creater.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to collectingCentreController.current.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAdd update=lstSelect gpDetail growl) bound to collectingCentreController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class= m-1 ui-button-danger w-25 event=action onclick=if (!confirm(&#39;Are you sure you want to delete this record?&#39;))                                             return false; process=btnDelete update=lstSelect gpDetail growl) bound to collectingCentreController.delete: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail) bound to collectingCentreController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning btn event=action process=gpDetail btnSave update=lstSelect ccTabs:ccDeptPanel growl) bound to collectingCentreController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 ui-button-warning event=action process=btnGen update=txtCode) bound to collectingCentreController.generateAndAssignCode: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=itemSelect process=&#64;this update=department) bound to collectingCentreController.current.labInstitution: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=&#64;this update=department) bound to collectingCentreController.current.labInstitution: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-emr event=action process=&#64;this update=ccDeptPanel growl) bound to collectingCentreController.createSingleDepartmentForCollectingCentre: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class CollectingCentreComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly collectingCentrePaymentMethodOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly feeListTypesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: [''],
    chequePrintingName: [''],
    institutionCode: [''],
    code: [''],
    descreption: [''],
    route: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    labDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    accountNo: [''],
    percentage: [0],
    collectingCentrePaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    feeListType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    allowedCredit: [0],
    allowedCreditLimit: [0],
    maxCreditLimit: [0],
    phone: [''],
    email: [''],
    ownerName: [''],
    address: [''],
    web: [''],
  });


  protected categoryController: { feeListTypes: Record<string, string>[] } = { feeListTypes: [] };

  protected collectingCentreController: { collectingCentrePaymentMethod: Record<string, string>[] } = { collectingCentrePaymentMethod: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly collectingCentreControllerApi: CollectingCentreControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.collectingCentreControllerApi.getCollectingCentrePaymentMethod().subscribe({
      next: (value) => { this.collectingCentreController.collectingCentrePaymentMethod = value;  },
      error: (error: unknown) => { console.error('collectingCentreController.collectingCentrePaymentMethod', error); },
    });
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.categoryController.feeListTypes = value;  },
      error: (error: unknown) => { console.error('categoryController.feeListTypes', error); },
    });
    this.collectingCentreControllerApi.getCollectingCentrePaymentMethod().subscribe({
      next: (value) => { this.collectingCentrePaymentMethodOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('collectingCentreController.collectingCentrePaymentMethod items', error); },
    });
    this.categoryControllerApi.getFeeListTypes().subscribe({
      next: (value) => { this.feeListTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('categoryController.feeListTypes items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: collectingCentreController.prepareAdd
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
    // TODO(call): dto_not_derivable: entity_relation: collectingCentreController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generateAndAssignCode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: collectingCentreController.generateAndAssignCode
    // business logic not yet extracted for generateAndAssignCode — see eir::uir's module docs
    console.warn("generateAndAssignCode: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createSingleDepartmentForCollectingCentre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: collectingCentreController.createSingleDepartmentForCollectingCentre
    // business logic not yet extracted for createSingleDepartmentForCollectingCentre — see eir::uir's module docs
    console.warn("createSingleDepartmentForCollectingCentre: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
