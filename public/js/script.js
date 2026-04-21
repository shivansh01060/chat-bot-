var sendBT = document.getElementById("sendbutton");
var textbox = document.getElementById("textbox");
var chatEl = document.getElementById("chat-container");
var ArrOfResponses = [
  { mes: "hi", res: "hello" },
  { mes: "what is your name", res: "My name is chat bot" },
  { mes: "thank you", res: "welcome" },
  { mes: "bye", res: "good bye have a nice day" },
  { mes: "how are you", res: "i am great,how are you" },
];
//............................................................
function sendMessage(userMessage) {
  var messageElement = document.createElement("div");
  messageElement.innerHTML =
    "<span>You: </span>" + "<span>" + userMessage + "</span>";
  chatEl.appendChild(messageElement);
  messageElement.style.textAlign = "right";
  messageElement.style.margin = "10px";
}
//............................................................
function chatBot_Response(userMessage) {
  var chatBotresponse = "";
  if (userMessage.length > 5 || userMessage == "hi") {
    var answer = ArrOfResponses.filter((val) =>
      val.mes.includes(userMessage.toLowerCase())
    );
    if (answer.length > 0) {
      var ans = answer[0].res;
      chatBotresponse = ans;
    } else {
      chatBotresponse = "please a different message";
    }
  } else {
    chatBotresponse = "please send a different message";
  }
  var messageElement = document.createElement("div");
  messageElement.innerHTML =
    "<span>ChatBot: </span>" + "<span>" + chatBotresponse + "</span>";
  setTimeout(() => {
    chatEl.appendChild(messageElement);
    chatEl.scrollTop = chatEl.scrollHeight;
  }, 1000);

  messageElement.style.margin = "5px";
}
//............................................................
sendBT.addEventListener("click", function (e) {
  var userMessage = textbox.value;
  if (userMessage == "") {
    alert("PLEASE ENTER A MESSAGE !!!");
  } else {
    let utm = userMessage.trim();
    userMessage = utm;
    sendMessage(utm);
    chatBot_Response(utm);
    textbox.value = "";
  }
});
