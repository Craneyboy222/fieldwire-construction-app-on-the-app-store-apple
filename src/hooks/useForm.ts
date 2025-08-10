import { useState } from 'react';

interface FormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
}

export const useForm = <T>(initialValues: T) => {
  const [formState, setFormState] = useState<FormState<T>>({ values: initialValues, errors: {} });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      values: {
        ...prevState.values,
        [name]: value,
      },
    }));
  };

  const handleSubmit = (callback: () => void) => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    callback();
  };

  return {
    values: formState.values,
    errors: formState.errors,
    handleChange,
    handleSubmit,
  };
};