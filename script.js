//selecting popup-box, popup-overlay, button
var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addpopupbutton=document.getElementById("add-popup-button")
addpopupbutton.addEventListener("click",function()
{
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})
//select cancel popup
var cancelpopup=document.getElementById("cancel-popup")
cancelpopup.addEventListener("click",function()
{
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"

})

//selecting  container, addbook book title, book author, book description
var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktitleinput=document.getElementById("book-title-input")
var bookauthorinput=document.getElementById("book-author-input")
var bookDescriptioninput=document.getElementById("book-Description-input")

 addbook.addEventListener("click",function(event)
{
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitleinput.vale}</h2>
            <h5>${bookauthorinput.vale}</h5>
            <p>${bookDescriptioninput.value}</p>
<button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})
function deletebook(event)
{
    event.target.parentElement.remove()

}
 