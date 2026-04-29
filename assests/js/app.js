const cl = console.log;
const movie = document.getElementById('movie')
function onchangehandl(e){
    let val = e.target.value
    
    let selectall = [...document.querySelectorAll('.all')]
    selectall.forEach(ele=>ele.classList.add('d-none'))
    let showall =[...document.querySelectorAll('.' + val)]
    showall.forEach(ele => ele.classList.remove('d-none'))
}
movie.addEventListener('change' , onchangehandl)