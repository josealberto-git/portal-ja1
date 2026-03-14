let usuarios = [

{user:"master",senha:"123",tipo:"master"},
{user:"admin",senha:"123",tipo:"admin"},
{user:"cliente",senha:"123",tipo:"cliente"}

]

function login(){

let u=document.getElementById("user").value
let s=document.getElementById("senha").value

let encontrado=usuarios.find(x=>x.user==u && x.senha==s)

if(!encontrado){

alert("Login inválido")
return

}

localStorage.setItem("usuario",JSON.stringify(encontrado))

window.location="pages/cliente.html"

}