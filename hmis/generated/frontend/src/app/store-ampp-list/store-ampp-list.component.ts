import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { StoreAmppControllerApi } from '../api/store-ampp-controller.api';
import { StoreAmppControllerStoreAmppListDtosView } from '../api/models';

@Component({
  selector: 'app-store-ampp-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <div class="ui-growl ui-widget" id="msg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="setFilterToActive()" [disabled]="submitting()">Active</button>
      <button type="button" (click)="setFilterToInactive()" [disabled]="submitting()">Inactive</button>
      <button type="button" (click)="setFilterToAll()" [disabled]="submitting()">All</button>
      <!-- TODO(widget): p:dataTable bound to storeAmppController.storeAmppListDtos not emitted: table_attributes_unsupported (column:exportValue, column:sortBy) -->
      <button type="button" routerLink="/store-ampp">store-ampp</button>
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblList filterStatusLabel) bound to storeAmppController.setFilterToActive: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblList filterStatusLabel) bound to storeAmppController.setFilterToInactive: ajax_update_target_static:filterStatusLabel -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=tblList filterStatusLabel) bound to storeAmppController.setFilterToAll: ajax_update_target_static:filterStatusLabel -->
    </form>
  `,
})
export class StoreAmppListComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected storeAmppController: { storeAmppListDtos: StoreAmppControllerStoreAmppListDtosView[] } = { storeAmppListDtos: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    private readonly storeAmppControllerApi: StoreAmppControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.storeAmppControllerApi.getStoreAmppListDtos().subscribe({
      next: (value) => { this.storeAmppController.storeAmppListDtos = value;  },
      error: (error: unknown) => { console.error('storeAmppController.storeAmppListDtos', error); },
    });
  }

  protected setFilterToActive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeAmppControllerApi.setFilterToActive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_tblList();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToActive', error);
        this.submitting.set(false);
      },
    });
  }

  protected setFilterToInactive(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeAmppControllerApi.setFilterToInactive().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_tblList();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToInactive', error);
        this.submitting.set(false);
      },
    });
  }

  protected setFilterToAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeAmppControllerApi.setFilterToAll().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_tblList();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('setFilterToAll', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_tblList(): void {
    this.storeAmppControllerApi.getStoreAmppListDtos().subscribe({
      next: (value) => { this.storeAmppController.storeAmppListDtos = value;  },
      error: (error: unknown) => { console.error('storeAmppController.storeAmppListDtos', error); },
    });
  }
}
