import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';

@Component({
  selector: 'app-inward-pharmacy-reprint-bill-return-bht',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <button type="button" (click)="markAsChecked()" [disabled]="submitting()">Mark As Checked</button>
      <button type="button" (click)="markAsUnChecked()" [disabled]="submitting()">Mark As Uncheck</button>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.netTotal }}</span>
      <dialog id="dlg_idiReprintReturnPaperConfigDialog">
        <header>Direct Issue Bill - Print Format Settings</header>
        <div class="mb-3">
          <label for="inwardDirectIssueBillA4" class="ms-2">A4 Paper</label>
          <input id="inwardDirectIssueBillA4" type="checkbox" formControlName="inwardDirectIssueBillA4" />
        </div>
        <div class="mb-3">
          <label for="inwardDirectIssueBillFiveFive" class="ms-2">5 x 5 Paper</label>
          <input id="inwardDirectIssueBillFiveFive" type="checkbox" formControlName="inwardDirectIssueBillFiveFive" />
        </div>
        <div class="mb-3">
          <label for="inwardDirectIssueBillPos" class="ms-2">POS Paper</label>
          <input id="inwardDirectIssueBillPos" type="checkbox" formControlName="inwardDirectIssueBillPos" />
        </div>
        <div class="ui-messages ui-widget" aria-live="polite">
          @for (message of facesMessages.list(); track $index) {
            <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
              <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
            </div>
          }
        </div>
        <div class="d-flex gap-2">
          <button type="button" class="ui-button-success" (click)="saveInwardDirectIssueBillPaperConfig()" [disabled]="submitting()">Apply &amp; Close</button>
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_idiReprintReturnPaperConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/inward-bill-intrim">inward-bill-intrim</button>
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiReprintReturnPaperConfigDialog&#39;).show();) bound to offset:1050: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=idiReprintReturnPaperConfigForm) bound to offset:13718: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiReprintReturnPaperConfigDialog&#39;).hide(); return false;) bound to offset:15642: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;idiReprintReturnPaperConfigDialog&#39;).hide(); return false;) bound to offset:15642: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class InwardPharmacyReprintBillReturnBhtComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; netTotal: number } = { total: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    inwardDirectIssueBillA4: [false],
    inwardDirectIssueBillFiveFive: [false],
    inwardDirectIssueBillPos: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-pharmacy-reprint-bill-return-bht-xhtml');
  }

  protected markAsChecked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.markAsChecked().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markAsChecked', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsUnChecked(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.markAsUnChecked().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('markAsUnChecked', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveInwardDirectIssueBillPaperConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: pharmacyConfigController.saveInwardDirectIssueBillPaperConfig
    // business logic not yet extracted for saveInwardDirectIssueBillPaperConfig — see eir::uir's module docs
    console.warn("saveInwardDirectIssueBillPaperConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_idiReprintReturnPaperConfigDialog(): void {
    (document.getElementById('dlg_idiReprintReturnPaperConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_idiReprintReturnPaperConfigDialog(): void {
    (document.getElementById('dlg_idiReprintReturnPaperConfigDialog') as HTMLDialogElement | null)?.close();
  }
}
