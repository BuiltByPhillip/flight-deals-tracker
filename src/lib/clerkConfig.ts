// clerkConfig.ts
import { dark } from "@clerk/themes";
import { buttonVariants } from "~/app/components/ui/core/button";
import { inputVariants } from "~/app/components/ui/core/input";

export const clerkAppearance = {
    elements: {
        card: "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        formButtonPrimary: {
            fontSize: 14,
            textTransform: 'none',
            backgroundColor: '#030303',
            '&:hover, &:focus, &:active': {
                backgroundColor: '#161616',
            },
        },
        formFieldInput: inputVariants(),
        headerTitle: "leading-none font-semibold",
        footerActionLink: "text-sm text-muted-foreground hover:underline",
    },
    variables: {
    }
};
