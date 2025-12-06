import fetch from "node-fetch";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).send("Method not allowed");
    }

    const TELEGRAM_TOKEN = "7934368961:AAFLTTh63OUTHbYlqtn4qtp2HhjoxW7rDfs"; // Вставь сюда токен бота
    const CHAT_ID = "-1002685617630";           // Вставь сюда chat_id канала

    const data = req.body;

    const msg =
        "🔥 НОВЫЙ ПОСТБЕК от Pocket Partners\n\n" +
        `Событие: ${data.status || "-"}\n` +
        `Пользователь: ${data.sub_id || "-"}\n` +
        `Сумма: ${data.payout || "-"}\n` +
        `Оффер: ${data.offer || "-"}\n\n` +
        "====================";

    await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: msg
        }),
    });

    return res.status(200).send("ok");
}
