import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

/**
 * True when the component first renders after a navigation within the site,
 * false on the server and while hydrating a fresh page load. It turns true after
 * hydration, so store the first value (`useState`) to remember which one it was.
 */
export function useIsNavigation() {
  return useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
}
