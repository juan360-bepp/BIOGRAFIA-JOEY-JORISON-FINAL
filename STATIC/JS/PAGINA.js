function functionformulario(elemento) {
    let color_bg = elemento.querySelector("input[type='text']").value;
    document.body.style.background = color_bg;
}

document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault(); 
    functionformulario(this);
});