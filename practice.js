

let button1=document.getElementById("btn1")
button1.addEventListener("click",()=>{
    let input1=document.getElementById("inp1").value
    console.log(input1)

    let unorder=document.getElementsByClassName("ul")[0]
    let element=document.createElement("li")
    let res1=document.createElement("div")
    let res2=document.createElement("div")

    res1.classList.add("res1")
    res1.innerHTML= `<h4>${input1}</h4>`
    res2.classList.add("res2")
    res2.innerHTML=`<button class="btn2">delete</button> <button class="btn3">completed</button>`

    element.append(res1)
    element.append(res2)
    unorder.append(element)
    document.getElementById("inp1").value=""

    let btn3=element.querySelector(".btn3")
    btn3.addEventListener("click",()=>{
        if(btn3.style.backgroundColor==="white" || btn3.style.backgroundColor===""){
            btn3.style.backgroundColor="green"
        }
        else
            btn3.style.backgroundColor="white"
    })

    let remove=element.querySelector(".btn2")
    remove.addEventListener("click",()=>{
        element.remove()
    })
})