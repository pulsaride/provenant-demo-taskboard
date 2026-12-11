import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OpdBillControllerApi } from '../api/opd-bill-controller.api';

@Component({
  selector: 'app-tmp-test',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <div>
        <!-- TODO(ui_text): command_text_not_carried -->
        <br>
        <label>ENter your name</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comment" type="text" formControlName="comment" />
        <!-- TODO(ui_text): command_text_not_carried -->
        <br>
        <!-- TODO(ui_text): html_element_not_carried:button -->
      </div>
      <button type="button" routerLink="/main-webapp-index">main-webapp-index</button>
      <button type="button" routerLink="/webapp-home">webapp-home</button>
    </form>
  `,
})
export class TmpTestComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected opdBillController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly opdBillControllerApi: OpdBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.opdBillControllerApi.getComment().subscribe({
      next: (value) => { this.opdBillController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('opdBillController.comment', error); },
    });
  }
}
