import {Minus, Plus} from "lucide-react";
import {Button} from "~/app/components/ui/core/button";


export function DecrementButton () {
    return (
        <Button variant="icon" size="icon">
            <Minus size={16}/>
        </Button>
    )
}




export function IncrementButton () {
    return (
        <Button variant="icon" size="icon">
            <Plus size={16}/>
        </Button>
    )
}
































