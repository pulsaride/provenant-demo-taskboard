import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reports-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:title -->
      <div id="background">
        <div id="page">
          <div id="header" style="float: right"><span id="infos"><!-- TODO(ui_text): command_text_not_carried --> | <!-- TODO(ui_text): command_text_not_carried --></span><!-- TODO(ui_text): anchor_not_carried:attribute_not_listed --></div>
          <div id="contents">
            <div id="main">
              <div>
                <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): ui:repeat bound to searchController.userPatientInvestigations not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
          <div id="footer">
            <div id="description">
              <div><span><a href="http://www.lakmedi.com">Copyright © 2012 Lakmedipro Pvt Ltd. All rights reserved</a></span></div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" routerLink="/main-webapp-index">main-webapp-index</button>
      <button type="button" routerLink="/reports-customer-view">reports-customer-view</button>
    </form>
  `,
})
export class ReportsListComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
