import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { TwoFactorAuthControllerApi } from '../api/two-factor-auth-controller.api';
import { TwoFactorAuthControllerAuthLogsView } from '../api/models';

@Component({
  selector: 'app-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveUser()" data-legacy-body>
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:users -->
      <button type="submit" [disabled]="submitting()">Save</button>
      <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="code" type="text" formControlName="code" />
      <!-- TODO(widget-attributes): attributes bound to code not reproduced: title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="activated" type="checkbox" formControlName="activated" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="site" formControlName="site">
        <option [ngValue]="null">Select Site</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        @for (item of departmentsOfInstitutionAndSiteOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Select Department</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="loginPage" formControlName="loginPage">
        <!-- TODO(options): not emitted: literal_value_type_unproven -->
        @for (item of loginPagesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to loginPage not reproduced: filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="email" type="text" formControlName="email" />
      <!-- TODO(widget-attributes): attributes bound to email not reproduced: title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="mobile" type="text" formControlName="mobile" />
      <!-- TODO(widget-attributes): attributes bound to mobile not reproduced: title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="restrictLoginByIp" type="checkbox" formControlName="restrictLoginByIp" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="allowedIpAddresses" type="text" formControlName="allowedIpAddresses" placeholder="e.g. 192.168.1.10, 192.168.1.11" />
      <!-- TODO(widget-attributes): attributes bound to allowedIpAddresses not reproduced: title -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="serviceAccount" type="checkbox" formControlName="serviceAccount" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="twoFactorRequired" type="checkbox" formControlName="twoFactorRequired" />
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="twoFactorSmsAllowed" type="checkbox" formControlName="twoFactorSmsAllowed" />
      <!-- TODO(widget): output bound to webUserController.current.twoFactorEnrolledAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to twoFactorAuthController.resetAuthenticator not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to twoFactorAuthController.reopenSetupWindow not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to webUserController.current.twoFactorMobileVerifiedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to twoFactorAuthController.resetSmsMobile not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to webUserController.current.twoFactorLockedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to twoFactorAuthController.unlockAccount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to webUserController.current.twoFactorFailedAttempts not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to twoFactorAuthController.loadAuthLogs not emitted: endpoint_not_available -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <dialog id="dlg_authLogDialog">
        <header>Authentication Log - Last 15 Events</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <table>
          <thead>
            <tr>
              <th style="width: 200px">Date &amp; Time</th>
              <th>Event</th>
              <th style="width: 200px">Done By</th>
              <th style="width: 180px">IP Address</th>
            </tr>
          </thead>
          <tbody>
            @for (log of twoFactorAuthController.authLogs; track $index) {
              <tr>
                <td>
                    <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                </td>
                <td>
                    {{ log.eventTrigger }}
                </td>
                <td>
                    <!-- TODO(ui_text): text_expression_not_carried -->
                </td>
                <td>
                    {{ log.ipAddress }}
                </td>
              </tr>
            }
            @if ((twoFactorAuthController.authLogs ?? []).length === 0) {
              <tr>
                <td colspan="4">No authentication events recorded for this user.</td>
              </tr>
            }
          </tbody>
        </table>
        <button type="button" (click)="hide_authLogDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:fitViewport -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event= process=&#64;this update=site departmentBlock) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=departmentBlock) bound to site: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=&#64;this update=allowedIpAddressesBlock) bound to restrictLoginByIp: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-outlined event=action process=&#64;this update=twoFactorStatusBlock) bound to twoFactorAuthController.resetAuthenticator: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-outlined event=action process=&#64;this update=twoFactorStatusBlock) bound to twoFactorAuthController.reopenSetupWindow: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-outlined event=action process=&#64;this update=twoFactorStatusBlock) bound to twoFactorAuthController.resetSmsMobile: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this update=twoFactorLockBlock &#64;(.tfa-status-area)) bound to twoFactorAuthController.unlockAccount: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action oncomplete=PF(&#39;authLogDialog&#39;).show() process=&#64;this update=authLogDialogContent) bound to twoFactorAuthController.loadAuthLogs: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class UserComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly departmentsOfInstitutionAndSiteOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly loginPagesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string } = { name: '' };
  protected readonly form = this.fb.nonNullable.group({
    code: [''],
    activated: [false],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    loginPage: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    email: [''],
    mobile: [''],
    restrictLoginByIp: [false],
    allowedIpAddresses: [''],
    serviceAccount: [false],
    twoFactorRequired: [false],
    twoFactorSmsAllowed: [false],
  });


  protected departmentController: { departmentsOfInstitutionAndSite: Record<string, string>[] } = { departmentsOfInstitutionAndSite: [] };

  protected enumController: { loginPages: Record<string, string>[] } = { loginPages: [] };

  protected twoFactorAuthController: { authLogs: TwoFactorAuthControllerAuthLogsView[] } = { authLogs: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly twoFactorAuthControllerApi: TwoFactorAuthControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentController.departmentsOfInstitutionAndSite = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite', error); },
    });
    this.enumControllerApi.getLoginPages().subscribe({
      next: (value) => { this.enumController.loginPages = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.loginPages', error); },
    });
    this.twoFactorAuthControllerApi.getAuthLogs().subscribe({
      next: (value) => { this.twoFactorAuthController.authLogs = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('twoFactorAuthController.authLogs', error); },
    });
    this.departmentControllerApi.getDepartmentsOfInstitutionAndSite().subscribe({
      next: (value) => { this.departmentsOfInstitutionAndSiteOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('departmentController.departmentsOfInstitutionAndSite items', error); },
    });
    this.enumControllerApi.getLoginPages().subscribe({
      next: (value) => { this.loginPagesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.loginPages items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('loginPage', this.loginPagesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected saveUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: webUserController.saveUser
    // business logic not yet extracted for saveUser — see eir::uir's module docs
    console.warn("saveUser: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_authLogDialog(): void {
    (document.getElementById('dlg_authLogDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_authLogDialog(): void {
    (document.getElementById('dlg_authLogDialog') as HTMLDialogElement | null)?.close();
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}
