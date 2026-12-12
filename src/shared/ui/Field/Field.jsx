import clsx from "clsx";

import "./Field.scss";

const Field = (props) => {
  const {
    className,
    id,
    name,
    placeholderText = "",
    isLabelHidden = false,
    isInputRequired = false,
    type,
    children,
    value,
    onChange,
    onBlur,
    errorMessage,
  } = props;

  return (
    <div className="field">
      <div className="field__wrapper">
        <label
          className={clsx(
            className,
            "field__label",
            isLabelHidden ? "visually-hidden" : null
          )}
          htmlFor={id}
        >
          {children}
        </label>

        <input
          className="field__input"
          id={id}
          name={name}
          placeholder={placeholderText}
          type={type}
          required={isInputRequired}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={!!errorMessage}
          aria-describedby={errorMessage ? `${id}-error` : undefined}
        />
      </div>

      {errorMessage && (
        <p
          id={`${id}-error`}
          className="field__error-message"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default Field;