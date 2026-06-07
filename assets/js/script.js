function toggleMenuMobile(e){
    const menu = document.querySelector("header .col-2");
    const imgBttn = e.currentTarget.querySelector("img");
    menu.classList.toggle("mobile")
    if(menu.classList.contains("mobile")) imgBttn.src = "./assets/img/menuClose.png";
    else imgBttn.src = "./assets/img/menuOpen.png";
}
function mudarTema(e){
    document.body.classList.toggle("dark");
    const themeImg = document.querySelector("#change-theme img"); 
    if(document.body.classList.contains("dark")){
        themeImg.src = "./assets/img/theme/sun.png";
    }else{
        themeImg.src = "./assets/img/theme/moon.png";
    }
}
function enviarForm(e){
    e.preventDefault();
    respostaForm.innerText = "";
    const inpNome = document.querySelector("#nome");
    const inpEmail = document.querySelector("#email");
    const inpMsg = document.querySelector("#mensagem");
    const nome = inpNome.value;
    const email = inpEmail.value;
    const msg = inpMsg.value;
    if(!nome || !email || !msg){
        respostaForm.innerText = "Nenhum campo pode estar vazio."
        respostaForm.style.color = "red"
    }else{
        const emailSplit = email.split("@");
        const emailPart2 = emailSplit.length == 2? emailSplit[1]:false;
        if(email.includes("@") && emailPart2.includes(".") && emailPart2.split(".")[1]){
            respostaForm.innerText = "Mensagem Enviada"
            respostaForm.style.color = "#089708";
            setTimeout(e =>{
                respostaForm.innerText = ""
            },2000)
            inpEmail.value = "";inpNome.value = ""; inpMsg.value = ""; 
        }else{
            respostaForm.innerText = "Email invalido.";
            respostaForm.style.color = "red"
        }
    }
}
const menuMobile = document.querySelector("#bttn-mobile");
menuMobile.addEventListener("click", toggleMenuMobile);
const bttnChangeTheme = document.querySelector("#change-theme");
bttnChangeTheme.addEventListener('click', mudarTema);
const bttnSubmit = document.querySelector("#bttn-enviar");
const respostaForm = document.querySelector("#resposta-form");
bttnSubmit.addEventListener('click', enviarForm)