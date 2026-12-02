// =========================================================
// universities.js - search and filters on universities.html
// Every card (li.uni-item) has data-* attributes:
//   data-name="..."  data-type="public|private"
//   data-city="..."  data-fields="business technology ..."
// We compare them with the form values and hide cards that
// do not match. If GSAP Flip is loaded, the remaining cards
// slide smoothly to their new places.
// =========================================================

const searchInput = document.querySelector("#search");
const typeSelect = document.querySelector("#type-filter");
const citySelect = document.querySelector("#city-filter");
const fieldSelect = document.querySelector("#field-filter");
const items = document.querySelectorAll(".uni-item");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const resetButton = document.querySelector("#reset-filters");

// Can we animate? Only if Flip loaded and the user allows motion.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canAnimate = window.gsap && window.Flip && !reduceMotion;
if (canAnimate) gsap.registerPlugin(Flip);


// Decide if one card matches the current search and filters
function matches(item) {
  const searchText = searchInput.value.trim().toLowerCase();
  const name = item.dataset.name.toLowerCase();
  const city = item.dataset.city.toLowerCase();
  const fields = item.dataset.fields;

  const matchesSearch = name.includes(searchText) || city.includes(searchText) || fields.includes(searchText);
  const matchesType = typeSelect.value === "all" || item.dataset.type === typeSelect.value;
  const matchesCity = citySelect.value === "all" || item.dataset.city === citySelect.value;
  const matchesField = fieldSelect.value === "all" || fields.split(" ").includes(fieldSelect.value);

  return matchesSearch && matchesType && matchesCity && matchesField;
}


// The Flip animation that is playing right now (if any)
let currentFlip = null;

// Show or hide every card, then update the count and the empty message
function filterUniversities() {
  // 1. Remember where every card is now (for the Flip animation).
  //    If the user types fast, stop the old animation so the new one
  //    starts from where the cards are right now.
  let state = null;
  if (canAnimate) {
    state = Flip.getState(items);
    if (currentFlip) currentFlip.kill();
  }

  // 2. Show or hide the cards
  let visibleCount = 0;
  items.forEach(function (item) {
    const show = matches(item);
    item.hidden = !show;
    if (show) visibleCount = visibleCount + 1;
  });

  // 3. Animate the cards from their old place to the new one
  if (canAnimate) {
    currentFlip = Flip.from(state, {
      duration: 0.3,
      ease: "expo.out",
      // Cards that appear fade and grow in slightly
      onEnter: function (elements) {
        return gsap.fromTo(elements, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.25, ease: "expo.out" });
      }
    });
  }

  // 4. Update the text "Showing X of Y universities"
  resultCount.textContent = "Showing " + visibleCount + " of " + items.length + " universities";

  // 5. Show the "no results" box when nothing matches
  emptyState.hidden = visibleCount > 0;
}


// Put every filter back to "all" and clear the search box
function resetFilters() {
  searchInput.value = "";
  typeSelect.value = "all";
  citySelect.value = "all";
  fieldSelect.value = "all";
  filterUniversities();
  searchInput.focus();
}


// A link like universities.html?city=Prizren (from the home page)
// pre-selects that city when the page opens.
function readCityFromAddress() {
  const params = new URLSearchParams(window.location.search);
  const city = params.get("city");
  if (city && citySelect.querySelector('option[value="' + city + '"]')) {
    citySelect.value = city;
  }
}


// Run the filter whenever the user types or changes a dropdown
searchInput.addEventListener("input", filterUniversities);
typeSelect.addEventListener("change", filterUniversities);
citySelect.addEventListener("change", filterUniversities);
fieldSelect.addEventListener("change", filterUniversities);
resetButton.addEventListener("click", resetFilters);

// Pressing Enter in the search box should not reload the page
document.querySelector(".toolbar").addEventListener("submit", function (event) {
  event.preventDefault();
});

// Run once when the page opens
readCityFromAddress();
filterUniversities();
