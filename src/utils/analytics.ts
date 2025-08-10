/* Analytics utilities */

export const logEvent = (eventName: string, data: any): void => {
  console.log(`Event: ${eventName}`, data);
};

export const trackPageView = (url: string): void => {
  console.log(`Page view: ${url}`);
};