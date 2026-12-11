import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-webapp-reports',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:title -->
      <div id="background">
        <div id="page">
          <div id="header" style="float: right"><span id="infos"><!-- TODO(ui_text): command_text_not_carried --> | <!-- TODO(ui_text): command_text_not_carried --></span></div>
          <div id="contents">
            <div id="main">
              <div style="position: absolute; top: 25%; left: 35%">
                <div class="ui-panel" style="height: 50%; width: 100%">
                  <div class="ui-panel-content">
                    <label>Fill the Details and click the button to view your reports</label>
                    <table>
                      <tbody>
                        <tr>
                          <td><label>Bill Number</label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="billNo" type="text" formControlName="billNo" />
                          </td>
                        </tr>
                        <tr>
                          <td><label>Phone Number</label></td>
                          <td>
                            <!-- TODO(ui_text): label_not_extracted -->
                            <input id="phoneNo" type="text" formControlName="phoneNo" />
                            <!-- TODO(widget-attributes): attributes bound to phoneNo not reproduced: autocomplete, maxlength -->
                          </td>
                        </tr>
                        <tr>
                          <td></td>
                          <td><!-- TODO(ui_text): command_text_not_carried --></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div id="footer" align="center" style="position: absolute; top: 80%">
            <div id="description">
              <div><span><a href="http://www.lakmedi.com">Copyright © 2012 Lakmedipro Pvt Ltd. All rights reserved</a></span></div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" routerLink="/main-webapp-index" [queryParams]="conversation.carried()">main-webapp-index</button>
    </form>
  `,
})
export class WebappReportsComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    billNo: [''],
    phoneNo: [''],
  });


  protected sessionController: { billNo: string | null; phoneNo: string | null } = { billNo: null, phoneNo: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.sessionControllerApi.getBillNo().subscribe({
      next: (value) => { this.sessionController.billNo = value; if (value != null) { this.form.patchValue({ billNo: value }); } },
      error: (error: unknown) => { console.error('sessionController.billNo', error); },
    });
    this.sessionControllerApi.getPhoneNo().subscribe({
      next: (value) => { this.sessionController.phoneNo = value; if (value != null) { this.form.patchValue({ phoneNo: value }); } },
      error: (error: unknown) => { console.error('sessionController.phoneNo', error); },
    });
  }
}
