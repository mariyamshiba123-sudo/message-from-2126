
// ======================================
// A MESSAGE FROM 2126
// COMPLETE INTERACTIVE JAVASCRIPT
// ======================================


// 1. UNLOCK FUTURE TRANSMISSION

const unlockBtn = document.getElementById("unlockBtn");
const messageOutput = document.getElementById("messageOutput");

unlockBtn.addEventListener("click", function () {

    messageOutput.hidden = false;

    unlockBtn.textContent = "TRANSMISSION UNLOCKED ✓";
    unlockBtn.disabled = true;

    messageOutput.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// 2. INTERACTIVE FUTURE CARDS

const futureButtons = document.querySelectorAll(".future-more");

futureButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const topic = button.dataset.topic;

        const detail = document.getElementById("detail-" + topic);

        if (!detail) return;

        const isHidden = detail.hidden;

        detail.hidden = !isHidden;

        button.textContent = isHidden
            ? "Close vision ↑"
            : "Discover vision →";

    });

});


// 3. TIME CAPSULE CHARACTER COUNTER

const futureMessage = document.getElementById("futureMessage");
const charCount = document.getElementById("charCount");

futureMessage.addEventListener("input", function() {

    charCount.textContent = futureMessage.value.length;

});


// 4. SEAL TIME CAPSULE

const sealBtn = document.getElementById("sealBtn");
const capsuleStatus = document.getElementById("capsuleStatus");

sealBtn.addEventListener("click", function() {

    const message = futureMessage.value.trim();

    if (message.length === 0) {

        capsuleStatus.textContent =
            "Please write a message before sealing your time capsule.";

        capsuleStatus.style.color = "#ff8a9b";

        futureMessage.focus();

        return;

    }

    try {

        localStorage.setItem("messageFrom2126", message);

    } catch (error) {

        capsuleStatus.textContent =
            "Your browser could not save the message. Please try again.";

        capsuleStatus.style.color = "#ff8a9b";

        return;

    }

    capsuleStatus.textContent =
        "✦ TIME CAPSULE SEALED! Your message is saved in this browser. Reload this page to see it again.";

    capsuleStatus.style.color = "#55e7ff";

    sealBtn.textContent = "TIME CAPSULE SEALED ✓";

});


// 5. RESTORE PREVIOUSLY SAVED MESSAGE

try {

    const savedMessage = localStorage.getItem("messageFrom2126");

    if (savedMessage) {

        futureMessage.value = savedMessage;

        charCount.textContent = savedMessage.length;

    }

} catch (error) {

    console.log("Local storage is unavailable.");

}


// 6. INTERACTIVE FUTURE TIMELINE

const timelineData = {

    2026: {
        title: "The Beginning of Change",

        description:
            "Today is where tomorrow begins. Human creativity, technology and environmental responsibility shape our future.",

        tag: "PRESENT DAY"
    },

    2050: {
        title: "A Smarter World",

        description:
            "Imagine cleaner cities, smarter transportation and technology helping people live and learn in new ways.",

        tag: "THE NEXT 24 YEARS"
    },

    2075: {
        title: "Beyond Boundaries",

        description:
            "Imagine new discoveries, advanced communication and communities working together to solve global challenges.",

        tag: "THE NEXT GENERATION"
    },

    2126: {
        title: "A Century of Possibilities",

        description:
            "A world shaped by the decisions of generations. The future is not just something we inherit; it is something we create.",

        tag: "100 YEARS AHEAD"
    }

};


const yearButtons = document.querySelectorAll(".year-button");

yearButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const year = button.dataset.year;

        const data = timelineData[year];

        if (!data) return;

        document.getElementById("timelineYear").textContent = year;

        document.getElementById("timelineTitle").textContent =
            data.title;

        document.getElementById("timelineDescription").textContent =
            data.description;

        document.getElementById("timelineTag").textContent =
            data.tag;

        yearButtons.forEach(function(item) {

            item.classList.remove("active");

        });

        button.classList.add("active");

    });

});


// ======================================
// END OF A MESSAGE FROM 2126
// ======================================
