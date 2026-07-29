import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addManually, decrement, increment } from "./features/counter/counterSlice";

const App = () => {
  const dispatch = useDispatch();
  const { count } = useSelector((state) => state.counter);
  const [inp, setInp] = useState(0);

  return (
    <div className="w-full flex flex-col gap-20 items-center justify-center h-screen bg-black text-white">
      <h1 className="font-bold text-9xl">{count}</h1>
      <div className="flex gap-10">
        <button
          className="bg-purple-500 px-8 py-2 rounded-xl text-black font-bold cursor-pointer"
          onClick={() => dispatch(decrement())}
        >
          Decrement (-)
        </button>
        <button
          className="bg-purple-500 px-8 py-2 rounded-xl text-black font-bold cursor-pointer"
          onClick={() => dispatch(increment())}
        >
          Increment (+)
        </button>
      </div>
      <div className="flex gap-10">
        <input
          className="bg-purple-900/40 px-4 py-2 border-none outline-none rounded-xl"
          type="number"
          placeholder="increase by this number..."
          onChange={(e) => setInp(e.target.value)}
          value={inp}
        />
        <button
          className="bg-purple-500 px-8 py-2 rounded-xl text-black font-bold cursor-pointer"
          onClick={() => {
            dispatch(addManually(inp));
            setInp(0);
          }}
        >
          (+)
        </button>
      </div>
    </div>
  );
};

export default App;
