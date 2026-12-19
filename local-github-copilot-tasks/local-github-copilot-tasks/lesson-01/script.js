const encoded = "Cerggvre vf frg hc pbeerpgyl! Lbhe cnffcuenfr vf: FHASYBJRE";

function rot13(str) {
  return str.replace(/[a-zA-Z]/g, (char) => {
    const base = char >= "a" ? 97 : 65;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}

const el = document.getElementById("message");
el.style.color = "#4ecca3";
el.style.fontFamily = "sans-serif";
el.textContent = rot13(encoded);
