document.addEventListener("DOMContentLoaded", function () {

    // FEATURE 1: Change page content with a button

    const changeButton = document.querySelector("#changeContentButton");
    const welcomeMessage = document.querySelector("#welcomeMessage");

    changeButton.addEventListener("click", function () {
        welcomeMessage.textContent =
            "Thanks for visiting my portfolio! My name is Luigi, I am 32 years old and I love to sing and help out wherever I can";

        changeButton.textContent = "Message Updated!";
    });


    // FEATURE 2: Change styling while typing

    const nameInput = document.querySelector("#nameInput");
    const livePreview = document.querySelector("#livePreview");

    nameInput.addEventListener("input", function () {

        livePreview.textContent =
            nameInput.value || "Your text will appear here!";

        if (nameInput.value.length > 0) {
            livePreview.classList.add("active");
        } else {
            livePreview.classList.remove("active");
        }

    });


    // FEATURE 3: Add and remove project list items

    const projectInput = document.querySelector("#projectInput");
    const addProjectButton = document.querySelector("#addProjectButton");
    const projectList = document.querySelector("#projectList");

    function addProject() {

        const projectName = projectInput.value.trim();

        if (projectName === "") {
            projectInput.focus();
            return;
        }

        // Create a new list item
        const listItem = document.createElement("li");

        // Add project text safely
        const projectText = document.createElement("span");
        projectText.textContent = projectName;

        // Create remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";
        removeButton.classList.add("remove-button");
        removeButton.setAttribute(
            "aria-label",
            "Remove " + projectName
        );

        // Remove project when clicked
        removeButton.addEventListener("click", function () {
            listItem.remove();
        });

        // Add elements to the page
        listItem.appendChild(projectText);
        listItem.appendChild(removeButton);
        projectList.appendChild(listItem);

        // Clear input
        projectInput.value = "";
        projectInput.focus();
    }

    addProjectButton.addEventListener("click", addProject);

    // Allow Enter key to add a project
    projectInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            addProject();
        }
    });

});

