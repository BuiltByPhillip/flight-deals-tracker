import {createTRPCRouter, publicProcedure} from "~/server/api/trpc/trpc";
import {filterAirports} from "~/server/api/airports";


export const airportRouter = createTRPCRouter({
    getFiltered: publicProcedure.query(() => {
        const airports = filterAirports();
        return airports.map((airport) => ({
            iata: airport.iata_code.toUpperCase(),
            municipality: airport.municipality,
            name: airport.name,
        }));
    }),
});