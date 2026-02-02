function handleEnter(event) {
  if (event.key === "Enter") {
    reply();
  }
}

function reply() {
  let input = document.getElementById("userInput");
  let chat = document.getElementById("chat");
  let text = input.value.trim();

  if (text === "") return;

  // User message
  let userBox = document.createElement("div");
  userBox.className = "user";
  userBox.innerText = text;
  chat.appendChild(userBox);

  // Bot reply
  let answer = "بښنه غواړم، زمونږ په سیستم کی لا تروسه دا سوال نه دی جواب شوی که تاسو زمونږ لپاره کومه خاص نظر لری نو ما ته میسج وکړی ۰۷۷۹۲۹۸۷۲۹";

  if (text.includes("سلام")) {
    answer = "وعليکم سلام! 😊";
  } else if (text.includes("نوم")) {
    answer = "زما نوم زبیر احمد شاهین.";
  } else if (text.includes("څنګه يې")) {
    answer = "زه ښه یم، مننه!";
  } else if (text.includes("مننه")) {
    answer = "هر کله راشی! 🌸";
  } else if (text.includes("شاهین څوک دی")) {
    answer = "شاهین زما تخلص دي 🌸";
  } else if (text.includes("ZBR")) {
    answer = " Zubairدا زما ده نوم شارکت ده ZBR";
  } else if (text.includes("زبیر څوک دی")) {
    answer = "زبیر زما نوم دی که نور معلومات غواړی نو زما شماره دغه ده ۰۷۷۹۲۹۸۷۲۹";
  }else if (text.includes("ستا نمبر")) {
    answer = "۰۷۷۹۲۹۸۷۲۹";
  }else if (text.includes("د جوړولو کال")) {
    answer = "۲۰۲۶ کال";
  }


  let botBox = document.createElement("div");
  botBox.className = "bot";
  botBox.innerText = answer;
  chat.appendChild(botBox);

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
}