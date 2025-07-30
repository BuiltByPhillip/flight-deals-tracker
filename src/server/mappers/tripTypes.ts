import type {TripTypeName} from "~/server/types/tripTypes";


export const tripTypeNameToId: Record<TripTypeName, number> = {
    "one-way": 1,
    "return": 2,
};

export const tripTypeIdToName: Record<number, TripTypeName> = {
    1: "one-way",
    2: "return",
};








