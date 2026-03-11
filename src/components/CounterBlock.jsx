import { useState } from 'react'

export const CounterBlock = () => {
    const [count, setCount] = useState(0)

    function handleClick() {
        setCount(count + 1)
    }
    return (
        <div className='block-counter'>
            <h3>Counter: {count}</h3>
            <button onClick={handleClick}>Increment</button>
        </div>
    )
}
