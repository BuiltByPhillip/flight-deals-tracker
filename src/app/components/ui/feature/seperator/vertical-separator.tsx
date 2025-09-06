

type VerticalSeparatorProps = {
    className?: string;
};

export function VerticalSeparator ({ className = "" }: VerticalSeparatorProps) {
    return (
        <div className={`h-7 border-l border-gray-200 mx-1 transition-opacity duration-200 ${className}`} />
    )
}