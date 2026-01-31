import { useState, useEffect } from "react";

export default function useRealtimeMock() {
    const [data, setData] = useState({
        activeUsers: 1420,
        ordersPerMinute: 12,
        revenueToday: 450000,
        pendingDisputes: 5,
        liveStream: [],
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setData((prev) => {
                const randomChange = Math.floor(Math.random() * 5) - 2; 
                const newOrder = Math.random() > 0.7;

                let newStream = [...prev.liveStream];
                if (newOrder) {
                    const names = ["Aravind", "Sneha", "Rahul", "Priya", "Vikram"];
                    const items = ["iPhone 15", "Nike Shoes", "Sony TV", "OnePlus 11", "MacBook Air"];
                    const amount = (Math.floor(Math.random() * 500) + 10) * 100;

                    const newItem = {
                        id: Date.now(),
                        user: names[Math.floor(Math.random() * names.length)],
                        item: items[Math.floor(Math.random() * items.length)],
                        amount,
                        time: "Just now"
                    };
                    newStream = [newItem, ...newStream].slice(0, 5); 
                }

                return {
                    activeUsers: Math.max(1000, prev.activeUsers + randomChange),
                    ordersPerMinute: Math.max(5, prev.ordersPerMinute + (Math.random() > 0.5 ? 1 : -1)),
                    revenueToday: newOrder ? prev.revenueToday + (Math.floor(Math.random() * 5000) + 1000) : prev.revenueToday,
                    pendingDisputes: prev.pendingDisputes,
                    liveStream: newStream,
                };
            });
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return data;
}
