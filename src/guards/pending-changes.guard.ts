import {Observable} from 'rxjs';
import {InjectionToken} from "@angular/core";
import {CanDeactivateFn} from "@angular/router";

export interface IHasUnsavedChanges {
  hasUnsavedChanges(): boolean | Observable<boolean>;
}

export const HAS_UNSAVED_CHANGES = new InjectionToken<CanDeactivateFn<IHasUnsavedChanges>>('HAS_UNSAVED_CHANGES');