document.getElementById("next").onclick = function () {
  let lists = document.querySelectorAll(".item");
  document.getElementById("slide").appendChild(lists[0]);
};

document.getElementById("prev").onclick = function () {
  let lists = document.querySelectorAll(".item");
  document.getElementById("slide").prepend(lists[lists.length - 1]);
};

var lineBreaksElement = document.getElementById("lineBreaks");
for (var i = 0; i < 46; i++) {
  lineBreaksElement.innerHTML += "<br>";
}
