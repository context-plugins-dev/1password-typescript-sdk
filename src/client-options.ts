import type {
  BasicAuthCredentials,
  OAuth2AuthorizationCodeCredentials,
  OAuth2ClientCredentials,
  SecretProvider,
} from "./core/auth/credentials.js";
import type { OAuth2RefreshableTokenStrategy, OAuth2TokenStrategy } from "./core/auth/oauth2-strategies.js";
import type { CoreClientOptions } from "./core/client-options.js";
import { ServerEnvironment } from "./servers.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * A partnership API bearer token provided by 1Password. Each request must include this token in
   * the Authorization header.
   *
   * @remarks
   * Unset, it is read from `PASSWORD1_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
  /**
   * A Connect server access token generated from 1Password. Each request must include this token in
   * the Authorization header.
   *
   * @remarks
   * Unset, it is read from `PASSWORD1_BEARER_AUTH1_PASSWORD_CONNECT_SERVER_ACTIVITY_API`.
   */
  readonly bearerAuth1PasswordConnectServerActivityApi?: SecretProvider | undefined;
  /**
   * OAuth 2.0. Obtain an access token via the Client Credentials or Authorization Code flow, then
   * send it as `Authorization: Bearer <token>`.
   *
   * @remarks
   * The one token requests every scope this grant declares unless `scope` narrows it.
   *
   * It has no environment variable.
   */
  readonly oauth2AuthorizationCode?: OAuth2AuthorizationCodeCredentials | undefined;
  readonly oauth2AuthorizationCodeStrategy?:
    | OAuth2RefreshableTokenStrategy<OAuth2AuthorizationCodeCredentials>
    | undefined;
  /**
   * OAuth 2.0. Obtain an access token via the Client Credentials or Authorization Code flow, then
   * send it as `Authorization: Bearer <token>`.
   *
   * @remarks
   * Each call requests the scopes its operation declares, and a token is cached per scope set.
   * Setting `scope` requests that one value for every call and keeps a single token.
   *
   * Unset, it is read from `PASSWORD1_OAUTH2_CLIENT_CREDENTIALS_CLIENT_ID`,
   * `PASSWORD1_OAUTH2_CLIENT_CREDENTIALS_CLIENT_SECRET` and
   * `PASSWORD1_OAUTH2_CLIENT_CREDENTIALS_SCOPE`.
   */
  readonly oauth2ClientCredentials?: OAuth2ClientCredentials | undefined;
  readonly oauth2ClientCredentialsStrategy?: OAuth2TokenStrategy<OAuth2ClientCredentials> | undefined;
  /**
   * HTTP Basic authentication: the client ID and client secret, joined with a colon and
   * Base64-encoded (RFC 7617).
   *
   * @remarks
   * Unset, it is read from `PASSWORD1_CLIENT_BASIC_AUTH_USERNAME` and
   * `PASSWORD1_CLIENT_BASIC_AUTH_PASSWORD`.
   */
  readonly clientBasicAuth?: BasicAuthCredentials | undefined;
};

type ServerOptions =
  | {
      readonly serverEnvironment?: typeof ServerEnvironment.Production;
      readonly serverOptions?: {
        /** 1Password Partnership API server. */
        default?: {
          baseUrl?: string;
        };
        /** 1Password Partnership API server. */
        default1PasswordConnectServerActivityApi?: {
          baseUrl?: string;
        };
        /** 1Password Partnership API server. */
        defaultSaaSManagerApplicationsApi?: {
          baseUrl?: string;
        };
        /** 1Password Partnership API server. */
        default1PasswordEventsAuditEventsApi?: {
          baseUrl?: string;
        };
      };
    }
  | {
      readonly serverEnvironment: typeof ServerEnvironment.Environment2;
      readonly serverOptions?: {
        /** 1Password Partnership API server. */
        default?: {
          baseUrl?: string;
        };
        /** 1Password Partnership API server. */
        default1PasswordConnectServerActivityApi?: {
          baseUrl?: string;
        };
        /** 1Password Partnership API server. */
        defaultSaaSManagerApplicationsApi?: {
          baseUrl?: string;
        };
        /** 1Password Partnership API server. */
        default1PasswordEventsAuditEventsApi?: {
          baseUrl?: string;
        };
      };
    };
