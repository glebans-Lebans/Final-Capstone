/* Create a constant “button” from the class “menu-button” in index.html. */
const button = document.querySelector(".menu-button");
/* Create a constant “list” from the id “primary-nav” in index.html. */
const list = document.querySelector("#primary-nav");

// TODO 1: progressively enhance the document and initialize the narrow state.
/* Add the class “js” to index.html */
document.documentElement.classList.add("js");
/* Set button’s hidden state to false to make a visible button on the page. */
button.hidden = false;
/* Set list’s open state to false to hide list items. */
list.dataset.open = "false";

// TODO 2: write one named function that keeps aria-expanded and visible state synchronized.
/* Create a function “setPages” */
function setPages(open) {
  /* Create an open state for the “Pages” button by changing the value for aria-expanded */
  button.setAttribute("aria-expanded", String(open));
  /* Create an open state for the list by changing its value. */
  list.dataset.open = String(open);
}

// TODO 3: use the native button's click event to toggle the state.
/* Check for a user mouse click on the button and check the state of aria-expanded. */
button.addEventListener("click", () => {
    /* If the value of aria-expanded is false, then set it to true and open the list. 
    If the value is true, then set it to false and close the list. */
    setPages(button.getAttribute("aria-expanded") !== "true");
});

// TODO 4: close on Escape when open, then return focus to the button.
/* Check for a key press while the button is in focus. */
document.addEventListener("keydown", (event) => {
    /* If the key pressed is the escape key and the value of aria-expanded is true, */
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        /* Set the value of aria-expanded and the list’s open state to false to close the list */
        setPages(false);
        /* Retain focus on the button after the list closes. */
        button.focus();
  }
});

// Add a comment above every logical step explaining what it does and why it is needed.
