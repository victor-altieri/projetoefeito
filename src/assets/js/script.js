window.onload = function(){
    const intro = document.getElementById("inicio");
    //seleciona todos os filhos diretos de div menos #inicio
    const content = document.querySelector("div> *:not(#inicio)")
    if(content){
        //adiciona uma classe para esconder 
        content.classList.add("hidden")
    }
    setTimeout(()=>{
        if(intro){
            intro.classList.add("efeito-out");
            setTimeout(()=>{
                if(intro){
                    intro.style.display="none";
                }
                if(content){
                    content.classList.remove("hidden");
                    content.classList.add("efeito-in")
                }
            },3000)
        }
    },3000)
}