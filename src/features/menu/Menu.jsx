import { useLoaderData } from "react-router-dom";
import { getMenu } from "../../services/apiRestaurant";
import MenuItem from "./MenuItem";

function Menu() {
  //itt betolti a loader datat -> render as you fetch
  //(akkor kezdi el fetchelni a datát, amikor a routot kezdi renderelni)
  const menu = useLoaderData();

  return (
    <ul className="divide-y divide-stone-200 px-2">
      {menu.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}

// fetching menu data
export async function loader() {
  const menu = await getMenu();
  return menu;
}

export default Menu;
