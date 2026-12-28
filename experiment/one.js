let selectButton = document.querySelector('.pbtn');
let selectCount = document.querySelector('.pcount');
let selectButton2 = document.querySelector('.bbtn');
let selectCount2 = document.querySelector('.bcount');
let leader = document.querySelector('.leader');
let selectTotal = document.querySelector('.total');
// let submitButton= document.querySelector('.ibtn');
// let text=document.getElementsByClassName('.inputText');


let  total=0;

let  count=0

let  count2=0
 
selectButton.addEventListener('click',()=>{
    count=count+1
    selectCount.textContent=count;
    updateLeader();
    updatetotal();
})



selectButton2.addEventListener('click',()=>{
    count2=count2+1
    selectCount2.textContent=count2;
    updateLeader();
    updatetotal();
})





function updateLeader() {
    let winner = count > count2 ? "Pizza" :"Burger"
                 

    leader.innerHTML = `<h1>Leader: ${winner}<h1>`;


     
}



function updatetotal(){
    total=count+count2;
    selectTotal.innerHTML=`Total:${total}`;
}




// submitButton.addEventListener('click',()=>{
//     let createDiv=document.createElement(div);

//     let  tag1=document.createElement(h2);
//     tag1.textContent=text.value;


//      let  tag2=document.createElement(h2);
//      tag2.textContent=${};

//       let  tag3=document.createElement(button);





// })
