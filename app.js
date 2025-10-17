let cursor = document.querySelector('.cursor')
let smallcursor = document.querySelector('.smallcursor')

window.addEventListener('mousemove' , function(event){
  let top = event.pageY
  let left = event.pageX

  cursor.style.top = `${top}px`
  cursor.style.left =`${left}px` 
  smallcursor.style.top = `${top}px`
  smallcursor.style.left =`${left}px` 

})

let darkModeBtn = document.querySelector('.darkModeBtn')
let body = document.querySelector('body')




darkModeBtn.addEventListener('click' , function(){
 body.classList.toggle('darkmode');
 
})

