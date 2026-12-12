export const submitRsvp = async (data) => {
  console.log("Началась отправка...");

  // Оборачиваем setTimeout в Promise
  return new Promise((resolve, reject) => {



    setTimeout(() => {
      console.log("submit", data);
      console.log("Проверка 50/50");

      // Math.random() > 0.5

      if (true) {
        resolve({ success: true, message: "Данные сохранены" }); // <--- Сообщаем, что всё ок
      } else {
        reject({ success: false, message: "Ошибка при отправке, повторите позже" })
      }

    }, 1000);
  });
};