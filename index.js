export const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', { timeZone: 'Asia/Yangon' });
};

export const generateOrderId = () => {
    return "ORD" + Math.floor(Date.now() / 1000);
};

export const createOrderMessage = (orderDetails) => {
    const { item, orderId, orderTime, id, server, price } = orderDetails;
    return `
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
};