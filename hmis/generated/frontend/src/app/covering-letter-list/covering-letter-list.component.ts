import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CoveringLetterControllerApi } from '../api/covering-letter-controller.api';
import { CoveringLetterControllerSelectedLetterView } from '../api/models';

@Component({
  selector: 'app-covering-letter-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <button type="button" (click)="navigateToCoveringLetterBatch()" [disabled]="submitting()">New Covering Letter</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="searchFromDate" type="text" formControlName="searchFromDate" />
      <!-- TODO(widget-attributes): attributes bound to searchFromDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="searchToDate" type="text" formControlName="searchToDate" />
      <!-- TODO(widget-attributes): attributes bound to searchToDate not reproduced: inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="searchCreditCompany" type="text" formControlName="searchCreditCompany" />
      <!-- TODO(widget-attributes): attributes bound to searchCreditCompany not reproduced: inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="searchReferenceNo" type="text" formControlName="searchReferenceNo" class="w-100" />
      <button type="button" (click)="searchLetters()" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to coveringLetterController.letters not emitted: endpoint_not_available -->
      <dialog id="dlg_dlgCancelLetter">
        <header>Cancel Covering Letter</header>
        <span>{{ coveringLetterController.selectedLetter?.referenceNo }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="cancelComment" formControlName="cancelComment" class="w-100" rows="3"></textarea>
        <!-- TODO(widget-attributes): attributes bound to cancelComment not reproduced: validation_message:requiredMessage -->
        <button type="button" (click)="cancelSelectedLetter()" [disabled]="submitting()">Cancel Letter</button>
        <button type="button" (click)="hide_dlgCancelLetter()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton event=action process=&#64;form update=tblLetters msgClList) bound to coveringLetterController.searchLetters: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgCancelLetter&#39;).show() process=&#64;this update=:frmClCancel:pnlCancel) bound to offset:7209: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=if (args &amp;&amp; !args.validationFailed) PF(&#39;dlgCancelLetter&#39;).hide() process=&#64;form update=pnlCancel :frmClList:tblLetters :frmClList:msgClList) bound to coveringLetterController.cancelSelectedLetter: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;dlgCancelLetter&#39;).hide()) bound to offset:9842: ajax_owner_not_emitted -->
    </form>
  `,
})
export class CoveringLetterListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    searchFromDate: [null as string | null],
    searchToDate: [null as string | null],
    searchCreditCompany: [''],
    searchReferenceNo: [''],
    cancelComment: ['', [Validators.required]],
  });


  protected coveringLetterController: { searchFromDate: string | null; searchToDate: string | null; searchReferenceNo: string | null; selectedLetter: CoveringLetterControllerSelectedLetterView | null; cancelComment: string | null } = { searchFromDate: null, searchToDate: null, searchReferenceNo: null, selectedLetter: null, cancelComment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly coveringLetterControllerApi: CoveringLetterControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method reprint(path): argument binding unproven, no call emitted (source: src/main/webapp/covering_letters/covering_letter_list.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-covering-letters-covering-letter-list-xhtml');
    this.coveringLetterControllerApi.getSearchFromDate().subscribe({
      next: (value) => { this.coveringLetterController.searchFromDate = value; if (value != null) { this.form.patchValue({ searchFromDate: value }); } },
      error: (error: unknown) => { console.error('coveringLetterController.searchFromDate', error); },
    });
    this.coveringLetterControllerApi.getSearchToDate().subscribe({
      next: (value) => { this.coveringLetterController.searchToDate = value; if (value != null) { this.form.patchValue({ searchToDate: value }); } },
      error: (error: unknown) => { console.error('coveringLetterController.searchToDate', error); },
    });
    this.coveringLetterControllerApi.getSearchReferenceNo().subscribe({
      next: (value) => { this.coveringLetterController.searchReferenceNo = value; if (value != null) { this.form.patchValue({ searchReferenceNo: value }); } },
      error: (error: unknown) => { console.error('coveringLetterController.searchReferenceNo', error); },
    });
    this.coveringLetterControllerApi.getSelectedLetter().subscribe({
      next: (value) => { this.coveringLetterController.selectedLetter = value;  },
      error: (error: unknown) => { console.error('coveringLetterController.selectedLetter', error); },
    });
    this.coveringLetterControllerApi.getCancelComment().subscribe({
      next: (value) => { this.coveringLetterController.cancelComment = value; if (value != null) { this.form.patchValue({ cancelComment: value }); } },
      error: (error: unknown) => { console.error('coveringLetterController.cancelComment', error); },
    });
  }

  protected navigateToCoveringLetterBatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: coveringLetterController.navigateToCoveringLetterBatch
    // business logic not yet extracted for navigateToCoveringLetterBatch — see eir::uir's module docs
    console.warn("navigateToCoveringLetterBatch: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /covering-letter-batch; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/covering_letters/covering_letter_list.xhtml)
    this.submitting.set(false);
  }

  protected searchLetters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: coveringLetterController.searchLetters
    // business logic not yet extracted for searchLetters — see eir::uir's module docs
    console.warn("searchLetters: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelSelectedLetter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().cancelComment;
    this.coveringLetterControllerApi.cancelSelectedLetter(body).subscribe({
      next: () => {
        this.reload_pnlCancel();
        this.reload_tblLetters();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('cancelSelectedLetter', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_pnlCancel(): void {
    this.coveringLetterControllerApi.getCancelComment().subscribe({
      next: (value) => { this.coveringLetterController.cancelComment = value; if (value != null) { this.form.patchValue({ cancelComment: value }); } },
      error: (error: unknown) => { console.error('coveringLetterController.cancelComment', error); },
    });
    this.coveringLetterControllerApi.getSelectedLetter().subscribe({
      next: (value) => { this.coveringLetterController.selectedLetter = value;  },
      error: (error: unknown) => { console.error('coveringLetterController.selectedLetter', error); },
    });
  }

  private reload_tblLetters(): void {
  }

  protected show_dlgCancelLetter(): void {
    (document.getElementById('dlg_dlgCancelLetter') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgCancelLetter(): void {
    (document.getElementById('dlg_dlgCancelLetter') as HTMLDialogElement | null)?.close();
  }
}
