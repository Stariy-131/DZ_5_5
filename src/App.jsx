import { useCallback, useEffect, useState, useMemo } from "react";
// import { CounterBlock } from "./components/CounterBlock";
import { GuestList } from "./components/GuestList";
import { ChildButton } from "./components/ChildButton";
import data from "./bd/data.json";

const App = () => {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState(data);
  const [filter, setFilter] = useState("");

  const handleClick = useCallback(() => {
    setCount(prev => prev + 1)
  }, [])

  useEffect(() => {
    console.log('App started')
  }, [])

  // useEffect(() => { 
  //   console.log('App updated')
  // })

  const filteredUsers = useMemo(() => {
    console.log("Filtering users...");

    return users.filter(user =>
      user.nameGuest.toLowerCase().includes(filter.toLowerCase())
    );
  }, [users, filter]);

  const addUser = useCallback(() => {
    const newUser = {
      id: Date.now(),
      nameGuest: "New User",
      guests: 1,
      hall: 1
    };

    setUsers(prev => [...prev, newUser]);
  }, []);

  return (
    <div className='container'>
      <h2>Counter №1</h2>
      <div className='block-counter'>
        <h3>Counter: {count}</h3>
        <ChildButton
          onClick={handleClick}
          label="Increment"
        />
      </div>
      <h2>Guest list №2</h2>
      <div className='block-list'>
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search user"
        />
        {filteredUsers.map(user => (
          <GuestList
            key={user.id}
            name={user.nameGuest}
            guests={user.guests}
            hallNumber={user.hall}
          />
        ))}
        <button
          className="btn-add"
          onClick={addUser}
        >
          Add user
        </button>
      </div>
    </div>
  )
}

export default App
