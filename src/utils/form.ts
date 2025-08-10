// Form utility functions

export function validateForm(formData: Record<string, any>): boolean {
  // Simple validation logic
  for (const key in formData) {
    if (!formData[key]) {
      console.error(`Validation failed: ${key} is required`);
      return false;
    }
  }
  return true;
}

export function serializeForm(formElement: HTMLFormElement): Record<string, any> {
  const formData = new FormData(formElement);
  const serializedData: Record<string, any> = {};
  formData.forEach((value, key) => {
    serializedData[key] = value;
  });
  return serializedData;
}
