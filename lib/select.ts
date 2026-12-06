import type { ServiceKey } from "@/content/services";

/** Lets the hero service index choose a service in the explorer below. */
export const SELECT_EVENT = "rtp:select-service";
export const selectService = (key: ServiceKey) => window.dispatchEvent(new CustomEvent<ServiceKey>(SELECT_EVENT, { detail: key }));
