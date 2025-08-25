import React, { useId } from "react";

function Select({ options, label, className = "", ref, ...props }) {
    const id = useId();
    return (
        <div>
            {label && <label htmlFor={id} className=""></label>}
            <select
                id={id}
                {...props}
                ref={ref}
                className={`${className} px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-ful`}
            >
                {options && options.map((option) => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
        </div>
    );
}

export default Select;
