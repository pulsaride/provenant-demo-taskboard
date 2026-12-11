import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-scan-bill-by-barcode-scanner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleBillByBarcode()" data-legacy-body>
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
        <div class="ui-panel" style="height: 100vh">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><i class="fas fa-barcode-scan mt-2"></i>&ngsp;<label class="mx-2 mt-2">Bill Scanner</label></span></div>
          <div class="ui-panel-content">
            <div class="d-flex align-items-center justify-content-center">
              <div class="w-25">
                <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): image_not_carried:src_not_proven --></div>
                <div>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="barcodeIdLong" type="text" formControlName="barcodeIdLong" class="w-100" placeholder="Enter Bill ID or Click here to Scan" />
                  <!-- TODO(widget-attributes): attributes bound to barcodeIdLong not reproduced: onfocus -->
                </div>
                <div>
                  <button type="submit" [disabled]="submitting()">Search For Settle </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ScanBillByBarcodeScannerComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    barcodeIdLong: [0],
  });


  protected searchController: { barcodeIdLong: number | null } = { barcodeIdLong: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-cashier-scan-bill-by-barcode-scanner-xhtml');
    this.searchControllerApi.getBarcodeIdLong().subscribe({
      next: (value) => { this.searchController.barcodeIdLong = value; /* TODO(read): scalar_control_not_proven: searchController.barcodeIdLong */ },
      error: (error: unknown) => { console.error('searchController.barcodeIdLong', error); },
    });
  }

  protected settleBillByBarcode(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: searchController.settleBillByBarcode
    // business logic not yet extracted for settleBillByBarcode — see eir::uir's module docs
    console.warn("settleBillByBarcode: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/cashier/scan_bill_by_barcode_scanner.xhtml)
    this.submitting.set(false);
  }
}
