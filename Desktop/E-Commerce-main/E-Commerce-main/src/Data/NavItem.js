import { FaBox, FaEnvelope, FaInfoCircle, FaList } from "react-icons/fa";

const NavItem = [
    {
        name: "Products", 
        icon: FaBox,
        path: "/",
    },
    {
        name: "Categories", 
        icon: FaList,
        path: "/categories",
    },
    {
        name: "About", 
        icon: FaInfoCircle,
        path: "/about",
    },
    {
        name: "Contact", 
        icon: FaEnvelope,
        path: "/contact",
    }
];

export default NavItem;