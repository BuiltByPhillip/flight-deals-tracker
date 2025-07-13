import {useState} from "react";


export function useRegisterClass(initialValue = "Economy") {
    const [flightClass, setFlightClass] = useState(initialValue);

    const economy = () => setFlightClass("Economy");
    const business = () => setFlightClass("Business");
    const firstClass = () => setFlightClass("First Class");

    return {flightClass, economy, business, firstClass};
}