import {useState} from "react";


export function useCounter(initialValue = 0, minimumValue = 1) {
    const [count, setCount] = useState(initialValue)

    const increment = () => setCount((c) => c + 1);
    const decrement = () => {
        if (count > minimumValue) {
            setCount((c) => c - 1);
        }
    }

    const reset = () => setCount(initialValue);

    return { count, increment, decrement, reset };
}