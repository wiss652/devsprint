// THE START OF REVIEWS SECTION SCRIPT
const reviews = [
    {
        author: "SISTA Ghada",
        place: "Weave Studios – Kai Tak",
        // text: "“A real sense of community, nurtured” Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed.",
        text1: "A real sense of community, nartured",
        text2: "Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed.",
        image: "images/Image_ofreview_section.svg",      // <-- Replace with your first review image path
        starsImage: "images/Rate.svg"  // <-- Replace with your star rating image path (4.5 stars)
    },
    {
        author: "SISTA Ghada",
        place: "Wildlife Safari Adventure",
        text1: "A real sense of community, nartured",
        text2: "Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed.",
        image: "images/Wildlife-Safari.jpg", // <-- Replace with your second review image path
        starsImage: "images/Rate.svg"  // <-- Replace with your star rating image path
    },
    {
        author: "SISTA Ghada",
        place: "Tropical Paradise in the Maldives",
        text1: "A real sense of community, nartured",
        text2: "Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed.",
        image: "images/Maldives.jpg",        // <-- Replace with your third review image path
        starsImage: "images/Rate.svg"  // <-- Replace with your star rating image path
    }
];


// Track which review is currently shown

let currentReview = 0;

// Function to display a review

function showReview(index) {
    const review = reviews[index];
    // Update the author name
    document.querySelector(".review-author").textContent = review.author;

    // Update the review title / place
    document.querySelector(".review-place").textContent = review.place;

    document.querySelector(".text1").textContent = review.text1;
    document.querySelector(".text1").style.fontWeight = "bold";
    // Update the review text
    document.querySelector(".review-text").textContent = review.text;

    // Update the review image next to the card
    document.querySelector(".review-image img").src = review.image; // <-- Replace with your image path in the array above

    // Update the star rating image
    const starContainer = document.querySelector(".star-rating");
    starContainer.innerHTML = ""; // Clear previous stars
    const starImg = document.createElement("img");
    starImg.src = review.starsImage; // <-- Replace with your star image path in the array above
    starImg.alt = "4.5 stars";       // Alt text for accessibility
    starImg.style.width = "130px";   // Adjust width to fit nicely inside the review card
    starContainer.appendChild(starImg);
}


// Show next review when right arrow is clicked

function nextReview() {
    currentReview = (currentReview + 1) % reviews.length; // Loops back to the first review
    showReview(currentReview);
}


// Show previous review when left arrow is clicked

function prevReview() {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length; // Loops back to the last review
    showReview(currentReview);
}


// Initialize the first review on page load

showReview(currentReview); // THE END OF REVIEWS SECTION SCRIPT

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});




