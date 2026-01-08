export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).send('Method Not Allowed');
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const myChatId = process.env.TELEGRAM_CHAT_ID || "1820840235";

    if (!botToken) {
        console.error('Missing TELEGRAM_BOT_TOKEN');
        return res.status(500).json({ error: 'Server misconfiguration: missing bot token' });
    }

    try {
        const body = req.body;

        let dataRaw = null;
        if (typeof body === 'string') {
            try {
                const parsedBody = JSON.parse(body);
                dataRaw = parsedBody.data ?? parsedBody;
            } catch (e) {
                // fallthrough
            }
        } else {
            dataRaw = body.data ?? body;
        }

        const parsed = typeof dataRaw === 'string' ? JSON.parse(dataRaw) : dataRaw;
        const { id, server, item, price } = parsed || {};

        const orderTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Yangon' });
        const orderId = "ORD" + Math.floor(Date.now() / 1000);

        const message = `
🚀 **New Order Received!**
--------------------------
💎 **Product:** ${item}
🆔 **Order ID:** ${orderId}
✅ **Status:** Success (Pending Payment)
⏰ **Order time:** ${orderTime}
👤 **UID:** ${id}
🌐 **Server ID:** ${server}
💰 **Value:** ${price}
--------------------------
*ကျေးဇူးပြု၍ ငွေလွှဲပြေစာ စစ်ဆေးပေးပါ*
        `;

        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: myChatId,
                text: message,
                parse_mode: "Markdown"
            })
        });

        if (response.ok) {
            return res.status(200).json({ success: true });
        } else {
            const errorData = await response.json();
            return res.status(500).json({ error: errorData.description });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: error.message });
    }
}