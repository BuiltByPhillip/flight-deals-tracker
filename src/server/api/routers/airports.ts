import {createTRPCRouter, publicProcedure} from "~/server/api/trpc/trpc";
import {filterAirports} from "~/server/api/airports";


export const airportRouter = createTRPCRouter({
    getFiltered: publicProcedure.query(() => {
        const airports = filterAirports();
        return airports.map((airport) => ({
            value: airport.iata_code.toLowerCase(),
            label: `${airport.municipality} (${airport.iata_code})`,
        }));
    }),
});