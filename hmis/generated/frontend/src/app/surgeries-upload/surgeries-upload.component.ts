import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DataUploadControllerApi } from '../api/data-upload-controller.api';
import { DataUploadControllerSurgeriesToSkipedView, DataUploadControllerSurgeriesView } from '../api/models';

@Component({
  selector: 'app-surgeries-upload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="uploadSurgeries()" data-legacy-body>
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
      <!-- TODO(widget): p:fileUpload bound to file not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Upload</button>
      <table>
        <tbody>
          @for (item of dataUploadController.surgeries; track $index) {
            <tr>
              <td>
                  {{ item.name }}
              </td>
              <td>
                  {{ item.institution?.name }}
              </td>
              <td>
                  {{ item.department?.name }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <table>
        <tbody>
          @for (item of dataUploadController.surgeriesToSkiped; track $index) {
            <tr>
              <td>
                  {{ item.name }}
              </td>
              <td>
                  <!-- TODO(ui_text): cell_value_type_not_proven:Double -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class SurgeriesUploadComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected dataUploadController: { surgeries: DataUploadControllerSurgeriesView[]; surgeriesToSkiped: DataUploadControllerSurgeriesToSkipedView[] } = { surgeries: [], surgeriesToSkiped: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly dataUploadControllerApi: DataUploadControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.dataUploadControllerApi.getSurgeries().subscribe({
      next: (value) => { this.dataUploadController.surgeries = value;  },
      error: (error: unknown) => { console.error('dataUploadController.surgeries', error); },
    });
    this.dataUploadControllerApi.getSurgeriesToSkiped().subscribe({
      next: (value) => { this.dataUploadController.surgeriesToSkiped = value;  },
      error: (error: unknown) => { console.error('dataUploadController.surgeriesToSkiped', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected uploadSurgeries(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.dataUploadControllerApi.uploadSurgeries().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('uploadSurgeries', error);
        this.submitting.set(false);
      },
    });
  }
}
