import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { WebUserControllerApi } from '../api/web-user-controller.api';

@Component({
  selector: 'app-webapp-dev-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): layout_incomplete_row -->
      <label>Search Users</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="selectText" type="text" formControlName="selectText" />
      <!-- TODO(widget-attributes): attributes bound to selectText not reproduced: autocomplete -->
      <!-- TODO(ui_text): command_text_not_carried -->
      <table class="alignTop">
        <tbody>
          <tr>
            <td>
              <table>
                <!-- TODO(ui_text): layout_id_not_carried -->
                <tbody>
                  <tr>
                    <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  </tr>
                  <tr>
                    <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  </tr>
                  <tr>
                    <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  </tr>
                  <tr>
                    <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  </tr>
                </tbody>
              </table>
            </td>
            <td>
      <!-- TODO(widget): p:dataTable bound to webUserController.selectedItems not emitted: table_attributes_unsupported (ajax, paginator, selection, selectionMode) -->
            </td>
          </tr>
        </tbody>
      </table>
      <button type="button" routerLink="/depts">depts</button>
      <button type="button" routerLink="/password">password</button>
      <button type="button" routerLink="/pri">pri</button>
      <!-- TODO(f:ajax event=keyup listener=#&#123;webUserController.createTable()&#125; process=txtSearch update=lstSelect) bound to selectText: ajax_listener_unresolved -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to webUserController.selectedItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;actions&#39;,view).clientId&#125;) bound to webUserController.selectedItems: ajax_owner_not_emitted -->
    </form>
  `,
})
export class WebappDevIndexComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    selectText: [''],
  });


  protected webUserController: { selectText: string | null } = { selectText: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.webUserControllerApi.getSelectText().subscribe({
      next: (value) => { this.webUserController.selectText = value; if (value != null) { this.form.patchValue({ selectText: value }); } },
      error: (error: unknown) => { console.error('webUserController.selectText', error); },
    });
  }
}
