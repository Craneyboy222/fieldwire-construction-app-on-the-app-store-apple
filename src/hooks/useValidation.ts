import { useState } from 'react';

export const useValidation = <T>(initialValues: T) => {
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const validate = (fieldValues: T, validationRules: Partial<Record<keyof T, (value: any) => string | null>>) => {
    let tempErrors: Partial<Record<keyof T, string>> = {};
    for (const field in validationRules) {
      const error = validationRules[field]!(fieldValues[field]);
      if (error) tempErrors[field] = error;
    }
    setErrors(tempErrors);
    return tempErrors;
  };

  return { errors, validate };
};