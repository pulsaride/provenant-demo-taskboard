import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-indexweb',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): html_element_not_carried:svg -->
      <nav class="py-2 bg-light border-bottom">
        <div class="container d-flex flex-wrap">
          <ul class="nav me-auto">
            <li class="nav-item"><!-- TODO(ui_text): anchor_not_carried:attribute_not_listed --></li>
            <li class="nav-item"><a class="nav-link link-dark px-2" href="#" (click)="$event.preventDefault()">Channel Your Doctor</a></li>
            <li class="nav-item"><a class="nav-link link-dark px-2" href="#" (click)="$event.preventDefault()">View my reports</a></li>
            <li class="nav-item"><a class="nav-link link-dark px-2" href="#" (click)="$event.preventDefault()">Our Services</a></li>
            <li class="nav-item"><a class="nav-link link-dark px-2" href="#" (click)="$event.preventDefault()">About us</a></li>
            <li class="nav-item"><a class="nav-link link-dark px-2" href="#" (click)="$event.preventDefault()">Contact us</a></li>
          </ul>
          <ul class="nav">
            <li class="nav-item"><!-- TODO(ui_text): command_text_not_carried --></li>
            <li class="nav-item"><a class="nav-link link-dark px-2" href="#" (click)="$event.preventDefault()">Sign up</a></li>
          </ul>
        </div>
      </nav>
      <header class="py-3 mb-4 border-bottom">
        <div class="container d-flex flex-wrap justify-content-center"><!-- TODO(ui_text): anchor_not_carried:href_not_in_context --></div>
      </header>
      <button type="button" routerLink="/index1">index1</button>
    </form>
  `,
})
export class IndexwebComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
