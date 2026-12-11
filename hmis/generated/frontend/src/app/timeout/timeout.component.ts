import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-timeout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <div class="d-flex justify-content-center align-items-center text-center mt-5">
        <div class="card w-75 h-50 shadow">
          <div class="card-body">
            <div class="my-5"><!-- TODO(ui_text): image_not_carried:src_not_proven --></div>
            <h2 class="mb-4 text-danger">We&#39;re sorry, but your session has timed out</h2>
            <h5 class="m-2"> For security reasons, your session was automatically terminated due to inactivity. To ensure the safety of your account and data, it is necessary to log in again. </h5>
            <div class="d-flex justify-content-center align-items-center m-4"><!-- TODO(ui_text): command_text_not_carried --></div>
          </div>
        </div>
      </div>
      <button type="button" routerLink="/main-webapp-index">main-webapp-index</button>
    </form>
  `,
})
export class TimeoutComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
