class Order {
      constructor({ crust, toppings, customer }) {
        this.orderId = `ORD-${Date.now()}`;
        this.crust = crust;
        this.toppings = toppings;
        this.customer = customer;
      }
    }

    const form = document.getElementById("pizza-form");
    const summarySection = document.getElementById("order-summary");
    const summaryText = document.getElementById("summary-text");
    const summaryJson = document.getElementById("summary-json");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const crust = formData.get("crust");
      const toppings = formData.getAll("toppings");

      const order = new Order({
        crust,
        toppings,
        customer: {
          name: formData.get("name").trim(),
          phone: formData.get("phone").trim(),
          email: formData.get("email").trim(),
        },
      });

      const toppingsLabel =
        order.toppings.length > 0 ? order.toppings.join(", ") : "Cheese only";

      summaryText.textContent =
        `${order.customer.name} ordered a ${order.crust} crust pizza (${toppingsLabel}). ` +
        `Confirmation details: ${order.customer.phone} | ${order.customer.email}`;
      summaryJson.textContent = JSON.stringify(order, null, 2);
      summarySection.style.display = "block";
      summarySection.scrollIntoView({ behavior: "smooth" });
    });