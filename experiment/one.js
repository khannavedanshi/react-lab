let selectButton = document.querySelector('.pbtn');
let selectCount = document.querySelector('.pcount');
let selectButton2 = document.querySelector('.bbtn');
let selectCount2 = document.querySelector('.bcount');
let leader = document.querySelector('.leader');
let selectTotal = document.querySelector('.total');
// select  add button  
let  AddButton=document.querySelector('.addButton');
let ContainerDiv=document.querySelector('.container')


//selecting input 
let  selectInput=document.querySelector('.inputText');

// extract value  from input  


//when someone  click on add  button 

AddButton.addEventListener('click',()=>{

    let createDiv=document.createElement('div');

    //create tag for  dish and  put dynamic dish in it  

    //create tag  for count  and  when vote  button clicks count  would update initialise count
    //with 0 initially  


      let inputValue = selectInput.value;

    let dishTag=document.createElement('h2');
    dishTag.textContent=inputValue;

    let  countTag=document.createElement('h2');
     countTag.textContent=0;

    let  voteButton=document.createElement('button');
    voteButton.textContent="Vote";

// createDiv.style.display=flex;
// createDiv.style.flexDirection=row;




console.log(inputValue);

createDiv.append(dishTag)

createDiv.append(countTag)

createDiv.append(voteButton)


ContainerDiv.append(createDiv);

})


// ContainerDiv.append(createDiv);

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






























