let selectButton = document.querySelector('.pbtn');
let selectCount = document.querySelector('.pcount');
let selectButton2 = document.querySelector('.bbtn');
let selectCount2 = document.querySelector('.bcount');
let leader = document.querySelector('.leader');
// let selectTotal = document.querySelector('.total');


let  total=0;

let  count=0

let  count2=0
 
selectButton.addEventListener('click',()=>{
    count=count+1
    selectCount.textContent=count;
    updateLeader();
    // total();
})



selectButton2.addEventListener('click',()=>{
    count2=count2+1
    selectCount2.textContent=count2;
    updateLeader();
    // total();
})


total=count+count2;


function updateLeader() {
    let winner = count > count2 ? "Pizza" :"Burger"
                 

    leader.innerHTML = `<h1>Leader: ${winner}<h1>`;


     
}



// function total(){
//     total+=count+count2;
//     selectTotal.innerHTML=`${total}`;
// }





