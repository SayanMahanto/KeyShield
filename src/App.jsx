import { useState, useCallback, useEffect, useRef } from "react";
import { toast, ToastContainer } from "react-toastify";

function App() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [specialCharAllowed, setSpecialCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const notify = () =>
    toast.success("Password copied", {
      autoClose: 1000,
      pauseOnHover: false,
      theme: "dark",
    });

  //useRef Hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) {
      str += "0123456789";
    }
    if (specialCharAllowed) {
      str += "!@#$%^&*-_+=()[]{}:,.<>?~";
    }
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numAllowed, specialCharAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, length);
    window.navigator.clipboard.writeText(password);
    notify();
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numAllowed, specialCharAllowed, passwordGenerator]);

  return (
    <>
      <ToastContainer />
      <div className="w-full max-w-lg mx-auto shadow-md rounded-lg px-4 my-8 text-white bg-gray-800 py-7">
        <h1 className=" text-center text-white">Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden m-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white text-black"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer"
          >
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-6">
          <div className="flex items-center gap-x-1 text-orange-600">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1 text-orange-600">
            <input
              type="checkbox"
              defaultChecked={numAllowed}
              id="numInput"
              onChange={() => {
                setNumAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1 text-orange-600">
            <input
              type="checkbox"
              defaultChecked={specialCharAllowed}
              id="specialCharAllowed"
              onChange={() => {
                setSpecialCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="specialCharAllowed">Special Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
