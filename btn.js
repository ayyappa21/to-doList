var con=document.querySelector('#con')
var btn=document.querySelector('#btn')
 var count=0
btn.addEventListener('click',function(){
    let bt=document.createElement('button')
    bt.innerHTML='Button -'+count
    count=count+1
    con.appendChild(bt)
    bt.addEventListener('click',function(){
        bt.remove()
    })

})