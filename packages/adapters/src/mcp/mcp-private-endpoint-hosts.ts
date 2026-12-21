import { normalizeHost } from "@rakazo/contracts";

export interface RemoteUrlPolicy {
  /** Deployment-owner escape for loopback / LAN / Docker-network endpoints. Default off. */
  allowPrivateEndpoint?: boolean;
  /** Hostnames that may resolve to private addresses over HTTPS without `allowPrivateEndpoint`.
   * Defaults to MCP_PRIVATE_ENDPOINT_HOSTS. */
  privateEndpointHosts?: readonly string[];
}

/** The deployment owner's named exceptions, so one private server does not open them all. */
function isListedPrivateHost(hostname: string, policy: RemoteUrlPolicy): boolean {
  const listed =
    policy.privateEndpointHosts ?? (process.env.MCP_PRIVATE_ENDPOINT_HOSTS ?? "").split(",");
  const host = normalizeHost(hostname);
  return listed.some((entry) => entry.trim() !== "" && normalizeHost(entry.trim()) === host);
}

export function withListedPrivateHost(hostname: string, policy: RemoteUrlPolicy): RemoteUrlPolicy {
  return isListedPrivateHost(hostname, policy) ? { ...policy, allowPrivateEndpoint: true } : policy;
}
