"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/app/components/ui/select"

type FlightOptionsProps = {
    className: string;
    tripType: string;
    passengers: number;
    company: string;
    onTripTypeChange: (value: string) => void;
    onPassengersChange: (value: number) => void;
    onCompanyChange: (value: string) => void;
}

export function FlightOptions({
    className,
    tripType,
    passengers,
    company,
    onTripTypeChange,
    onPassengersChange,
    onCompanyChange
}: FlightOptionsProps) {
    return (
        <div className={`flex gap-4 ${className}`}>
            {/*Trip type*/}
            <Select value={tripType} onValueChange={onTripTypeChange}>
                <SelectTrigger className="w-32">
                    <SelectValue placeholder="Trip type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="return">Return</SelectItem>
                    <SelectItem value="one-way">One way</SelectItem>
                </SelectContent>
            </Select>

            {/*Passengers*/}
            <Select value={passengers.toString()} onValueChange={(value) => onPassengersChange(parseInt(value))}>
                <SelectTrigger className="w-32">
                    <SelectValue placeholder="Passengers" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="1">1 passenger</SelectItem>
                    <SelectItem value="2">2 passengers</SelectItem>
                    <SelectItem value="3">3 passengers</SelectItem>
                    <SelectItem value="4">4 passengers</SelectItem>
                </SelectContent>
            </Select>

            {/*Flight Company*/}
            <Select value={company} onValueChange={onCompanyChange}>
                <SelectTrigger className="w-37">
                    <SelectValue placeholder="Companies" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="any">Any company</SelectItem>
                    <SelectItem value="sas">SAS</SelectItem>
                    <SelectItem value="lufthansa">Lufthansa</SelectItem>
                    <SelectItem value="dat">DAT</SelectItem>
                    <SelectItem value="airfrance">Air France</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}