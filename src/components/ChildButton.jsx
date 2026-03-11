import { memo } from "react";

export const ChildButton = memo(({ onClick, label }) => {
    console.log("ChildButton render");

    return (
        <button onClick={onClick}>
            {label}
        </button>
    );
});