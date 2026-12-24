import {Type} from "@angular/core";
import {MaybeAsync, Routes} from "@angular/router";
import {INavigationRoute} from "./Navigation";
import {IOfflineList} from "../services/offline-lists.service";
import {RequiredScopes} from "@kaelteflow/shared";

export interface IFrontendModule {
    entry?: Type<unknown>
    routes?: Routes;
    navigation?: INavigationRoute[];
    /** Master data of the module the apps can keep on the device for working offline */
    offlineLists?: IOfflineList[];
    /** Own tabs on the page "Server-Einstellungen" */
    settingTabs?: IModuleSettingTab[];

    init?(context: IFrontendContext): MaybeAsync<void>;
}

/**
 * Tab of the module on the page "Server-Einstellungen", for everything that needs more than a field: lists, keys that are
 * created, downloads. Simple values belong into `IBackendModule.settings` (backend-sdk), they need no component.
 *
 * The page shows label and module name, the component has no title of its own and saves by itself. If it implements
 * `IHasUnsavedChanges` (with a boolean), leaving the page asks first.
 */
export interface IModuleSettingTab {
    /** Unique within the module */
    key: string;
    label: string;
    /** Font Awesome class */
    icon: string;
    /** Short text for the overview, also found by the search */
    description?: string;
    /** Additionally to the permission of the page (`MANAGE_SETTINGS`) */
    permission?: RequiredScopes;
    component: Type<unknown>;
}

export interface IFrontendContext {
}