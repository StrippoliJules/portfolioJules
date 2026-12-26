import "./style.css";
import { createRoot } from "react-dom/client"
import App from "./App"



const menu = document.getElementById("menu")
createRoot(menu).render(<App/>)