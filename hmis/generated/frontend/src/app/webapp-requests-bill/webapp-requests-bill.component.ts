import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-webapp-requests-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Reprint</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid alignTop">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        <!-- TODO(widget): ui:repeat bound to billSearch.bill not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to billSearch.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billPackageController.bills not emitted: endpoint_not_available -->
                        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to billSearch.bills not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to billSearch.bills not emitted: endpoint_not_available -->
                      </div>
                    </div>
                  </td>
                  <td class="ui-panelgrid-cell">
                    <table class="ui-panelgrid alignTop">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell">
                            <div class="ui-panel">
                              <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Detail</span></div>
                              <div class="ui-panel-content">
                                <table class="ui-panelgrid">
                                  <tbody>
                                    <tr>
                                      <td class="ui-panelgrid-cell"><label>Patient ​Name:</label></td>
                                      <td class="ui-panelgrid-cell"><!-- TODO(ui_text): output_label_text_not_carried --></td>
                                    </tr>
                                    <tr>
                                      <td class="ui-panelgrid-cell"><label>Age</label></td>
                                      <td class="ui-panelgrid-cell">
                                        <span>{{ displayValues.age }}</span>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td class="ui-panelgrid-cell"><label>Sex </label></td>
                                      <td class="ui-panelgrid-cell">
                                        <span>{{ displayValues.sex }}</span>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td class="ui-panelgrid-cell"><label>Phone </label></td>
                                      <td class="ui-panelgrid-cell">
                                        <span>{{ displayValues.phone }}</span>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell">
                            <div class="ui-panel">
                              <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Detail</span></div>
                              <div class="ui-panel-content">
                                <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                                <label>Bill No :</label>
                                <span>{{ displayValues.deptId }}</span>
                                <label>Payment Type : </label>
                                <span>{{ displayValues.paymentMethod }}</span>
                                <label> : </label>
                                <span>{{ displayValues.chequeRefNo }}</span>
                                <label>Total :</label>
                                <span>{{ displayValues.total }}</span>
                                <label>Discount :</label>
                                <span>{{ displayValues.discount }}</span>
                                <label>Net Total :</label>
                                <span>{{ displayValues.netTotal }}</span>
                                <hr class="ui-separator">
                                <hr class="ui-separator">
                                <label>Credit Company :</label>
                                <!-- TODO(widget): p:autoComplete bound to creditCompany not emitted: entity_converter_not_proven:force_selection_absent (rendered) -->
                                <span>{{ displayValues.name }}</span>
                                <label>Referred By :</label>
                                <span>{{ displayValues.nameWithTitle }}</span>
                                <label>Referring Institution :</label>
                                <span>{{ displayValues.name }}</span>
                                <label>ID :</label>
                                <span>{{ displayValues.id }}</span>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell">
                            <div class="ui-panel">
                              <div class="ui-panel-titlebar"><span class="ui-panel-title">Bill Item Detail</span></div>
                              <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to billSearch.billFees2 not emitted: table_attributes_unsupported (ajax, editable) -->
                              </div>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;billSearch.onEdit&#125;) bound to billSearch.billFees2: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;billSearch.onEdit&#125;) bound to billSearch.billFees2: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappRequestsBillComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { age: string; sex: unknown; phone: string; deptId: string; paymentMethod: unknown; chequeRefNo: string; total: number; discount: number; netTotal: number; name: string; nameWithTitle: string; id: number } = { age: '', sex: null, phone: '', deptId: '', paymentMethod: null, chequeRefNo: '', total: 0, discount: 0, netTotal: 0, name: '', nameWithTitle: '', id: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/requests/bill.xhtml@2022)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/requests/bill.xhtml@3070)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/requests/bill.xhtml@4245)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/requests/bill.xhtml@5091)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/requests/bill.xhtml@6451)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/requests/bill.xhtml@8065)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/requests/bill.xhtml@9913)
}
