// Tamikn CDN
window.tamkin_src_base = "";
if (process.env.NODE_ENV === "production") {
    window.tamkin_src_base = "https://cdn.tamkin.app";
}

// Components
import  "./character/index.js";
