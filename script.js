var main=document.querySelector("main")
var btn=document.querySelector("button")

btn.addEventListener('click', function()
{
    var div=document.createElement("div")

    var r=Math.floor(Math.random()*256)
    var g=Math.floor(Math.random()*256)
    var b=Math.floor(Math.random()*256)

    var x=Math.floor(Math.random()*100)
    var y=Math.floor(Math.random()*100)
    var r=Math.floor(Math.random()*360)

    div.style.height='50px'
    div.style.width='50px'
    div.style.backgroundColor=`rgb(${r},${g},${b})`

    div.style.position='absolute'
    div.style.top=x+"%"
    div.style.left=y+"%"
    div.style.rotate=r+"deg"

    main.appendChild(div)
})