import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ItemControllerApi } from '../api/item-controller.api';
import { ItemControllerMachineTestsView } from '../api/models';

@Component({
  selector: 'app-analyzer-test',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="machine" formControlName="machine">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <button type="button" (click)="fillMachineTests()" [disabled]="submitting()">List Analyzer Tests</button>
      <dialog id="dlg_dlg">
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="createOrUpdateTest()" [disabled]="submitting()">Save</button>
            <table>
              <tbody>
                <tr>
                  <td><label>Code</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="code" type="text" formControlName="code" />
                  </td>
                </tr>
                <tr>
                  <td><label>Code System</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="codeSystem" type="text" formControlName="codeSystem" />
                  </td>
                </tr>
                <tr>
                  <td><label>Name</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="name" type="text" formControlName="name" />
                  </td>
                </tr>
                <tr>
                  <td><label>Description</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <textarea id="descreption" formControlName="descreption"></textarea>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <button type="button" (click)="hide_dlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <button type="button" class="linkButton" (click)="toCreateNewTest()" [disabled]="submitting()">Add</button>
      <button type="button" class="linkButton" (click)="removeTest()" [disabled]="submitting()">Remove</button>
      <!-- TODO(widget): p:dataTable bound to itemController.machineTests not emitted: table_attributes_unsupported (ajax, column:sortBy, selection, selectionMode) -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg&#39;).hide(); process=&#64;this test update=tbl) bound to itemController.createOrUpdateTest: ajax_process_search_expression:&#64;this test -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlg&#39;).show() process=&#64;this update=dlg) bound to offset:3170: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to itemController.machineTests: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to itemController.machineTests: ajax_owner_not_emitted -->
    </form>
  `,
})
export class AnalyzerTestComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    machine: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    code: [''],
    codeSystem: [''],
    name: [''],
    descreption: [''],
  });


  protected itemController: { machineTests: ItemControllerMachineTestsView[] } = { machineTests: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.itemControllerApi.getMachineTests().subscribe({
      next: (value) => { this.itemController.machineTests = value;  },
      error: (error: unknown) => { console.error('itemController.machineTests', error); },
    });
  }

  protected fillMachineTests(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: itemController.fillMachineTests
    // business logic not yet extracted for fillMachineTests — see eir::uir's module docs
    console.warn("fillMachineTests: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createOrUpdateTest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_search_expression:@this test: itemController.createOrUpdateTest
    // business logic not yet extracted for createOrUpdateTest — see eir::uir's module docs
    console.warn("createOrUpdateTest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected toCreateNewTest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.toCreateNewTest().subscribe({
      next: () => {
        this.show_dlg();
        this.reload_dlg();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('toCreateNewTest', error);
        this.submitting.set(false);
      },
    });
  }

  protected removeTest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.itemControllerApi.removeTest().subscribe({
      next: () => {
        this.show_dlg();
        this.reload_dlg();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('removeTest', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_dlg(): void {
  }

  protected show_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlg(): void {
    (document.getElementById('dlg_dlg') as HTMLDialogElement | null)?.close();
  }
}
