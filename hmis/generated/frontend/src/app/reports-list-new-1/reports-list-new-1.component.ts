import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reports-list-new-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): head_not_carried:link -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): static_attribute_not_carried:not_listed -->
      <div class="container">
        <div class="inner_wrap">
          <div class="form-horizontal">
            <div class="section_top">
              <h3>Details</h3>
              <div class="form-group">
                <label class="col-sm-2 control-label">Name</label>
                <div class="col-sm-10"><!-- TODO(ui_text): output_label_text_not_carried --></div>
              </div>
              <div class="form-group">
                <label class="col-sm-2 control-label">Age</label>
                <div class="col-sm-10"><!-- TODO(ui_text): output_label_text_not_carried --></div>
              </div>
              <div class="form-group">
                <label class="col-sm-2 control-label">Gender</label>
                <div class="col-sm-10"><!-- TODO(ui_text): output_label_text_not_carried --></div>
              </div>
              <div class="form-group">
                <label class="col-sm-2 control-label">Bill No</label>
                <div class="col-sm-10"><!-- TODO(ui_text): output_label_text_not_carried --></div>
              </div>
            </div>
            <div class="section_bottom">
              <h3>Reports</h3>
              <div class="table-responsive">
                <table class="table">
                  <thead>
                    <th width="100 %">
                      <p>Investigation</p>
                    </th>
                  </thead>
      <!-- TODO(widget): ui:repeat bound to searchController.userPatientInvestigations not emitted: endpoint_not_available -->
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" routerLink="/reports-customer-view-new-1">reports-customer-view-new-1</button>
    </form>
  `,
})
export class ReportsListNew1Component {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
