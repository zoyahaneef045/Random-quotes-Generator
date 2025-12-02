let quotes =["Success is the sum of small efforts—repeated day in and day out.","The only place where success comes before work is in the dictionary.",
"The most certain way to succeed is always to try just one more time.","Success seems to be largely a matter of hanging on after others have let go." ,"If you get tired, learn to rest – not to quit!","Sharing Is Caring! ♥ Thank You!",
];

let quotepara = document.getElementById("quotes");//DOM = document object module
let btn = document.getElementById("generate");

btn.onclick = ()=>{
  let randomQuotes = Math.floor(Math.random()* quotes.length);// 0-10 
  quotepara.textContent = quotes[randomQuotes]
}