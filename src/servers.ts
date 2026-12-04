import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  default1PasswordConnectServerActivityApi: (subPath: string) => UrlTemplate;
  defaultSaaSManagerApplicationsApi: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  default1PasswordEventsAuditEventsApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://billing.b5test.eu/api/v1")) },
  default1PasswordConnectServerActivityApi: {
    baseUrl: s.of(s.defaulted(s.string(), "http://localhost:8080")),
  },
  defaultSaaSManagerApplicationsApi: { baseUrl: s.of(s.defaulted(s.string(), "https://app.trelica.com")) },
  secondary: { baseUrl: s.of(s.defaulted(s.string(), "https://eu.trelica.com")) },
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
    secondary: resolveBaseUrl(secondaryServer(options)),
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
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    default1PasswordEventsAuditEventsApi: (subPath) => ({
      baseUrl: base.default1PasswordEventsAuditEventsApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
}

function default1PasswordConnectServerActivityApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default1PasswordConnectServerActivityApi.baseUrl.decode(
      options.serverOptions?.default1PasswordConnectServerActivityApi?.baseUrl,
    ),
  };
}

function defaultSaaSManagerApplicationsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultSaaSManagerApplicationsApi.baseUrl.decode(
      options.serverOptions?.defaultSaaSManagerApplicationsApi?.baseUrl,
    ),
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl) };
}

function default1PasswordEventsAuditEventsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default1PasswordEventsAuditEventsApi.baseUrl.decode(
      options.serverOptions?.default1PasswordEventsAuditEventsApi?.baseUrl,
    ),
  };
}
