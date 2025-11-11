// Calculate program

var user=document.getElementById("user")
var calculator=document.getElementById("calculator")


function toDisplay(input){
    user.value+=input; //user.value=user.value+input
}

function toClear(){
    user.value=' ';
}

function toCalculate(){
    try{
        user.value=eval(user.value)
        console.log(user.value)
    }
    catch(error){
        user.value="Error"
    }
    
}
function todelete(){

}