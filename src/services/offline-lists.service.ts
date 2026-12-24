import { RequiredScopes } from '@kaelteflow/shared';

/**
 * List of master data the apps can keep on the device completely, for working offline. The user chooses the lists in the
 * settings, the administration can have them loaded again. Loading, encryption and permissions are done by the core.
 *
 * Modules provide theirs with `offlineLists` in `IFrontendModule`:
 *
 * ```ts
 * offlineLists: [{
 *   id: 'tools', label: 'Werkzeuge', icon: 'fa-screwdriver-wrench', scopes: ToolPoolScope.GET_TOOLS,
 *   collections: [{ endpoint: 'v1/m/toolpool', references: { tools: 'v1/m/toolpool' } }],
 * }]
 * ```
 * The pages of the module don't change: they keep asking the `DATA_PROVIDER` with the same addresses.
 */
export interface IOfflineList {
  /** Unique within the module */
  id: string;
  label: string;
  description?: string;
  /** Font Awesome icon, e.g. `fa-toolbox` */
  icon?: string;
  /** One of these permissions is needed (the server checks it again) */
  scopes?: RequiredScopes;
  collections?: IOfflineCollection[];
  /** Addresses that are loaded as a whole and only answered exactly like this (no pages, no search) */
  responses?: string[];
}

/** Search results as `ISearchResponse`: entries with `_id`, loaded with `page` / `limit` (100) in a fixed order. */
export interface IOfflineCollection {
  /** Address of the list, single entries are read from `<endpoint>/{0}`. Modules: only below `v1/m/<module id>` */
  endpoint: string;
  /**
   * Further entries of the answer: name in `entities` → address of the collection they belong to.
   * Customers, objects, systems and users are always known.
   */
  references?: Record<string, string>;
  /**
   * Whether an entry belongs to a request (search, filter …). Default: `q` is searched in all texts, `filter` compares
   * `status`, all other parameters compare the field with the same name.
   */
  matches?(entry: any, query: Record<string, unknown>): boolean;
  /** Order of the list, default by name */
  compare?(a: any, b: any): number;
  /** Parameters that can only be answered by the server: offline there is a message instead of a wrong result */
  onlineParams?: string[];
}
