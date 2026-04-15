const mylibrary=[]
const body=document.querySelector("body")
const card=document.querySelector(".card")
function Book(author,title,pageCount,readStatus){
    this.id=crypto.randomUUID()
    this.author=author
    this.title=title
    this.pageCount=pageCount
    this.readStatus=readStatus
}
function addBookToLibrary(author,title,pageCount,readStatus){
    mylibrary.push(new Book(author,title,pageCount,readStatus))
}
function changeReadStatus(book){
    const bookCard=document.querySelector(".book:last-of-type")
    const button=document.createElement("button")
    bookCard.appendChild(button)
    button.classList.add("changeReadStatus")
    button.textContent="Delete Book"
    button.addEventListener("click",(event)=>{
        const index=mylibrary.indexOf(book)
        mylibrary.splice(index,1)
        displayBooks()
    })
}
function deleteBookButton(book){
    const bookCard=document.querySelector(".book:last-of-type")
    const button=document.createElement("button")
    bookCard.appendChild(button)
    button.classList.add("deleteBookButton")
    button.textContent="Delete Book"
    button.addEventListener("click",(event)=>{
        const index=mylibrary.indexOf(book)
        mylibrary.splice(index,1)
        displayBooks()
    })
}
function displaySingleBook(book){
    const bookdiv=document.createElement("div")
    bookdiv.classList.add("book")
    const div=document.createElement("div")
    div.classList.add("bookInfo")
    bookdiv.appendChild(div)
    div.appendChild(document.createTextNode(`Book id: ${book.id}`))
    div.appendChild(document.createElement("br"))
    div.appendChild(document.createTextNode(`Author: ${book.author}`))
    div.appendChild(document.createElement("br"))
    div.appendChild(document.createTextNode(`Title: ${book.title}`))
    div.appendChild(document.createElement("br"))
    div.appendChild(document.createTextNode(`Page Count: ${book.pageCount}`))
    div.appendChild(document.createElement("br")) 
    div.appendChild(document.createTextNode(` Read Status: ${book.readStatus}`))
    div.appendChild(document.createElement("br"))  
    card.appendChild(bookdiv)
}
function displayBooks(){
    while (card.lastElementChild.classList.contains("book")){
        card.lastElementChild.remove()
    }
    mylibrary.forEach((book)=>{
        displaySingleBook(book)
        deleteBookButton(book)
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
    input.name=id
    label.textContent=`${labelName}:`
    input.placeholder=`${labelName}...`
    labelbox.appendChild(label)
    formbox.appendChild(labelbox)
    inputbox.appendChild(input)
    formbox.appendChild(inputbox)
    form.appendChild(formbox)
}
function createSideBarComboBox(id,labelName,array){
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
    select.name=id
    array.forEach((optionName)=>{
        let option=document.createElement("option")
        option.value=optionName
        option.textContent=optionName
        select.appendChild(option)
    })
    selectbox.appendChild(select)
    formbox.appendChild(selectbox)
}
function createSideBarSubmitButton(){
    let form=document.querySelector(".sideBarForm")
    let submitButton=document.createElement("input")
    submitButton.type="submit"
    form.appendChild(submitButton)
    submitButton.value="Create New Book"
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
    createSideBarComboBox("readStatus","Read Status",["Read","Not Read"])
    createSideBarSubmitButton()
    form.addEventListener("submit",(event)=>{
        event.preventDefault()
        const data=new FormData(form)
        addBookToLibrary(data.get("author"),data.get("title"),data.get("pageCount"),data.get("readStatus"))
        displayBooks()
        spawnSideBar()
    })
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
const newBookButton=document.querySelector(".newBook")
newBookButton.addEventListener("click",(event)=>spawnSideBar())

