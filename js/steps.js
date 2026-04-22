const dropdowns = document.querySelectorAll(".HeroCalendar__dropdown");

dropdowns.forEach((dropdown) => {
  const total = dropdown.querySelector("#total");
  const adults = dropdown.querySelector("#adults");
  const children = dropdown.querySelector("#children");
  const baby = dropdown.querySelector("#baby");
  const room = dropdown.querySelector("#room");
  const dropdownBtn = dropdown.querySelector(".HeroCalendar__dropdown-title");
  const dropdownClose = dropdown.querySelector(".button");

  const dropdownContent = dropdown.querySelector(
    ".HeroCalendar__dropdown-content"
  );
  const inputsWrapper = dropdown.querySelectorAll(
    ".HeroCalendar__dropdown-item"
  );

  if (dropdown) {
    dropdownBtn.onclick = () => {
      dropdownContent.classList.toggle("active");
      dropdownBtn.classList.toggle("active");
      body.classList.toggle("hide");
      header.classList.toggle("hide");

    };
    dropdownClose.onclick = () => {
      dropdownContent.classList.remove("active");
      dropdownBtn.classList.remove("active");
      body.classList.remove("hide");
      header.classList.remove("hide");

    };
    inputsWrapper.forEach((item) => {
      const minusBtn = item.querySelector(".minus");
      const plusBtn = item.querySelector(".plus");
      const input = item.querySelector("input");
      if (input.value <= 0) {
        minusBtn.disabled = true;
      }
      minusBtn.onclick = () => {
        if (input.value <= 0 || (input.id === "adults" && input.value <= 1)) {
          minusBtn.disabled = true;
        } else {
          input.value--;
          updateTotal(); // Call the function to update the total
          if (input.value <= 0) {
            minusBtn.disabled = true;
          }
        }
      };
      plusBtn.onclick = () => {
        input.value++;
        minusBtn.disabled = false;
        updateTotal(); // Call the function to update the total
      };
    });

    // Function to update the total
    function updateTotal() {
      if (
        parseInt(adults.value) === 0 &&
        parseInt(children.value) + parseInt(baby.value) !== 0
      ) {
        total.value =
          adults.value +
          " dospělí " +
          (parseInt(children.value) + parseInt(baby.value)) +
          " dětí";
      } else if (
        parseInt(adults.value) !== 0 &&
        parseInt(children.value) + parseInt(baby.value) === 0
      ) {
        total.value =
          adults.value +
          " dospělí " +
          (parseInt(children.value) + parseInt(baby.value)) +
          " dětí";
      } else if (
        parseInt(adults.value) !== 0 &&
        parseInt(children.value) + parseInt(baby.value) !== 0
      ) {
        total.value =
          adults.value +
          " dospělí " +
          (parseInt(children.value) + parseInt(baby.value)) +
          " dětí";
      } else {
        total.value = "2 dospělí 0 dětí";
      }
      total.value += " " + room.value + " pokoj";
    }
  }
});

// easypick calendar start
const picker = new easepick.create({
  element: "#checkin",
  // css: [
  //   "https://cdn.jsdelivr.net/npm/@easepick/bundle@1.2.0/dist/index.css",
  // ],
  css: ["css/main.css"],
  zIndex: 10,
  format: "DD.MM.YYYY",
  grid: 2,
  calendars: 2,
  lang: "cs-CZ",
  RangePlugin: {
    elementEnd: "#checkout",
    delimiter: ".",
    locale: {
      one: "noc",
      few: "nocí",
      other: "nocí",
    },
  },

  plugins: ["RangePlugin"],
});
const heroCalendar2 = document.getElementById("heroCalendar2");
if (heroCalendar2) {
  const picker2 = new easepick.create({
    element: "#checkin2",
    // css: [
    //   "https://cdn.jsdelivr.net/npm/@easepick/bundle@1.2.0/dist/index.css",
    // ],
    css: ["css/main.css"],
    zIndex: 10,
    format: "DD.MM.YYYY",
    grid: 2,
    calendars: 2,
    lang: "cs-CZ",
    RangePlugin: {
      elementEnd: "#checkout2",
      delimiter: ".",
      locale: {
        one: "noc",
        few: "nocí",
        other: "nocí",
      },
    },

    plugins: ["RangePlugin"],
  });
  // easypick calendar end
}
