let outputText = "";


let isSpeaking = false;




// GENERATE TABLE


document
.getElementById("form")
.addEventListener("submit", function(e){


  e.preventDefault();


  const num = document
    .getElementById("num")
    .value;


  const num1 = document
    .getElementById("num1")
    .value;


  const table = document
    .getElementById("table");


  table.innerText = "";


  // Validation


  if(num === "" || num1 === ""){


    table.innerText = "Please enter values";


    return;
  }


  if(isNaN(num) || isNaN(num1)){


    table.innerText = "Invalid input";


    return;
  }


  let i = 1;


  outputText = "";


  while(i <= Number(num1)){


    outputText += 
    `${num} × ${i} = ${Number(num) * i}\n`;


    i++;
  }


  table.innerText = outputText;


});








// SPEAKER BUTTON


document
.getElementById("speakBtn")
.addEventListener("click", function(){


  if(outputText === ""){


    alert("Generate table first");


    return;
  }


  // STOP SPEAKING


  if(isSpeaking){


    window.speechSynthesis.cancel();


    isSpeaking = false;


    this.innerText = "🔊 Speak";


  }


  // START SPEAKING


  else{


    let speechText = outputText.replace(/×/g, "into");


    const speech = new SpeechSynthesisUtterance(
      speechText
    );


    speech.rate = 1;


    speech.pitch = 1;


    speech.volume = 1;


    window.speechSynthesis.speak(speech);


    isSpeaking = true;


    this.innerText = "🛑 Stop";






    // WHEN SPEECH ENDS


    speech.onend = () => {


      isSpeaking = false;


      document
      .getElementById("speakBtn")
      .innerText = "🔊 Speak";


    };


  }


});