import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./ui/Home";
import Error from "./ui/Error";
import Menu, { loader as menuLoader } from "./features/menu/Menu";
import Cart from "./features/cart/Cart";
import CreateOrder, {
  action as createOrderAction,
} from "./features/order/CreateOrder";
import Order, { loader as orderLoader } from "./features/order/Order";
import { action as updateOrderAction } from "./features/order/UpdateOrder";
import AppLayout from "./ui/AppLayout";

//Routing 1. lepes (elso lepes npm i react-router-dom )
const router = createBrowserRouter([
  {
    //ez a parent route, ezen a komponensen belul megjeleniti a child routokat
    element: <AppLayout />,
    //ha itt van az error element, akkor ha a childrenben tortenik,
    //akkor csak azt fogja renderelni az egesz oldalon
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/menu",
        element: <Menu />,
        //providing Loader function to the Menu route
        loader: menuLoader,
        //ha ide vanrakva az error element, akkor a parenten belul rendereli
        errorElement: <Error />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/order/new",
        element: <CreateOrder />,
        //ha ezen a routon van egy form submission, akkor ez az action hivva
        action: createOrderAction,
      },
      // define params with : and param name
      {
        path: "/order/:orderId",
        element: <Order />,
        loader: orderLoader,
        errorElement: <Error />,
        action: updateOrderAction,
      },
    ],
  },
]);

function App() {
  //routing 2. lepes
  return <RouterProvider router={router} />;
}

export default App;
