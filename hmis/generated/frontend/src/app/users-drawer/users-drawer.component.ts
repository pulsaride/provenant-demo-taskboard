import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';

@Component({
  selector: 'app-users-drawer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1526')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><i class="fa fa-tachometer-alt"></i>&ngsp;<label class="m-2">Drawer Balances</label></span></div>
          <div class="ui-panel-content">
            <div class="grid">
              <div class="col-12 md:col-6">
                <table class="ui-datatable ui-widget w-100">
                  <thead class="ui-datatable-thead">
                    <tr>
                      <th class="ui-state-default" style="padding:4px 8px;">Payment Method</th>
                      <th class="ui-state-default text-end" style="padding:4px 8px;">Current Value</th>
                    </tr>
                  </thead>
                  <tbody class="ui-datatable-data ui-widget-content">
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-money-bill"></i> Cash</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.cashInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-credit-card"></i> Card</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.cardInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-users"></i> Staff</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.staffInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-tag"></i> Credit</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.creditInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-briefcase"></i> Staff Welfare</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.staffWelfareInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-ticket"></i> Voucher</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.voucherInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-file-o"></i> IOU</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.iouInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-user-plus"></i> Agent</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.agentInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-envelope"></i> Cheque</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.chequeInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-file"></i> Slip</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.slipInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-wallet"></i> E-wallet</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.ewalletInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-inbox"></i> Patient Deposit</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.patientDepositInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-star"></i> Patient Points</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.patientPointsInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                    <tr class="ui-widget-content">
                      <td style="padding:3px 8px;"><i class="pi pi-minus-circle"></i> None</td>
                      <td class="text-end" style="padding:3px 8px;"> <!-- TODO(widget): output bound to drawerController.current.noneInHandValue not emitted: endpoint_not_available --> </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr class="ui-widget-content">
                      <th class="ui-state-default" style="padding:4px 8px;">Total</th>
                      <th class="ui-state-default text-end" style="padding:4px 8px;"> <!-- TODO(widget): output bound to drawerController.current.totalInHand not emitted: endpoint_not_available --> </th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class UsersDrawerComponent {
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-admin-users-drawer-xhtml');
  }
}
