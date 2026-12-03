const boutonChange = document.querySelector("#b_contraste");
const body= document.querySelector(".true");

boutonChange.addEventListener("click", function (){
    const estMasquee=body.classList.toggle("true");
    console.log(estMasquee);
    body.setAttribute("class", String(estMasquee));
    
})