import {RequiredScopes} from "@kaelteflow/shared";
import {InjectionToken, Signal} from "@angular/core";


export interface INavigationRoute {
    name: string;
    icon?: string;
    path?: string;
    permission?: RequiredScopes;
    position?: INavigationPosition;
    children?: INavigationRoute[];
}

export interface INavigationPosition {
    position: "after" | "before";
    target: string;
}

export const NAVIGATION_ITEMS = new InjectionToken<Signal<INavigationRoute[]>>("NAVIGATION_ITEMS");