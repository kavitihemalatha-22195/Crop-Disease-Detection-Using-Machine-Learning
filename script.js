
const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const detectBtn = document.getElementById("detectBtn");

const fileName = document.getElementById("fileName");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const resultSection = document.getElementById("resultSection");

let selectedImage = null;

// Demo disease database
const diseases = [
    {
        name: "Tomato Early Blight",
        recommendation:
            "Possible early blight symptoms. Inspect the plant and consult an agricultural expert."
    },
    {
        name: "Tomato Late Blight",
        recommendation:
            "Possible late blight symptoms. Seek expert advice for confirmation and management."
    },
    {
        name: "Potato Early Blight",
        recommendation:
            "Possible early blight symptoms. Monitor leaf spots and consult a crop specialist."
    },
    {
        name: "Healthy Leaf",
        recommendation:
            "No disease is indicated by this demo result. Continue regular crop monitoring."
    },
    {
        name: "Apple Scab",
        recommendation:
            "Possible apple scab symptoms. Inspect leaves and fruits for further confirmation."
    }
];

// Image upload
imageInput.addEventListener("change", function() {

    const file = this.files[0];

    error.textContent = "";
    resultSection.style.display = "none";
    detectBtn.disabled = true;

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        error.textContent = "Please select a valid image.";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        error.textContent = "Image size must be below 5 MB.";
        imageInput.value = "";
        return;
    }

    selectedImage = file;

    fileName.textContent = file.name;

    const reader = new FileReader();

    reader.onload = function(e) {
        previewImage.src = e.target.result;
        previewImage.style.display = "block";
    };

    reader.readAsDataURL(file);

    detectBtn.disabled = false;
});

// Demo prediction
detectBtn.addEventListener("click", function() {

    if (!selectedImage) {
        error.textContent = "Please upload a leaf image.";
        return;
    }

    detectBtn.disabled = true;
    loading.textContent = "🔍 Analyzing image...";

    setTimeout(() => {

        // Simulated prediction only.
        const randomIndex = Math.floor(
            Math.random() * diseases.length
        );

        const result = diseases[randomIndex];

        const confidence = Math.floor(
            Math.random() * 16 + 80
        );

        document.getElementById("diseaseName").textContent =
            result.name;

        document.getElementById("confidence").textContent =
            confidence + "%";

        document.getElementById("progressBar").style.width =
            confidence + "%";

        document.getElementById("recommendation").textContent =
            result.recommendation;

        loading.textContent = "";

        resultSection.style.display = "block";

        resultSection.scrollIntoView({
            behavior: "smooth"
        });

        detectBtn.disabled = false;

    }, 1500);

});

// Reset
document.getElementById("resetBtn").addEventListener(
    "click",
    function() {

        selectedImage = null;

        imageInput.value = "";

        previewImage.src = "";
        previewImage.style.display = "none";

        fileName.textContent = "No image selected";

        resultSection.style.display = "none";

        loading.textContent = "";
        error.textContent = "";

        detectBtn.disabled = true;

        document.getElementById("progressBar").style.width = "0%";

        document.querySelector(".upload-section").scrollIntoView({
            behavior: "smooth"
        });
    }
);
