/**
 * Public API of @dev-forge-tiger/forge-utils. Everything exported here is
 * part of the package's semver contract: removing or changing it needs a `feat!:` commit.
 *
 * The example below shows the shape (documented, typed, tested); replace it with your own code.
 */

/** Lowercase kebab-case form of a name, e.g. "Orders API" -> "orders-api". */
export function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Whether `name` is a valid Kubernetes DNS-1123 label (what Forge accepts as a service name):
 * 1-63 characters, lowercase letters, digits and '-', starting and ending with a letter or digit.
 */
export function isDnsLabel(name: string): boolean {
  return name.length <= 63 && /^[a-z0-9]([-a-z0-9]*[a-z0-9])?$/.test(name);
}
