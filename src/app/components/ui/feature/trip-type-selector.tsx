


export function TripTypeSelector() {

    return (
        <div className="grid grid-cols-2 bg-card rounded-full max-w-sm mx-33 mt-10 overflow-hidden">
            <div className="flex-1 text-center cursor-pointer rounded-full hover:bg-primary hover:text-primary-foreground px-4 py-2">One Way</div>
            <div className="flex-1 cursor-pointer rounded-full hover:bg-primary hover:text-primary-foreground px-4 py-2">Return</div>
        </div>
    );
}