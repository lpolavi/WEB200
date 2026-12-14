// 1. Select the elements
  const button = document.getElementById("myButton");
  const message = document.getElementById("message");
  const keyPressedEl = document.getElementById("key-pressed");
  const hoverOverEl = document.getElementById("hover-over");
  const pageLoadEl = document.getElementById("pageLoad");
  let count = 1;

  // 2. Attach the click event listener
  button.addEventListener("click", (event) => {

    message.textContent = 'Click count: ' + count++;
    console.log("Clicked element:", event.target);
  });

  
    // 2. Attach the key press event listener
  function handleKeyDown(event) {
    const displayKey = event.key === " " ? "Spacebar" : event.key;
    keyPressedEl.textContent = `Last key pressed: "${displayKey}" (code: ${event.code})`;
    // keyReadoutEl.style.borderLeft = "5px solid var(--accent)";
    logEvent(`keydown event fired: key="${displayKey}", code="${event.code}".`);
  }

  function handleMouseOver() {
    hoverOverEl.style.color = "red";
  }

  function handleMouseLeave() {
    hoverOverEl.style.color = "black";
  }
