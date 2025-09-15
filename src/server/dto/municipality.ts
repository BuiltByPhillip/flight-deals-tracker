import {z} from "zod";


export const MunicipalityDTO = z.object({
    name: z.string(),
    isoCountry: z.string().length(2),
});

export type MunicipalityDTO = z.infer<typeof MunicipalityDTO>;