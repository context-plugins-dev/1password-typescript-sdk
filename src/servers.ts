import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { ConfigurationError } from "./core/errors.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export const ServerEnvironment = {
  Production: "production",
  Environment2: "environment2",
} as const;
export type ServerEnvironment = (typeof ServerEnvironment)[keyof typeof ServerEnvironment];

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  default1PasswordConnectServerActivityApi: (subPath: string) => UrlTemplate;
  defaultSaaSManagerApplicationsApi: (subPath: string) => UrlTemplate;
  default1PasswordEventsAuditEventsApi: (subPath: string) => UrlTemplate;
};

const productionSchemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://billing.b5test.eu/api/v1")) },
  default1PasswordConnectServerActivityApi: {
    baseUrl: s.of(s.defaulted(s.string(), "http://localhost:8080")),
  },
  defaultSaaSManagerApplicationsApi: { baseUrl: s.of(s.defaulted(s.string(), "https://app.trelica.com")) },
  default1PasswordEventsAuditEventsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://events.1password.com")),
  },
};

const environment2Schemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://billing.b5test.eu/api/v1")) },
  default1PasswordConnectServerActivityApi: {
    baseUrl: s.of(s.defaulted(s.string(), "http://localhost:8080")),
  },
  defaultSaaSManagerApplicationsApi: { baseUrl: s.of(s.defaulted(s.string(), "https://eu.trelica.com")) },
  default1PasswordEventsAuditEventsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://events.1password.com")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    default1PasswordConnectServerActivityApi: resolveBaseUrl(
      default1PasswordConnectServerActivityApiServer(options),
    ),
    defaultSaaSManagerApplicationsApi: resolveBaseUrl(defaultSaaSManagerApplicationsApiServer(options)),
    default1PasswordEventsAuditEventsApi: resolveBaseUrl(default1PasswordEventsAuditEventsApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    default1PasswordConnectServerActivityApi: (subPath) => ({
      baseUrl: base.default1PasswordConnectServerActivityApi,
      subPath,
    }),
    defaultSaaSManagerApplicationsApi: (subPath) => ({
      baseUrl: base.defaultSaaSManagerApplicationsApi,
      subPath,
    }),
    default1PasswordEventsAuditEventsApi: (subPath) => ({
      baseUrl: base.default1PasswordEventsAuditEventsApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  const environment = options.serverEnvironment;
  switch (environment) {
    case ServerEnvironment.Production:
    case undefined:
      return { baseUrl: productionSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
    case ServerEnvironment.Environment2:
      return { baseUrl: environment2Schemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
    default:
      unknownEnvironment(environment);
  }
}

function default1PasswordConnectServerActivityApiServer(options: ClientOptions): ServerBase {
  const environment = options.serverEnvironment;
  switch (environment) {
    case ServerEnvironment.Production:
    case undefined:
      return {
        baseUrl: productionSchemas.default1PasswordConnectServerActivityApi.baseUrl.decode(
          options.serverOptions?.default1PasswordConnectServerActivityApi?.baseUrl,
        ),
      };
    case ServerEnvironment.Environment2:
      return {
        baseUrl: environment2Schemas.default1PasswordConnectServerActivityApi.baseUrl.decode(
          options.serverOptions?.default1PasswordConnectServerActivityApi?.baseUrl,
        ),
      };
    default:
      unknownEnvironment(environment);
  }
}

function defaultSaaSManagerApplicationsApiServer(options: ClientOptions): ServerBase {
  const environment = options.serverEnvironment;
  switch (environment) {
    case ServerEnvironment.Production:
    case undefined:
      return {
        baseUrl: productionSchemas.defaultSaaSManagerApplicationsApi.baseUrl.decode(
          options.serverOptions?.defaultSaaSManagerApplicationsApi?.baseUrl,
        ),
      };
    case ServerEnvironment.Environment2:
      return {
        baseUrl: environment2Schemas.defaultSaaSManagerApplicationsApi.baseUrl.decode(
          options.serverOptions?.defaultSaaSManagerApplicationsApi?.baseUrl,
        ),
      };
    default:
      unknownEnvironment(environment);
  }
}

function default1PasswordEventsAuditEventsApiServer(options: ClientOptions): ServerBase {
  const environment = options.serverEnvironment;
  switch (environment) {
    case ServerEnvironment.Production:
    case undefined:
      return {
        baseUrl: productionSchemas.default1PasswordEventsAuditEventsApi.baseUrl.decode(
          options.serverOptions?.default1PasswordEventsAuditEventsApi?.baseUrl,
        ),
      };
    case ServerEnvironment.Environment2:
      return {
        baseUrl: environment2Schemas.default1PasswordEventsAuditEventsApi.baseUrl.decode(
          options.serverOptions?.default1PasswordEventsAuditEventsApi?.baseUrl,
        ),
      };
    default:
      unknownEnvironment(environment);
  }
}

function unknownEnvironment(environment: never): never {
  throw new ConfigurationError(`Unknown server environment: ${String(environment)}`);
}
