import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  //beirjuk az inputba az order ID-t és ez felrakja URL-be
  function handleSubmit(e) {
    //ha nem lenne ez, akkor new navigationt csinalna, amit nem akarunk
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  }

  return (
    //elvileg ha az inputot form-ba wrappeljuk akkor az enter egybol mukodik
    <form onSubmit={handleSubmit}>
      <input
        className="w-35 rounded-full bg-stone-100 px-4 py-2 text-sm transition-all duration-300 placeholder:text-stone-500 focus:w-40 focus:ring focus:ring-stone-500/50 focus:outline-none sm:w-64 sm:focus:w-72"
        placeholder="Search order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  );
}

export default SearchOrder;
