import { initBotId } from "botid/client/core";

// BotID: клиентская защита POST-запроса формы бронирования.
// Серверная проверка — в app/api/booking/route.ts через checkBotId().
initBotId({
  protect: [
    {
      path: "/api/booking",
      method: "POST",
    },
  ],
});
