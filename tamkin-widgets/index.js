console.log(0)
// Tamikn CDN
console.log(0)
window.tamkin_src_base = "";
if (process.env.NODE_ENV === "production") {
    window.tamkin_src_base = "https://cdn.tamkin.app";
}

console.log(0)
// Components
import  "./character/index.js";
