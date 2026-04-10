const mylibrary=[]
function Book(){
    this.id=crypto.randomUUID()
}
function addBookToLibrary(){
    mylibrary.push(new Book())
}
function displayBooks(){
    const body=document.querySelector("body")
    mylibrary.forEach((book)=>{
        const div=document.createElement("div")
        div.style.height="100px"
        div.style.width="200px"
        div.style.backgroundColor="green"
        div.style.color="orange"
        div.textContent=book.id
        div.style.fontSize="20px"
        div.style.margin="10px"
        div.style.padding="10px"
        body.appendChild(div)
    })
}
for(let i=0;i<5;i++){
    addBookToLibrary()
}
displayBooks()
