import {Minus, Plus, Search} from "lucide-react";
import {Button} from "~/app/components/ui/core/button";
import {cn} from "~/lib/utils";
import {useRippleEffect, type ButtonState} from "~/app/hooks/useRippleEffect";
import { AnimatedSearchButton } from "./animated-search-button";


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

interface SearchButtonProps extends React.ComponentProps<typeof AnimatedSearchButton> {
    showLabel?: boolean;
    state?: ButtonState;
    onStateChange?: (state: ButtonState) => void;
}

export function SearchButton (props: SearchButtonProps) {
    return <AnimatedSearchButton {...props} />;
}
































