import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import {
  basicAuthCredentialsFromEnvironment,
  oauth2ClientCredentialsFromEnvironment,
} from "./core/auth/credentials.js";
import { oauth2RefreshableScheme, oauth2Scheme, type ScopedAuthScheme } from "./core/auth/oauth2-schemes.js";
import {
  oauth2AuthorizationCodeStrategy,
  oauth2ClientCredentialsStrategy,
} from "./core/auth/oauth2-strategies.js";
import { basicAuth, bearerAuth } from "./core/auth/schemes.js";
import type { RawClient } from "./core/raw-client.js";
import { environmentVariable } from "./core/runtime-environment.js";
import type { Servers } from "./servers.js";

export type AuthSchemes = {
  readonly bearerAuth: AuthScheme;
  readonly bearerAuth1PasswordConnectServerActivityApi: AuthScheme;
  readonly oauth2AuthorizationCode: AuthScheme;
  readonly oauth2ClientCredentials: ScopedAuthScheme;
  readonly clientBasicAuth: AuthScheme;
};

export function buildAuthSchemes(
  options: ClientOptions,
  servers: Servers,
  rawClient: RawClient,
): AuthSchemes {
  return {
    bearerAuth: bearerAuth("bearerAuth", options.bearerAuth ?? environmentVariable("PASSWORD1_BEARER_AUTH")),
    bearerAuth1PasswordConnectServerActivityApi: bearerAuth(
      "bearerAuth1PasswordConnectServerActivityApi",
      options.bearerAuth1PasswordConnectServerActivityApi ??
        environmentVariable("PASSWORD1_BEARER_AUTH1_PASSWORD_CONNECT_SERVER_ACTIVITY_API"),
    ),
    oauth2AuthorizationCode: oauth2RefreshableScheme(
      "oauth2AuthorizationCode",
      options.oauth2AuthorizationCode,
      options.oauth2AuthorizationCodeStrategy ??
        oauth2AuthorizationCodeStrategy({
          authorizationUrl: servers.defaultSaaSManagerApplicationsApi("/connect/authorize"),
          tokenUrl: servers.defaultSaaSManagerApplicationsApi("/connect/token"),
          rawClient,
          placement: "header",
        }),
      "Apps.Read Apps.Users.Read Apps.Write Assets.Read Assets.Write AuditLog.Read Contracts.Read Contracts.Write People.Read People.Write Users.Read Users.Write Workflows.Read Workflows.Runs.Read Workflows.Runs.Execute Workflows.Runs.ReadSecrets offline_access",
    ),
    oauth2ClientCredentials: oauth2Scheme(
      "oauth2ClientCredentials",
      options.oauth2ClientCredentials ??
        oauth2ClientCredentialsFromEnvironment({
          clientId: "PASSWORD1_OAUTH2_CLIENT_CREDENTIALS_CLIENT_ID",
          clientSecret: "PASSWORD1_OAUTH2_CLIENT_CREDENTIALS_CLIENT_SECRET",
          scope: "PASSWORD1_OAUTH2_CLIENT_CREDENTIALS_SCOPE",
        }),
      options.oauth2ClientCredentialsStrategy ??
        oauth2ClientCredentialsStrategy({
          tokenUrl: servers.defaultSaaSManagerApplicationsApi("/connect/token"),
          rawClient,
          placement: "header",
        }),
    ),
    clientBasicAuth: basicAuth(
      "clientBasicAuth",
      options.clientBasicAuth ??
        basicAuthCredentialsFromEnvironment({
          username: "PASSWORD1_CLIENT_BASIC_AUTH_USERNAME",
          password: "PASSWORD1_CLIENT_BASIC_AUTH_PASSWORD",
        }),
    ),
  };
}
