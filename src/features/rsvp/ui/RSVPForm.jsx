import clsx from "clsx";

import "./RsvpForm.scss"

import { useState } from "react";

import { Controller } from "react-hook-form";

import RhfField from "@/shared/ui/RhfField";
import Button from "@/shared/ui/Button";
import TitleStyle from "@/shared/ui/TitleStyle";

import { useRsvpForm } from "@/features/rsvp/model/useRsvpForm";
import { submitRsvp } from "@/features/rsvp/api/submitRsvp";

const RSVPForm = (props) => {

  const {
    className
  } = props

  const [isSuccess, setIsSuccess] = useState(false);

  const {
    handleSubmit,
    control,
    setError,
    reset,
    register,
    clearErrors,
    formState: { isSubmitting, errors },
  } = useRsvpForm();


  const onSubmit = async (data) => {

    if (isSubmitting) return;
    clearErrors("root.serverError");
    setIsSuccess(false);

    try {
      // Вызываем функцию из api/
      await submitRsvp(data);
      setIsSuccess(true);
      console.log("Успешно отправлено!");
      reset();
    } catch (error) {
      setError("root.serverError", { message: error.message });
      console.error("Ошибка при отправке:", error);
    }
  };


  const attendanceVariants = [
    {
      title: 'Приду',
      variant: 'yes',
    },
    {
      title: 'Пока не знаю',
      variant: 'maybe',
    },
    {
      title: 'Не смогу',
      variant: 'no',
    },
  ];

  return (

    <form
      id="rsvp-form"
      className={clsx("rsvp-form", className)}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >

      <div className="rsvp-form__wrapper">
        <header className="rsvp-form__header">
          <h2 className="rsvp-form__title">Анкета гостя</h2>
          <h3 className="rsvp-form__subtitle">
            Подтвердите присутствие до 12 августа
          </h3>
        </header>



        <div className="rsvp-form__user">
          <TitleStyle
            className="rsvp-form__user-title"
            titleMode="default"
          >
            Введите имя:
          </TitleStyle>

          <RhfField
            name="guestName"
            control={control}
            id="guest-name"
            type="text"
            placeholderText="Иванов Иван"
            isLabelHidden
          >
            Введите имя:
          </RhfField>

        </div>
        <div className="rsvp-form__phone">

          <TitleStyle
            className="rsvp-form__phone-title"
            titleMode="default"
          >
            Введите номер телефона:
          </TitleStyle>

          <RhfField
            name="guestPhone"
            control={control}
            id="guest-phone"
            type="text"
            placeholderText="+7 999 888 77 66"
            isLabelHidden
          >
            Введите номер телефона:
          </RhfField>


        </div>

        <div className="rsvp-form__attendance">
          <TitleStyle className="rsvp-form__attendance-title" titleMode="default">
            Сможете ли вы прийти?
          </TitleStyle>

          <Controller
            name="attendance" // <--- Имя должно совпадать с ключом в Zod-схеме
            control={control}
            render={({ field, fieldState }) => (
              <>
                <fieldset className="rsvp-form__attendance-list">
                  <legend className="visually-hidden">Выберите вариант присутствия</legend>

                  {attendanceVariants.map((option) => {
                    return (
                      <label key={option.variant} className="rsvp-form__attendance-item">
                        <input
                          className="rsvp-form__attendance-radio"
                          type="radio"
                          value={option.variant}
                          // Controller сам управляет состоянием:
                          checked={field.value === option.variant}
                          onChange={() => field.onChange(option.variant)}
                          onBlur={field.onBlur} // Хорошо для валидации onBlur
                        />

                        <span className="rsvp-form__attendance-option">{option.title}</span>
                      </label>
                    )
                  })}
                </fieldset>

                {/* Отображение ошибки для этой группы */}
                {fieldState.error && (
                  <p className="rsvp-form__error-message" role="alert">
                    {fieldState.error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>

        <div className="rsvp-form__congratulations">
          <TitleStyle
            className="rsvp-form__congratulations-title"
            titleMode="default"
          >
            Комментарий / пожелания
          </TitleStyle>

          <textarea
            className="rsvp-form__congratulations-textarea"
            id="rsvp-form-textarea"
            placeholder="Любые пожелания..."
            rows={3}
            {...register("congratulations")}
          />

          {errors.congratulations && (
            <p className="rsvp-form__error-message" role="alert">
              {errors.congratulations.message}
            </p>
          )}
        </div>



        <Button
          className="rsvp-form__button"
          type="submit"
          buttonMode="default"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Отправка..." : "Отправить ответ"}
        </Button>


        {isSuccess && (
          <p className="rsvp-form__success-message">
            Спасибо! Ваш ответ успешно отправлен.
          </p>
        )}

        {errors.root?.serverError && (
          <p
            className="rsvp-form__error-message"
          >
            {errors.root.serverError.message}
          </p>
        )}


      </div>

    </form>
  )


}

export default RSVPForm;