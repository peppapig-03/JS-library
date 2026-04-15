const mylibrary=[]
const body=document.querySelector("body")
function Book(){
    this.id=crypto.randomUUID()
}
function addBookToLibrary(){
    mylibrary.push(new Book())
}
function displayBooks(){
    const card=document.querySelector(".card")
    mylibrary.forEach((book)=>{
        const div=document.createElement("div")
        div.classList.add("book")
        div.textContent=book.id
        card.appendChild(div)
    })
}
function createSideBarFormBox(id, labelName, type){
    let form=document.querySelector(".sideBarForm")
    let formbox=document.createElement("div")
    formbox.classList.add("formBox")
    let label=document.createElement("label")
    let input=document.createElement("input")
    let inputbox=document.createElement("div")
    inputbox.classList.add("inputBox")
    let labelbox=document.createElement("div")
    labelbox.classList.add("inputBox")
    label.setAttribute("for",id)
    input.setAttribute("type",type)
    input.id=id
    label.textContent=`${labelName}:`
    input.placeholder=`${labelName}...`
    labelbox.appendChild(label)
    formbox.appendChild(labelbox)
    inputbox.appendChild(input)
    formbox.appendChild(inputbox)
    form.appendChild(formbox)
}
function createSideBarComboBox(id,labelName,name,array){
    let form=document.querySelector(".sideBarForm")
    let formbox=document.createElement("div")
    formbox.classList.add("formBox")
    form.appendChild(formbox)
    let label=document.createElement("label")
    let labelbox=document.createElement("div")
    labelbox.classList.add("inputBox")
    label.setAttribute("for",id)
    label.textContent=`${labelName}:`
    formbox.appendChild(labelbox)
    labelbox.appendChild(label)
    let selectbox=document.createElement("div")
    selectbox.classList.add("inputBox")
    let select=document.createElement("select")
    select.id=id
    select.name=name
    array.forEach((optionName)=>{
        let option=document.createElement("option")
        option.value=optionName.toLowerCase()
        option.textContent=optionName
        select.appendChild(option)
    })
    selectbox.appendChild(select)
    formbox.appendChild(selectbox)
}
function createSideBar(){
    let sideBar=document.createElement("div")
    sideBar.classList.add("sideBar")
    body.prepend(sideBar)
    let sideBarTitle=document.createElement("div")
    sideBarTitle.classList.add("sideBarTitle")
    sideBarTitle.textContent="Title"
    sideBar.appendChild(sideBarTitle)
    let form=document.createElement("form")
    form.classList.add("sideBarForm")
    sideBar.appendChild(form)
    createSideBarFormBox("author","Author","text")
    createSideBarFormBox("title","Title","text")
    createSideBarFormBox("pageCount","Number of Pages","number")
    createSideBarComboBox("readStatus","Read Status","readStatus",["True","False"])
}
const spawnSideBar=function(){
    if (sidebarPresent==false){
        createSideBar()
        sidebarPresent=true
    } else{
        let sideBar=document.querySelector(".sideBar")
        sideBar.remove()
        sidebarPresent=false
    }
}
let sidebarPresent=false
const submitButton=document.querySelector(".newBook")
submitButton.addEventListener("click",(event)=>spawnSideBar())

displayBooks()
