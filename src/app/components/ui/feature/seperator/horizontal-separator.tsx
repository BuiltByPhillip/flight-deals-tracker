
type HorizontalSeparatorProps = {
    className?: string;
};

export function HorizontalSeparator ({ className = "" }: HorizontalSeparatorProps) {
    return (
        <div className={`mx-4 border-t border-muted transition-opacity duration-200 my-2 ${className}`} />
    )
}