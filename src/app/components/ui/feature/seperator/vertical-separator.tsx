

type VerticalSeparatorProps = {
    className?: string;
};

export function VerticalSeparator ({ className = "" }: VerticalSeparatorProps) {
    return (
        <div className={`border-l border-muted mx-1 transition-opacity duration-200 ${className}`} />
    )
}