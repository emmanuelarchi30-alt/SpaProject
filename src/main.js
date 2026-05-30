import "./style.css";
import { manejarRuta } from "./router.js";

window.addEventListener("hashchange", manejarRuta);

manejarRuta();