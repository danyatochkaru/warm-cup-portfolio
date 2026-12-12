import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const verification = await checkBotId();

  if (verification.isBot) {
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректные данные" }, { status: 400 });
  }

  const data = body as {
    name?: unknown;
    phone?: unknown;
    date?: unknown;
    comment?: unknown;
  };

  if (
    typeof data.name !== "string" ||
    data.name.trim() === "" ||
    typeof data.phone !== "string" ||
    data.phone.trim() === "" ||
    typeof data.date !== "string" ||
    data.date.trim() === ""
  ) {
    return NextResponse.json({ error: "Некорректные данные" }, { status: 400 });
  }

  // Демо-эндпоинт: данные никуда не сохраняем и дальше не отправляем,
  // смысл ручки — реальная BotID-проверка перед «обработкой» заявки.
  return NextResponse.json({ ok: true });
}
