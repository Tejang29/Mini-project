const randomcolor= function(){
    const hex='0123456789ABCDEF';
    let color='#';
    for(let i=0;i<6;i++){
        color +=hex[Math.floor(Math.random()*16)]
    }
return color;
}
let intervalID
const startchangeingcolor=function(){
    function changebackground(){
        document.body.style.backgroundColor=randomcolor();
    }
  intervalID = setInterval(changebackground,1000)
}
const stopchangeingcolor=function(){
    clearInterval(intervalID)
}
document.querySelector('#start').addEventListener('click',startchangeingcolor)
document.querySelector('#stop').addEventListener('click',stopchangeingcolor)
