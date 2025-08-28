"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/app/components/ui/core/select"
import type {TripTypeName} from "~/server/types/tripTypes";

type FlightOptionsProps = {
    className: string;
    tripType: string;
    company: string;
    onTripTypeChange: (value: TripTypeName) => void;
    onCompanyChange: (value: string) => void;
}

export function FlightOptions({
    className,
    tripType,
    company,
    onTripTypeChange,
    onCompanyChange
}: FlightOptionsProps) {
    return (
        <div className={`flex gap-4 ${className}`}>
            {/*Trip type*/}
            <Select
                value={tripType}
                onValueChange={onTripTypeChange}
                onOpenChange={(isOpen) => {
                    console.log('Trip type dropdown:', isOpen ? 'opening' : 'closing');
                }}
            >
                <SelectTrigger className="w-32">
                    <SelectValue placeholder="Trip type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="return">Return</SelectItem>
                    <SelectItem value="one-way">One way</SelectItem>
                </SelectContent>
            </Select>
            {/*Flight Company - Temporarily hidden until we make it work*/}
            <div className="hidden">
                <Select
                    value={company}
                    onValueChange={onCompanyChange}
                >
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


        </div>
    );
}