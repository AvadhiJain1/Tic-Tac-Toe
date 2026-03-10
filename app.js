let boxes=document.querySelectorAll(".box");
let resetbutton=document.querySelector("#reset-btn");
let winner=document.querySelector("#msg");
let playerX=true;
let winningPattern=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,4,8],
[2,4,6],
[0,3,6],
[1,4,7],
[2,5,8]
];
resetbutton.addEventListener("click",()=>{
    boxes.forEach((box)=>{
            box.innerHTML="";
            box.disabled=false;
    playerX=true;
    });
});
boxes.forEach((box)=> {
  box.addEventListener("click",()=>{
    if(playerX){
        box.innerHTML="X";
        playerX=false;
    }
    else{
        box.innerHTML="O";
        playerX=true;
    }
    box.disabled=true;
    checkWinner();
  })  
});
const checkWinner=()=>{
    for(let pattern of winningPattern){
        let pos1=boxes[pattern[0]].innerHTML;
        let pos2=boxes[pattern[1]].innerHTML;
        let pos3=boxes[pattern[2]].innerHTML;

        if(pos1!=""&&pos2!=""&&pos3!=""){
            if(pos1===pos2 &&pos2===pos3){
                winner.innerHTML=pos1;
            }
        }
    }
  }