/*1. Управління списком товарів*/

const products = [
  "Laptop",
  "Phone",
  "Tablet",
  "Headphones",
  "Monitor",
  "Keyboard",
];

function addProduct(array, product) {
  array.push(product);
  return array.length;
}

function removeProduct(array, product) {
  let indexProduct = array.indexOf(product);

  if (indexProduct !== -1) {
    array.splice(indexProduct, 1);
  } else {
    console.log(`Товар "${product}" не знайдено.`);
  }
}

function replaceProduct(array, oldProduct, newProduct) {
  let index = array.indexOf(oldProduct);

  if (index !== -1) {
    array.splice(index, 1, newProduct);
  } else {
    console.log(`Товар "${oldProduct}" не знайдено`);
  }
}

function checkProduct(array, product) {
  return array.includes(product);
}

function getProducts(array) {
  return array.join(", ");
}

addProduct(products, "Playstation");
addProduct(products, "SteamDeck");
removeProduct(products, "Phone");
replaceProduct(products, "Keyboard", "Dualsense");
console.log(checkProduct(products, "Keyboard"));
console.log(checkProduct(products, "Tablet"));
console.log(getProducts(products));

/*2. Аналіз списку оцінок*/

const scores = [85, 92, 67, 100, 74, 58, 91, 76, 88];

function getScores(array) {
  for (let value of array) {
    console.log(value);
  }
}
getScores(scores);

function getPassedScores(array) {
  let passedScore = [];

  for (let score of array) {
    if (score >= 70) {
      passedScore.push(score);
    }
  }
  return passedScore;
}
console.log(getPassedScores(scores));

function getTopScores(array, count) {
  if (count <= 0) {
    return [];
  }
  return array.slice(-count);
}

function removeLowestScore(array) {
  let lowestScore = array[0];
  let lowestIndex = 0;

  for (let i = 1; i < array.length; i++) {
    if (array[i] < lowestScore) {
      lowestScore = array[i];
      lowestIndex = i;
    }
  }
  array.splice(lowestIndex, 1);

  return lowestScore;
}

console.log(removeLowestScore(scores));

/*3.Обробка повідомлень*/

const messages = "Hello|How are you?|See you tomorrow|Good morning|Thank you";

function getMessages(string) {
  let newMessage = string.split("|");
  return newMessage;
}
console.log(getMessages(messages));

function getMessagesCount(string) {
  return string.split("|").length;
}

console.log(getMessagesCount(messages));

function findMessage(string, message) {
  return string.split("|").includes(message);
}

console.log(findMessage(messages, "Thank you"));
console.log(findMessage(messages, "Good evening"));

function removeMessage(string, message) {
  let messageArr = string.split("|");
  let index = messageArr.indexOf(message);

  if (index !== -1) {
    messageArr.splice(index, 1);
  }
  return messageArr.join("|");
}

console.log(removeMessage(messages, "Hello"));
console.log(removeMessage(messages, "Goodbye"));

/*4. Управління чергою клієнтів*/

const clients = ["Anna", "John", "Kate", "Michael", "Sophia"];

function addClient(array, client) {
  array.push(client);
}

function addVIPClient(array, client) {
  array.unshift(client);
}

function serveClient(array) {
  return array.shift();
}

function cancelLastClient(array) {
  return array.pop();
}

function getClients(array) {
  return array.join(" → ");
}

addClient(clients, "Lisa");
addClient(clients, "Dean");
addVIPClient(clients, "Sam");
console.log("Обслуговано:", serveClient(clients));
console.log("Обслуговано:", serveClient(clients));
console.log("Скасовано:", cancelLastClient(clients));
console.log("Поточна черга:", getClients(clients));
