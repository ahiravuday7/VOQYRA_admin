import { useRef } from "react";
import { useBlocker } from "react-router-dom";

import { useBeforeUnloadWarning } from "@/hooks/use-before-unload-warning";

function useUnsavedChanges(enabled) {
  const allowNavigationRef = useRef(false);

  useBeforeUnloadWarning(enabled);

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      enabled &&
      !allowNavigationRef.current &&
      (currentLocation.pathname !== nextLocation.pathname ||
        currentLocation.search !== nextLocation.search),
  );

  const stay = () => {
    if (blocker.state === "blocked") {
      blocker.reset();
    }
  };

  const leave = () => {
    if (blocker.state === "blocked") {
      blocker.proceed();
    }
  };

  const runWithoutBlocking = (callback) => {
    allowNavigationRef.current = true;

    try {
      callback?.();
    } finally {
      Promise.resolve().then(() => {
        allowNavigationRef.current = false;
      });
    }
  };

  return {
    isBlocked: blocker.state === "blocked",
    stay,
    leave,
    runWithoutBlocking,
  };
}

export { useUnsavedChanges };
