import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";
import CreateUser from "../features/user/CreateUser";
import { useSelector } from "react-redux";
import { getUsername } from "../features/user/userSlice";

function Header() {
  const username = useSelector(getUsername);

  return (
    <header className="flex items-center justify-between border-b border-stone-200 bg-yellow-500 px-4 py-3 uppercase sm:px-6">
      <Link to="/" className="tracking-widest">
        Fast React Pizza Co.
      </Link>

      <div className="flex items-center gap-3">
        <SearchOrder />
        {username === "" ? <CreateUser /> : <Username />}
      </div>
    </header>
  );
}

export default Header;
