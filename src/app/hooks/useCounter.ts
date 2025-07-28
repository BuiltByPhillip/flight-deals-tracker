import {useState} from "react";


export function useCounter(
    initialValue = 0,
    minimumValue = 1,
    externalCount?: number,
    setExternalCount?: (n: number) => void) {
    const [internalCount, setInternalCount] = useState(initialValue)

    const count = externalCount ?? internalCount;
    const setCount = setExternalCount ?? setInternalCount;

    const increment = () => setCount(count + 1);
    const decrement = () => {
        if (count > minimumValue) {
            setCount(count - 1);
        }
    }

    const reset = () => setCount(initialValue);

    return { count, increment, decrement, reset };
}