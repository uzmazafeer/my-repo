 let numInput= document.getElementById("numInput") as HTMLInputElement; 
let checkBtn= document.getElementById("btn") as HTMLButtonElement;
checkBtn.addEventListener("click", () => {
     let value = Number(numInput.value);
    
    
  
    if (value % 2 === 0) {
        alert(value + " is an even number.");
    } else if(value % 2 !== 0){
        alert(value + " is an odd number.");
    }
});

