
    function rateToilet(element, rating) {

  let stars = element.parentElement
    .querySelectorAll("span");

  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.add("active");
    } else {
      star.classList.remove("active");
    }
  });

  let message = element.parentElement
    .nextElementSibling;

  message.innerText =
    "You rated this toilet " + rating + "/5 ⭐";

}

    function findNearbyToilets() {

  if (!navigator.geolocation) {
    alert("Your browser does not support location.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    function(position) {

      let lat = position.coords.latitude;
      let lon = position.coords.longitude;

      let mapUrl =
        `https://www.google.com/maps/search/public+toilets/@${lat},${lon},15z`;

      window.open(mapUrl, "_blank");

    },

    function() {
      alert("Please allow location access!");
    }
  );
}
function searchToilet() {
  let input = document.getElementById("search")
    .value.toLowerCase();

  let toilets = document.querySelectorAll(".toilet");
  let found = 0;

  toilets.forEach(toilet => {
    if (toilet.innerText.toLowerCase().includes(input)) {
      toilet.style.display = "block";
      found++;
    } else {
      toilet.style.display = "none";
    }
  });

  document.getElementById("empty").style.display =
    found === 0 ? "block" : "none";
}
