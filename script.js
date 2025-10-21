const parent = document.querySelector('.main-container');

parent.addEventListener('click', (e)=>{
    const child = e.target;
    console.log("clicked",child)
    document.body.style.backgroundColor = child.id;
})