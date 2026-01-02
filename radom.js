const Random = () => {
    let x = Math.random()/5*window.innerWidth;
    let y = Math.random()/5*window.innerHeight;
    var btn = document.getElementById("btn-no")
    btn.style.position="relative"
    btn.style.top=y+"px"
    btn.style.left=x+"px"
}