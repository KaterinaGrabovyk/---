// Імітація бази даних човнів
var boats = [
  { id: 0, title: "Судно 1", lat: 36.0, long: -123.0 },
  { id: 1, title: "Судно 2", lat: 26.0, long: -79.0 },
  { id: 2, title: "Судно 3", lat: 34.0, long: 141.0 },
  { id: 3, title: "Судно 4", lat: -34.0, long: 152.0 },
];

const map = L.map("map").setView([0, 0], 2);

L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
  attribution: "© OpenStreetMap & CartoDB contributors",
}).addTo(map);

let currentMarker = null;
let currentCircle = null;

function showBoatLocation(boat) {
  if (currentMarker) {
    map.removeLayer(currentMarker);
  }
  if (currentCircle) {
    map.removeLayer(currentCircle);
  }
  currentMarker = L.marker([boat.lat, boat.long]).addTo(map);
  currentCircle = L.circle([boat.lat, boat.long], {
    radius: 5000,
    color: "blue",
    fillOpacity: 0.1,
  }).addTo(map);

  var featureGroup = L.featureGroup([currentMarker, currentCircle]);
  map.fitBounds(featureGroup.getBounds());
}

$(function () {
  // Заповнюю список суден та додаю кліки
  var $list = $("#boatsList");
  boats.forEach(function (boat) {
    var $li = $("<li>")
      .text(boat.title)
      .css("cursor", "pointer")
      .on("click", function () {
        showBoatLocation(boat);
      });
    $list.append($li);
  });

  // Показати позицію першого судна
  if (boats.length > 0) {
    showBoatLocation(boats[0]);
  }

  // Заповнення dropdown у формі
  var $boatSelect = $("#boatSelect");
  boats.forEach(function (boat) {
    var $option = $("<option>").val(boat.title).text(boat.title);
    $boatSelect.append($option);
  });

  // Відкриття/закриття модального вікна
  $("#openModalBtn").on("click", function () {
    $("#modal").show();
  });

  $("#closeModal").on("click", function () {
    $("#modal").hide();
  });

  $(window).on("click", function (event) {
    if (event.target.id === "modal") {
      $("#modal").hide();
    }
  });

  // Масив для повідомлень
  var messages = [];

  $("#messageForm").on("submit", function (e) {
    e.preventDefault();

    var text = $.trim($("#messageText").val());
    var boatName = $boatSelect.val();
    var date = new Date();

    if (text && boatName) {
      messages.push({
        text: text,
        boat: boatName,
        date: date.toISOString(),
      });

      alert("Повідомлення відправлено!");

      this.reset();
      $("#modal").hide();

      console.log("Відправлені повідомлення:", messages);
    }
  });
});
