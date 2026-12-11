import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { MembershipSchemeControllerApi } from '../api/membership-scheme-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { MembershipSchemeControllerDeleteRequest } from '../api/models';

@Component({
  selector: 'app-membership',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <div class="ui-growl ui-widget">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(ui_text): layout_attributes_unsupported:class -->
      <div class="d-flex gap-2 mb-2">
        <button type="button" (click)="prepareAdd()" [disabled]="submitting()">Add </button>
        <button type="button" (click)="delete()" [disabled]="submitting()">Delete </button>
        <button type="button" (click)="fillItems()" [disabled]="submitting()">Reload </button>
      </div>
      <div class="row">
        <div class="col-5">
          <!-- TODO(widget): p:selectOneListbox bound to current not emitted: widget_not_proven -->
        </div>
        <div class="col-7">
          <div class="ui-panel">
            <div class="ui-panel-titlebar">
              <span class="ui-panel-title">
                Details of the Membership Scheme
                <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save </button>
              </span>
            </div>
            <div class="ui-panel-content">
              <!-- TODO(ui_text): layout_attributes_unsupported:class -->
              <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
              <label class="w-100">Name</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="name" type="text" formControlName="name" class="mb-1 w-100" />
              <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
              <label>Code</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="code" type="text" formControlName="code" class="mb-1 w-100" />
              <!-- TODO(widget-attributes): attributes bound to code not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
              <label>Pointes for 1000</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="pointesForThousand" type="text" formControlName="pointesForThousand" class="mb-1 w-100" />
              <!-- TODO(widget-attributes): attributes bound to pointesForThousand not reproduced: autocomplete -->
              <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
              <label>Discount Scheme</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="paymentScheme" formControlName="paymentScheme">
                <option [ngValue]="null">Select</option>
                @for (item of itemsOptions(); track $index) {
                  <option [ngValue]="item.value">{{ item.label }}</option>
                }
              </select>
              <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class, filter, filterMatchMode -->
              <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
              <label>Company (blank = personal scheme)</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="institution" type="text" formControlName="institution" />
              <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
            </div>
          </div>
          <div class="ui-messages ui-widget" aria-live="polite" id="msg">
            @for (message of facesMessages.list(); track $index) {
              <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span></li></ul>
              </div>
            }
          </div>
        </div>
      </div>
      <!-- TODO(p:commandButton class=ui-button-Warning  event=action process=btnAdd update=lstSelect gpDetailText detailFocus) bound to membershipSchemeController.prepareAdd: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=click process=&#64;this update=gpDetailText detailFocus) bound to membershipSchemeController.prepareAdd: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to membershipSchemeController.fillItems: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event=click process=&#64;this update=btnAdd  btnDelete btnSave lstSelect :#&#123;p:resolveFirstComponentWithId(&#39;gpDetailText&#39;,view).clientId&#125; detailFocus) bound to membershipSchemeController.fillItems: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;gpDetailText&#39; -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetailText) bound to membershipSchemeController.current: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnSave gpDetailText  update=lstSelect selectFocus msg) bound to membershipSchemeController.saveSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(f:ajax event= process=lstSelect update=gpDetail) bound to paymentScheme: ajax_process_target_unresolved:lstSelect -->
      <!-- TODO(p:ajax event= process=txtCompany update=gpDetailText) bound to institution: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class MembershipComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    code: [''],
    pointesForThousand: [0],
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [''],
  });


  protected paymentSchemeController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly membershipSchemeControllerApi: MembershipSchemeControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('paymentSchemeController.items items', error); },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipSchemeControllerApi.prepareAdd().subscribe({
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
    const body = { currentCode: this.form.getRawValue().code, currentName: this.form.getRawValue().name } as unknown as MembershipSchemeControllerDeleteRequest;
    this.membershipSchemeControllerApi.delete(body).subscribe({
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

  protected fillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.membershipSchemeControllerApi.fillItems().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('fillItems', error);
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
    // TODO(call): ajax_process_target_unresolved:btnSave: membershipSchemeController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
