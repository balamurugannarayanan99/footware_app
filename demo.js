<script>
  // Get all the buttons
    const buttons = document.querySelectorAll(".btn");

  // Loop through each button and add a click event
  buttons.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            const h1 = document.querySelectorAll("h1")[index].innerText;

            let imageurl, product, price;

            // Use switch to set values
            switch (h1) {
                case "apple":
                    imageurl = "ab-image3.jpg";
                    product = "Apple";
                    price = 289;
                    break;
                case "watermelon":
                    imageurl = "shoe image 105.png";
                    product = "Watermelon";
                    price = 789;
                    break;
                case "mango":
                    imageurl = "shoe image 102.png";
                    product = "Mango";
                    price = 444;
                    break;
                case "graps":
                    imageurl = "shoe image 12.png";
                    product = "Graps";
                    price = 555;
                    break;
                case "orange":
                    imageurl = "shoe image 13.png";
                    product = "Orange";
                    price = 786;
                    break;
                default:
                    alert("Product not found");
                    return;
            }

            // Show result (you can also redirect or update the page)
            alert(`Product: ${product}\nPrice: $${price}\nImage: ${imageurl}`);
        });
  });
</script>
