import { useController } from "react-hook-form";

import Field from "@/shared/ui/Field"

const RhfField = (props) => {
  const { name, control, ...fieldProps } = props;

  const { field, fieldState } = useController({ name, control });

  return (
    <Field
      {...fieldProps}
      {...field}
      errorMessage={fieldState.error?.message}
    />
  );
};

export default RhfField;