const accordionitems = document.querySelectorAll(".accordion-item");
accordionitems.forEach((item) =>{

    const content = item.querySelector(".accordion-content");
    const header = item.querySelector(".accordion-header");
    const togglebutton = item.querySelector(".toggle-icon")

    header.addEventListener("click",()=>{
        content.classList.toggle("active");

    if(content.classList.contains("active")){
        togglebutton.innerHTML="-"
        }else{
            togglebutton.innerHTML = "+"
        }

    })
})
