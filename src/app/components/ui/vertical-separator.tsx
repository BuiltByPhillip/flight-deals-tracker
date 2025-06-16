import {cn} from "~/lib/utils";

type VerticalSeparatorProps = {
    className?: string;
};

const VerticalSeparator = ({ className = "" }: VerticalSeparatorProps) => (
    <div
        className={`h-7 border-l border-gray-200 mx-1 transition-opacity duration-200 ${className}`}
    />
);

export default VerticalSeparator