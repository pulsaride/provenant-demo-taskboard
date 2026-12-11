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
import { ConversationContext } from '../api/conversation';
import { StoreReportsStockApi } from '../api/store-reports-stock.api';
import { StoreReportsStockUpdateTagSerialNoRequest } from '../api/models';

@Component({
  selector: 'app-report-fixed-asset-addition-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="updateTagSerialNo()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Fixed Asset Addition Form</label><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <!-- TODO(ui_text): layout_id_not_carried -->
              <div class="ui-panel-titlebar">
                <span class="ui-panel-title">
                  <label>Tag Serial Number</label>
                  <span>{{ displayValues.name }}</span>
                  <br>
                  <label>Fixed Asset Addition Form</label>
                  <span>{{ displayValues.batchNo }}</span>
                </span>
              </div>
              <div class="ui-panel-content">
                <table>
                  <tbody>
                    <tr>
                      <td><label>System Inventory No.</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.code }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Asset Item</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.name }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Department</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.name }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Location</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td><label>..............................</label></td>
                    </tr>
                    <tr>
                      <td><label>Room No</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td><label>..............................</label></td>
                    </tr>
                    <tr>
                      <td><label>Floor No</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td><label>..............................</label></td>
                    </tr>
                  </tbody>
                </table>
                <h4><u> Fixed Asset Particulars </u></h4>
                <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                <label>Asset Category</label>
                <label>:</label>
                <span>{{ displayValues.name }}</span>
                <label>Asset Description</label>
                <label>:</label>
                <span>{{ displayValues.description }}</span>
                <label>Brand</label>
                <label>:</label>
                <span>{{ displayValues.name }}</span>
                <label>Model</label>
                <label>:</label>
                <span>{{ displayValues.modal }}</span>
                <label>Barcode No</label>
                <label>:</label>
                <span>{{ displayValues.barcode }}</span>
                <label>Serial No</label>
                <label>:</label>
                <span>{{ displayValues.serialNo }}</span>
                <label>Registration No</label>
                <label>:</label>
                <span>{{ displayValues.registrationNo }}</span>
                <label>Chassis No</label>
                <label>:</label>
                <span>{{ displayValues.chassisNo }}</span>
                <label>Engine No</label>
                <label>:</label>
                <span>{{ displayValues.engineNo }}</span>
                <label>Colour</label>
                <label>:</label>
                <span>{{ displayValues.colour }}</span>
                <label>Manufacturer</label>
                <label>:</label>
                <span>{{ displayValues.name }}</span>
                <label>Number of Accessories</label>
                <label>:</label>
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): p:dataTable bound to storeReportsStock.selectedInventoryStock.childStocks not emitted: repeat_source_unproven -->
                <label>Warrenty Certificate Number</label>
                <label>:</label>
                <span>{{ displayValues.warrentyCertificateNumber }}</span>
                <label>Warrenty Duration</label>
                <label>:</label>
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <label>Start Date</label>
                <label>:</label>
                <span>{{ displayValues.createdAt }}</span>
                <label>Date of Acquisition</label>
                <label>:</label>
                <label>...../...../..........</label>
                <label>Purchase Order No</label>
                <label>:</label>
                <span>{{ displayValues.deptId }}</span>
                <label>GRN No</label>
                <label>:</label>
                <span>{{ displayValues.deptId }}</span>
                <label>Invoice No</label>
                <label>:</label>
                <span>{{ displayValues.invoiceNumber }}</span>
                <label>Department</label>
                <label>:</label>
                <span>{{ displayValues.name }}</span>
                <label>Purchase Price</label>
                <label>:</label>
                <span>{{ displayValues.purcahseRate }}</span>
                <h4><u> Supplier Information </u></h4>
                <table>
                  <tbody>
                    <tr>
                      <td><label>Supplier Name</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.name }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Supplier Address</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.address }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Supplier Phone No</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.phone }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Supplier Mobile No</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.mobile }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Supplier Email</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.email }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4><u> Contact Person Details </u></h4>
                <table>
                  <tbody>
                    <tr>
                      <td><label>Name</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.name }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>Phone</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.mobile }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td><label>E-mail</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td>
                        <span>{{ displayValues.email }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <table>
                  <tbody>
                    <tr>
                      <td><label>Store Keeper&#39;s Note</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
                <table>
                  <tbody>
                    <tr>
                      <td><label>Store Keeper&#39;s Signature</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td><label>...................................</label></td>
                    </tr>
                    <tr>
                      <td><label>Check By Signature</label></td>
                      <td></td>
                      <td><label>:</label></td>
                      <td></td>
                      <td><label>...................................</label></td>
                    </tr>
                  </tbody>
                </table>
                <h4><u> Payment Details </u></h4>
                <table>
                  <tbody>
                    <tr>
                      <td>
                        <div class="ui-panel">
                          <div class="ui-panel-titlebar">
                            <span class="ui-panel-title">
                              <label>Payment Detail of </label>
                              <span>{{ displayValues.deptId }}</span>
                            </span>
                          </div>
                          <div class="ui-panel-content">
                            <table border="1px solid black" align="center">
                              <tr>
                                <td width="80" style="font-size: 9px">Paid Date</td>
                                <td width="200" style="font-size: 9px">Bank</td>
                                <td width="200" style="font-size: 9px">Cheque No</td>
                                <td width="80" style="font-size: 9px">Amount</td>
                              </tr>
                              <tr>
                                <td>&#160;</td>
                                <td></td>
                                <td></td>
                                <td></td>
                              </tr>
                              <tr>
                                <td>&#160;</td>
                                <td></td>
                                <td></td>
                                <td></td>
                              </tr>
                              <tr>
                                <td>&#160;</td>
                                <td></td>
                                <td></td>
                                <td></td>
                              </tr>
                              <tr>
                                <td>&#160;</td>
                                <td></td>
                                <td></td>
                                <td></td>
                              </tr>
                              <tr>
                                <td>&#160;</td>
                                <td></td>
                                <td></td>
                                <td></td>
                              </tr>
                            </table>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4><u> Accounts Information </u></h4>
                <!-- TODO(ui_text): layout_incomplete_row -->
                <label>Inventory No.(QB)</label>
                <label>:</label>
                <label>.............................</label>
                <label>Total Acquisition Cost</label>
                <label>:</label>
                <label>Rs...................................</label>
                <label>Depreciation Rate</label>
                <label>:</label>
                <label>.............................</label>
                <label>Other Note</label>
                <label>:</label>
                <label>.............................</label>
              </div>
            </div>
          </div>
        </div>
        <div class="ui-panel noPrintButton">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Update Tag Serial</label></span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="batchNo" type="text" formControlName="batchNo" />
                  </td>
                  <td>
                    <button type="submit" [disabled]="submitting()">Update</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/store-asset-registry" [queryParams]="conversation.carried()">store-asset-registry</button>
    </form>
  `,
})
export class ReportFixedAssetAdditionFormComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; batchNo: string; code: string; description: string; modal: string; barcode: string; serialNo: string; registrationNo: string; chassisNo: string; engineNo: string; colour: string; warrentyCertificateNumber: string; createdAt: string; deptId: string; invoiceNumber: string; purcahseRate: number; address: string; phone: string; mobile: string; email: string } = { name: '', batchNo: '', code: '', description: '', modal: '', barcode: '', serialNo: '', registrationNo: '', chassisNo: '', engineNo: '', colour: '', warrentyCertificateNumber: '', createdAt: '', deptId: '', invoiceNumber: '', purcahseRate: 0, address: '', phone: '', mobile: '', email: '' };
  protected readonly form = this.fb.nonNullable.group({
    batchNo: [''],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly storeReportsStockApi: StoreReportsStockApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/store/report_fixed_asset_addition_form.xhtml@12423)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-report-fixed-asset-addition-form-xhtml');
  }

  protected updateTagSerialNo(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { selectedInventoryStockItemBatchBatchNo: this.form.getRawValue().batchNo } as unknown as StoreReportsStockUpdateTagSerialNoRequest;
    this.storeReportsStockApi.updateTagSerialNo(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('updateTagSerialNo', error);
        this.submitting.set(false);
      },
    });
  }
}
