import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';

@Component({
  selector: 'app-channel-bill-session-transfer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(widget): p:selectOneListbox bound to speciality not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneListbox bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): p:dataTable bound to bookingController.serviceSessions not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(widget): p:dataTable bound to bookingController.billSessions not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection, selectionMode) -->
      <dialog id="dlg_dlgSessionEdit">
        <button type="button" (click)="hide_dlgSessionEdit()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:ajax event=change process=&#64;this update=scStaff) bound to bookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click process=&#64;this update=scStaff) bound to bookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click listener=#&#123;bookingController.generateSessions&#125; process=&#64;this scStaff update=:#&#123;p:resolveFirstComponentWithId(&#39;tblSessionsOfSelectedConsultant&#39;,view).clientId&#125;) bound to bookingController.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingController.fillAbsentBillSessions&#125; process=&#64;this tblSessionsOfSelectedConsultant update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBookingsOfSelectedSession&#39;,view).clientId&#125; ) bound to bookingController.serviceSessions: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;channelBillController.createBillfees&#125; process=&#64;this update=) bound to bookingController.billSessions: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelBillSessionTransferComponent {
  protected readonly form = this.fb.nonNullable.group({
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-bill-session-transfer-xhtml');
  }

  protected show_dlgSessionEdit(): void {
    (document.getElementById('dlg_dlgSessionEdit') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgSessionEdit(): void {
    (document.getElementById('dlg_dlgSessionEdit') as HTMLDialogElement | null)?.close();
  }
}
