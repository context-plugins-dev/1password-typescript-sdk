import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Accounts } from "./resources/accounts.js";
import { Activity } from "./resources/activity.js";
import { Applications } from "./resources/applications.js";
import { AuditEvents } from "./resources/audit-events.js";
import { AuditLog } from "./resources/audit-log.js";
import { Authentication } from "./resources/authentication.js";
import { Contracts } from "./resources/contracts.js";
import { Devices } from "./resources/devices.js";
import { Files } from "./resources/files.js";
import { Health } from "./resources/health.js";
import { Introspection } from "./resources/introspection.js";
import { ItemUsages } from "./resources/item-usages.js";
import { Items } from "./resources/items.js";
import { Metrics } from "./resources/metrics.js";
import { People } from "./resources/people.js";
import { Scim } from "./resources/scim.js";
import { SignInAttempts } from "./resources/sign-in-attempts.js";
import { Teams } from "./resources/teams.js";
import { Vaults } from "./resources/vaults.js";
import { Workflows } from "./resources/workflows.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * The 1Password Partnership API enables partners to manage the provisioning and deprovisioning of
 * third-party partner billing accounts for customers. Partners can create billing accounts,
 * retrieve account details, update account expiration dates, and delete accounts. The API supports
 * partner billing accounts for 1Password individual and family accounts. Team and business accounts
 * are not supported through this API.
 */
export class Password1Client {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accounts?: Accounts;
  #activity?: Activity;
  #applications?: Applications;
  #auditEvents?: AuditEvents;
  #auditLog?: AuditLog;
  #authentication?: Authentication;
  #contracts?: Contracts;
  #devices?: Devices;
  #files?: Files;
  #health?: Health;
  #introspection?: Introspection;
  #itemUsages?: ItemUsages;
  #items?: Items;
  #metrics?: Metrics;
  #people?: People;
  #scim?: Scim;
  #signInAttempts?: SignInAttempts;
  #teams?: Teams;
  #vaults?: Vaults;
  #workflows?: Workflows;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "PASSWORD1_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "Password1Client/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options, this.#servers, this.#rawClient);
  }

  /**
   * Operations for managing partner billing accounts for customers, including creating, retrieving,
   * updating, and deleting billing accounts.
   */
  get accounts(): Accounts {
    return (this.#accounts ??= new Accounts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for listing API requests made to the Connect server.
   */
  get activity(): Activity {
    return (this.#activity ??= new Activity(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * List, search and manage applications, and list the accounts (users) on an application.
   */
  get applications(): Applications {
    return (this.#applications ??= new Applications(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Retrieve information about actions performed by team members within a 1Password account,
   * including when an action was performed and by whom, along with details about the type and
   * object of the action.
   */
  get auditEvents(): AuditEvents {
    return (this.#auditEvents ??= new AuditEvents(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Read your organization's audit log: a continuous, filterable stream of events.
   */
  get auditLog(): AuditLog {
    return (this.#auditLog ??= new AuditLog(this.#rawClient, this.#servers));
  }

  /**
   * Obtain an OAuth 2.0 access token. Use the Client Credentials flow for machine-to-machine
   * access, or the Authorization Code flow to act on behalf of a user.
   */
  get authentication(): Authentication {
    return (this.#authentication ??= new Authentication(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * List and manage contracts.
   */
  get contracts(): Contracts {
    return (this.#contracts ??= new Contracts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * List and manage devices. The endpoints live under `/api/assets`.
   */
  get devices(): Devices {
    return (this.#devices ??= new Devices(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for listing and retrieving files attached to items.
   */
  get files(): Files {
    return (this.#files ??= new Files(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for checking the health and status of the Connect server.
   */
  get health(): Health {
    return (this.#health ??= new Health(this.#rawClient, this.#servers));
  }

  /**
   * Retrieve information about the authentication token being used, including its features and
   * permissions.
   */
  get introspection(): Introspection {
    return (this.#introspection ??= new Introspection(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Retrieve information about items in shared vaults that have been modified, accessed, or used,
   * including the user who accessed the item, when it was accessed, and the vault where the item is
   * stored.
   */
  get itemUsages(): ItemUsages {
    return (this.#itemUsages ??= new ItemUsages(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for creating, reading, updating, and deleting items within vaults.
   */
  get items(): Items {
    return (this.#items ??= new Items(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for retrieving Prometheus-style metrics from the Connect server.
   */
  get metrics(): Metrics {
    return (this.#metrics ??= new Metrics(this.#rawClient, this.#servers));
  }

  /**
   * List, search and manage the people in your organization.
   */
  get people(): People {
    return (this.#people ??= new People(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Provision and manage users via the SCIM 2.0 protocol (RFC 7644). These endpoints follow the
   * SCIM standard rather than the conventions used by the rest of the SaaS Manager API: they use
   * `startIndex`/`count` paging, return a SCIM `ListResponse` envelope, identify schemas with
   * `urn:` URIs, and exchange `application/scim+json`. The `ResourceTypes` endpoints support SCIM
   * discovery (RFC 7643).
   */
  get scim(): Scim {
    return (this.#scim ??= new Scim(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Retrieve information about sign-in attempts to 1Password accounts, including the name and IP
   * address of the user who attempted to sign in, when the attempt was made, and for failed
   * attempts the cause of failure.
   */
  get signInAttempts(): SignInAttempts {
    return (this.#signInAttempts ??= new SignInAttempts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * List and manage teams and the team hierarchy.
   */
  get teams(): Teams {
    return (this.#teams ??= new Teams(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for listing and retrieving vaults available to the Connect server.
   */
  get vaults(): Vaults {
    return (this.#vaults ??= new Vaults(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * List workflows (with their triggers and steps), list their runs, and fire signals on steps that
   * are waiting for input.
   */
  get workflows(): Workflows {
    return (this.#workflows ??= new Workflows(this.#rawClient, this.#servers, this.#auth));
  }
}
