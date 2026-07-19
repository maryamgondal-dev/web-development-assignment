// Arrow function to create the greeting message
const formatGreeting = (name, role) => {
    return `Hello, my name is ${name} and I am a ${role}!`;
};

// Selecting the cards section using getElementById
let cards = document.getElementById("cards");

// Selecting all buttons using getElementsByClassName
let buttons = document.getElementsByClassName("greetBtn");

// Add click event to every button
for (let i = 0; i < buttons.length; i++) {

    let count = 0;

    buttons[i].addEventListener("click", function () {

        count++;

        // 'this' refers to the button that was clicked
        let card = this.parentElement;

        let name = card.getElementsByClassName("name")[0].innerText;
        let role = card.getElementsByClassName("role")[0].innerText;

        let message = card.getElementsByClassName("message")[0];
        let clicks = card.getElementsByClassName("clicks")[0];

        message.innerText = formatGreeting(name, role);

        clicks.innerText = `Clicked ${count} times`;

    });

}