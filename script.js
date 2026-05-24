let text = "✨ أهلاً بيكي في عالم رورو ✨";
let i = 0;

function typing(){
    if(i < text.length){
        document.getElementById("text").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing,100);
    }
}

typing();

function openPage(){
    alert("🔥 الموقع جامد اوي 🔥");
}