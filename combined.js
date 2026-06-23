let currentSlide = 0;
let sliders = document.querySelectorAll('.slider'); // Select all sliders on the page
const slides = document.querySelectorAll('.slider .card');
const totalSlides = slides.length;
const visibleCards = 3; 
const slideWidth = 520; 

sliders.forEach((slider, index) => {
    let currentSlide = 0;
    const slides = slider.querySelectorAll('.card'); // Cards within the current slider
    const totalSlides = slides.length;
    const visibleCards = 3;
    const slideWidth = 520;

    // Clone slides for infinite scroll effect
    for (let i = 0; i < visibleCards; i++) {
        const firstClone = slides[i].cloneNode(true);
        const lastClone = slides[totalSlides - 1 - i].cloneNode(true);
        slider.appendChild(firstClone); // Add clone to the end
        slider.insertBefore(lastClone, slides[0]); // Add clone to the beginning
    }

    // Recalculate total slides after cloning
    const allSlides = slider.querySelectorAll('.card');
    const totalClonedSlides = allSlides.length;

    // Set the initial offset for the slider
    const initialOffset = visibleCards * slideWidth;
    slider.style.transform = `translateX(-${initialOffset}px)`;

    // Function to move slider
    function moveSlider() {
        currentSlide++;
        slider.style.transition = 'transform 0.5s ease-in-out';
        slider.style.transform = `translateX(-${initialOffset + currentSlide * slideWidth}px)`;

        // If we've reached the last real slide, reset to the start
        if (currentSlide >= totalSlides) {
            setTimeout(() => {
                slider.style.transition = 'none'; // Remove transition for instant reset
                currentSlide = 0; // Reset to the first real slide
                slider.style.transform = `translateX(-${initialOffset}px)`; // Snap back to the beginning
            }, 500);
        }
    }

    // Set an interval to move the slider automatically
    setInterval(moveSlider, 3000);
});


// Handle second type of slider with dots for navigation

function setupManualSlider() {
    let slideIndex = 1;
    showSlides(slideIndex);

    function plusSlides(n) {
        showSlides(slideIndex += n);
    }

    function currentSlideX(n) {
        showSlides(slideIndex = n);
    }

    function showSlides(n) {
        let i;
        let slides = document.getElementsByClassName("slides");
        let dots = document.getElementsByClassName("slider_dots--dot");
        if (n > slides.length) {
            slideIndex = 1;
        }
        if (n < 1) {
            slideIndex = slides.length;
        }
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }
        slides[slideIndex - 1].style.display = "block";
        dots[slideIndex - 1].className += " active";
    }

    // Allows you to use the dots to navigate to the corresponding slide
    function dotPageChange(n) {
        let dots = document.getElementsByClassName("slider_dots--dot");
        for (let i = 0; i < dots.length; i++) {
            if (dots[i].id == n) {
                dots[i].className += " active";
                currentSlideX(n);
            }
        }
    }

    // Add hover functionality to stop/start the slider animation
    let toggleSlide = true;
    let timeBetweenSlideChange = 4000;

    slideAnimation(toggleSlide);

    function slideAnimation(boolean) {
        if (boolean === true) {
            let interval = window.setInterval(function () {
                plusSlides(1);
            }, timeBetweenSlideChange);

            let container = document.querySelector(".container");
            container.onmouseover = pauseSlides;
            container.onmouseleave = resumeSlides;

            let dots = document.getElementsByClassName("slider_dots--dot");
            for (let i = 0; i < dots.length; i++) {
                dots[i].onmouseenter = pauseSlides;
                dots[i].onmouseleave = resumeSlides;
            }

            function pauseSlides() {
                clearInterval(interval); // Pause the slider
            }

            function resumeSlides() {
                interval = window.setInterval(function () {
                    plusSlides(1);
                }, timeBetweenSlideChange); // Resume the slider
            }
        }
    }
}

setupManualSlider();


// chat bot section
var trigger = [
	["hi", "hey", "hello"], 
	["how are you", "how is life", "how are things"],
	["what are you doing", "what is going on"],
	["how old are you"],
	["what is your task", "what do you do"],
	["who are you", "are you human", "are you bot", "are you human or bot"],
	["who created you", "who made you"],
	["your name please", "your name", "may i know your name", "what is your name"],
	["which cities you offer", "what do you offer", "is there available trips"],
	["how can i contact the website", "customer service", "is there a support team"],
	["payment methods", "how can i pay?", "which banks you deal with?"],
	["help me", "i need help"],
	["ah", "yes", "ok", "okay", "nice", "thanks", "thank you"],
	["bye", "goodbye", "see you later"]
];

var reply = [
	["Hi", "Hey", "Hello"], 
	["I'm fine, thanks!", "Pretty well, how about you?", "Fantastic!"],
	["I'm your assistant", "Just helping you out!", "I'm here to assist you."],
	["I am 1 day old, but learning quickly!"],
	["My task is to help you find a suitable trip."],
	["I am a bot created to assist you.", "I am a bot, and I'm here to help."],
	["I was created by El MASRY to assist you with your travel needs."],
	["I don't have a name, but you can call me Assistant!"],
	["We offer trips to Dahab, Hurghada, North Coast, and Sharm El Sheikh."],
	["You can contact us via the Contact Us section or ask me here for help!"],
	["You can pay by card or through our supported banks."],
	["Sure! Ask me anything, and I'll help you out."],
	["You're welcome! Let me know if you need more assistance.", "Alright! Let me know if you have more questions.", "Glad I could help!", "You're welcome!"],
	["Goodbye! See you next time!", "Take care! Goodbye!", "See you later!"]
];

var alternative = ["Hmm... Could you clarify?", "I'm not sure what you mean.", "Can you try asking in a different way?"];

document.querySelector("#input").addEventListener("keypress", function(e){
	var key = e.which || e.keyCode;
	if(key === 13){ // Enter key
		var input = document.getElementById("input").value;
		document.getElementById("user").innerHTML = input;
		output(input);
	}
});

function output(input){
	// Clean and simplify user input
	var text = input.toLowerCase().replace(/[^\w\s\d]/gi, ""); // Remove all special characters
	text = text.replace(/ a /g, " ").replace(/i feel /g, "").replace(/whats/g, "what is").replace(/please /g, "").replace(/ please/g, "");

	// Compare the cleaned input to the trigger array
	var response = compare(trigger, reply, text);
	
	if (!response) {
		response = alternative[Math.floor(Math.random() * alternative.length)];
	}

	document.getElementById("chatbot").innerHTML = response;
	document.getElementById("input").value = ""; // Clear input
}

function compare(triggers, replies, string) {
	for (var i = 0; i < triggers.length; i++) {
		for (var j = 0; j < triggers[i].length; j++) {
			if (triggers[i][j] === string) {
				// Return a random reply from the matching trigger's replies
				return replies[i][Math.floor(Math.random() * replies[i].length)];
			}
		}
	}
	return null; // If no match, return null
}
