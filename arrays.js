// Datset array
let items = ["Hat", "shoes","glasses"];

// Add input item to array
function addItem() {
    const input = document.getElementById("inputItem");
    if (input.value.trim() !== "") {
      items.push(input.value.trim());
      input.value = ""; // Clear input box
      displayArray();
    }
  }

  function removeItem(){
    const input = document.getElementById("inputItem");
    if (input.value.trim() !== "") {
        let index = items.indexOf(input.value.trim());
        console.log("index = " + index);
        if(index >=0){
            items.splice(index,1);
            input.value = ""; // Clear input box
            displayArray();
        }else{
            document.getElementById("message").innerText = "Item not found";
            input.value = ""; // Clear input box
        }
    }
  }

  function sort() {
    items.sort();
    displayArray();
  }
