import { memo, useState } from "react";

export const GuestList = memo(({ name, guests, hallNumber }) => {
    console.log("Guest List render");

    return (
        <div className='person'>
            <h5 style={{ width: 200 }}>{name}</h5>
            <p>Number guest: {guests}</p>
            <p>Hall number: {hallNumber}</p>
        </div>
    )
})