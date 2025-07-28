import {Minus, Plus, Search} from "lucide-react";
import {Button} from "~/app/components/ui/core/button";
import {cn} from "~/lib/utils";


export function DecrementButton (props: React.ComponentProps<typeof Button>) {
    return (
        <Button variant="icon" size="icon" {...props}>
            <Minus size={16}/>
        </Button>
    )
}


export function IncrementButton (props: React.ComponentProps<typeof Button>) {
    return (
        <Button variant="icon" size="icon" {...props}>
            <Plus size={16}/>
        </Button>
    )
}

interface SearchButtonProps extends React.ComponentProps<typeof Button> {
    showLabel?: boolean;
}

export function SearchButton ({showLabel, ...props}: SearchButtonProps) {
    return (
        <Button variant="searchIcon" size="icon" {...props}>
            <Search size={16}/>
            <span
                className={cn(
                    "transition-all duration-300",
                    showLabel ? "inline" : "hidden group-hover:inline"
                )}
            >
                Search
            </span>
        </Button>
    )
}
































