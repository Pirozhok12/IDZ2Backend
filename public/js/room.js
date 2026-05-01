const params = new URLSearchParams(globalThis.location.search);
const roomId = params.get("id");


let socket = io();



function pressdBtnStart() {
  socket.emit('game:start', roomId);
}

socket.on('game:started', () => {
  document.getElementById("btnStart").style.display = "none";
  document.getElementById("btnLose").style.display = "block";

  let li = document.createElement("li");
  li.textContent = "Game Start";
  document.getElementById("messages").appendChild(li);
});

function pressdBtnLose() {
  socket.emit('game:skip', roomId);
}

socket.on('game:over', (data) => {
  let li = document.createElement("li");
  li.textContent = "Winner: " + data.winner;
  document.getElementById("messages").appendChild(li);
  document.getElementById("btnLose").style.display = "none";
});

socket.on('connect', () => {
  
  document.getElementById("btnLose").style.display = "none";
  if (!roomId) {
    console.warn("gameId не найден");
    return;
  }

  socket.emit('startCreateRoom', roomId);
  socket.emit('joinRoom', roomId);
});


socket.on('infoData', (data) => {

  document.getElementById("btnStart").style.display = "none";


  const { host, users, roomId } = data;

  let usersField = document.getElementById("usersField");
  usersField.textContent = "all users: " + users;
  let hostField = document.getElementById("hostField");
  hostField.textContent = "host: " + host;
  let userIdField = document.getElementById("userIdField");
  userIdField.textContent = "You: " + socket.id;
  let roomIdField = document.getElementById("roomIdField");
  roomIdField.textContent = "Room ID: " + roomId;

  if (host === socket.id && users >= 2) {
    document.getElementById("btnStart").style.display = "block";
  }

});

socket.on("forceLeave", () => {
  globalThis.close();
  globalThis.location.href = "about:blank";
});

document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();

  if (!roomId) {
    console.warn("roomId отсутствует");
    return;
  }

  socket.emit('send message', {
    roomId: roomId,
    userId: socket.id,
    msg: document.getElementById("m").value
  });

  document.getElementById("m").value = "";
});

socket.on('receive message', function (data) {
  let li = document.createElement("li");
  li.textContent = data.msg;
  console.log(data);
  document.getElementById("messages").appendChild(li);
});

