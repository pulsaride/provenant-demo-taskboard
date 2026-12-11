import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-store-reprint-grn',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="updatePhIem()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): p:dataTable bound to storeBillSearch.billItems not emitted: endpoint_not_available -->
      <dialog id="dlg_dlgUpdate">
        <header>Update Item Properties</header>
        <button type="submit" [disabled]="submitting()">Update</button>
        <table class="ui-panelgrid alignTop">
          <tbody>
            <tr>
              <td class="ui-panelgrid-cell"><label>Make</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="make" formControlName="make">
                  <option [ngValue]="null">Select a Make</option>
                  @for (item of itemsOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Model</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="model" type="text" formControlName="model" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Inventory Code</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="code" type="text" formControlName="code" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Description</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <textarea id="description" formControlName="description"></textarea>
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Barcode No</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="barcode" type="text" formControlName="barcode" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Serial No</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="serialNo" type="text" formControlName="serialNo" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Registration No</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="registrationNo" type="text" formControlName="registrationNo" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Chassis No</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="chassisNo" type="text" formControlName="chassisNo" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Engine No</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="engineNo" type="text" formControlName="engineNo" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Colour</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="colour" type="text" formControlName="colour" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Warranty Certification No</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="warrentyCertificateNumber" type="text" formControlName="warrentyCertificateNumber" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Warranty Duration</label></td>
              <td class="ui-panelgrid-cell">
                <span>{{ displayValues.warrentyDuration }}</span>
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Depreciation Rate</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="deprecitionRate" type="text" formControlName="deprecitionRate" />
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Manufacturer</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(widget): p:autoComplete bound to manufacturer not emitted: entity_converter_not_proven:force_selection_absent -->
              </td>
            </tr>
            <tr>
              <td class="ui-panelgrid-cell"><label>Other Notes</label></td>
              <td class="ui-panelgrid-cell">
                <!-- TODO(ui_text): label_not_extracted -->
                <textarea id="otherNotes" formControlName="otherNotes"></textarea>
              </td>
            </tr>
          </tbody>
        </table>
        <button type="button" (click)="hide_dlgUpdate()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/store-cancel-grn">store-cancel-grn</button>
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgUpdate&#39;).show(); process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;billProperties&#39;,view).clientId&#125;) bound to offset:1176: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=billProperties update=itemList) bound to storeBillSearch.updatePhIem: ajax_process_target_unresolved:billProperties -->
    </form>
  `,
})
export class StoreReprintGrnComponent {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Make>); not extracted yet
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { warrentyDuration: number } = { warrentyDuration: 0 };
  protected readonly form = this.fb.nonNullable.group({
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
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-reprint-grn-xhtml');
  }

  protected updatePhIem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:billProperties: storeBillSearch.updatePhIem
    // business logic not yet extracted for updatePhIem — see eir::uir's module docs
    console.warn("updatePhIem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgUpdate(): void {
    (document.getElementById('dlg_dlgUpdate') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgUpdate(): void {
    (document.getElementById('dlg_dlgUpdate') as HTMLDialogElement | null)?.close();
  }
}
