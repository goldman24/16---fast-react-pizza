import { useState } from "react";
import Button from "../../ui/Button";
import { useDispatch } from "react-redux";
import { updateName } from "./userSlice";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!username) return;
    dispatch(updateName(username));
    navigate("/menu");
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        placeholder="Your full name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-28 rounded-full bg-stone-100 px-4 py-2 pr-16 text-sm transition-all duration-300 placeholder:text-stone-500 focus:ring focus:ring-stone-500/50 focus:outline-none sm:w-64 sm:focus:w-72"
      />

      {/* {username !== "" && (
        <div>
        <Button type="primary">Start ordering</Button>
        </div>
        )} */}
      <span className="absolute inset-y-0 right-0 flex items-center">
        <Button
          type="small"
        >
          Submit
        </Button>
      </span>
    </form>
  );
}

export default CreateUser;
