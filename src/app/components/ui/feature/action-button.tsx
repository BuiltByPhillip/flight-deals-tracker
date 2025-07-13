import {Minus, Plus} from "lucide-react";
import {Button} from "~/app/components/ui/core/button";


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
































