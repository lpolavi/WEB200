const outputElement = document.getElementById('text');
 const pageLoadEl = document.getElementById("loading");

 async function loadData(){

 

 try {
    
    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    // 2. Check if the HTTP request was successful
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    
    const data = await response.json();

    console.log(data);
    let firstRow = "\n"
    for (let i = 0; i < data.length; i++) {
    firstRow += "==============================\n";
    firstRow += "id: " + data[i].id;
    firstRow += "\nname: " + data[i].name;
    firstRow += "\nusername: " + data[i].username;
    firstRow += "\nemail: " + data[i].email;
    firstRow += "\naddress: " + data[i].address.street + " , " + data[i].address.suite + " , " + data[i].address.city + " , " + data[i].address.zipcode + "\n";
    //firstRow += "==============================\n";
    }
    outputElement.innerText = firstRow;

  } catch (error) {
    // Handle network or parsing errors
    outputElement.innerText = 'Failed to load data.';
    console.error('Fetch error:', error);
  }

 }
 document.addEventListener("DOMContentLoaded", (event) => {
    pageLoadEl.textContent = "Page Loaded";
    console.log("HTML parsed and DOM is ready!");
  });
 loadData();
       