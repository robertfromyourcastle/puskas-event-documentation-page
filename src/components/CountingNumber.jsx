import { useState, useEffect } from "react";

function CountingNumber({ value, duration = 1500 }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime = null;
        const startValue = 0;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // "Ease-out" math formula to gracefully slow down near the end
            const easeOutQuad = progress * (2 - progress);

            setCount(Math.floor(easeOutQuad * (value - startValue) + startValue));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [value, duration]);

    return <span>{count}</span>;
}

export default CountingNumber;