// Event utility functions

export function on(eventType: string, element: HTMLElement, callback: EventListener): void {
  element.addEventListener(eventType, callback);
}

export function off(eventType: string, element: HTMLElement, callback: EventListener): void {
  element.removeEventListener(eventType, callback);
}

export function trigger(eventType: string, element: HTMLElement): void {
  const event = new Event(eventType);
  element.dispatchEvent(event);
}
