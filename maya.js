let btn = document.querySelector("button");
let inp = document.querySelector("input[type='text']");
window.onload = intialize()
let check = document.querySelector("input[type='checkbox']");
let table = document.querySelector("table");
btn.addEventListener("click" , (eo) => {
   eo.preventDefault()
   document.querySelector("tbody").innerHTML += `
   
     <tr>
                    <td><input class="check" type="checkbox" name="" id=""></td>
                    <td>${inp.value}</td>
                    <td>Progress...</td>
                    <td><i class="fa-solid fa-trash"></i></td>
                </tr>
   `;

   localStorage.task += inp.value
   intialize()
   
})



function intialize() {
   inp.value = "";
   inp.focus();
}

table.addEventListener("click" , (eo) => {
   
   if(eo.target.classList.contains("check")){
    eo.target.parentElement.nextElementSibling.classList.toggle("line");
    if(eo.target.parentElement.nextElementSibling.nextElementSibling.textContent == "Progress..."){
      eo.target.parentElement.nextElementSibling.nextElementSibling.textContent = "Completed!!!";}
      else{
         eo.target.parentElement.nextElementSibling.nextElementSibling.textContent = "Progress...";
      }
   }
   if(eo.target.classList.contains("fa-trash"))
         eo.target.parentElement.parentElement.remove()
})