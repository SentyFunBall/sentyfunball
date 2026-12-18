let server = "https://christmas26-517601.ue.r.appspot.com";
let selectedName = "";
let randomPath = "../js/random.json";

async function nameFetch() {
    try {
        const response = await fetch(server + "/api/getNameFetch");
        if (response.status === 200) {
            const data = await response.json();
            const names = Object.values(data["Body"]).sort();
            return names;
        }
    } catch (err) {
        console.log(err);
    }
    return "Not found";
}

async function getData(name) {
    const queryString = new URLSearchParams({ name: name }).toString();
    const response = await fetch(server + "/api/getUserResponse?" + queryString);
    if (response.status === 200) {
        const data = await response.json();
        return data["Body"];
    }
    if (response.status === 429) {
        return "Too many requests";
    }
    return "Not found";
}

function showError(message) {
    const errBox = document.getElementById("errbox");
    const errMessage = document.getElementById("errmsg");
    errMessage.textContent = message;
    errBox.style.display = "block";
}

document.addEventListener("DOMContentLoaded", async () => {
    const searchBox = document.getElementById("searchbox");
    const nameList = document.getElementById("namelist");
    const submitButton = document.getElementById("submitbutton");
    const remarkButton = document.getElementById("remark-reveal");
    const remark = document.getElementById("santy-remark");
    remarkButton.addEventListener("click", () => {
        remark.hidden = !remark.hidden;
        remarkButton.setAttribute("aria-expanded", String(!remark.hidden));
        remarkButton.querySelector("h3").textContent = remark.hidden ? "Reveal remark" : "Hide remark";
    });

    let names = await nameFetch();
    let alreadySubmitted = false;

    if (names === "Not found") {
        showError("Failed to connect to server.");
        names = [];
    }

    function filterNames(query) {
        nameList.innerHTML = "";
        names
            .filter((name) => name.toLowerCase().includes(query))
            .forEach((name) => {
                const item = document.createElement("div");
                item.textContent = name;
                nameList.appendChild(item);
            });
    }

    searchBox.addEventListener("focus", () => {
        filterNames(searchBox.value.toLowerCase());
        nameList.style.display = "block";
    });

    searchBox.addEventListener("input", () => {
        selectedName = searchBox.value;
        filterNames(selectedName.toLowerCase());
        nameList.style.display = "block";
    });

    document.addEventListener("click", (event) => {
        if (!event.target.closest("#namelist") && event.target !== searchBox) {
            nameList.style.display = "none";
        }
    });

    nameList.addEventListener("click", (event) => {
        if (event.target.tagName === "DIV") {
            selectedName = event.target.textContent;
            searchBox.value = selectedName;
            nameList.style.display = "none";
        }
    });

    submitButton.addEventListener("click", async () => {
        if (alreadySubmitted) {
            showError("Already submitted a name!");
            return;
        }
        if (!selectedName) {
            showError("Enter or select a username.");
            return;
        }

        const safeName = selectedName.length > 128
            ? selectedName.substring(0, 128)
            : selectedName;
        const userData = await getData(safeName);

        if (userData === "Not found") {
            showError("User not found.");
        } else if (userData === "Too many requests") {
            showError("Too many requests");
        } else {
            alreadySubmitted = true;
            updateResults(userData, safeName);
        }
    });

    async function updateResults(userData, username) {
        const questions = userData.questions || {};
        const response = await fetch(randomPath);
        const randoms = await response.json();

        document.getElementById("username").textContent = username;

        document.querySelectorAll("[data-question]").forEach((box) => {
            const questionNumber = box.dataset.question;
            box.textContent = questions[questionNumber] || "";
        });

        document.querySelectorAll("[data-random]").forEach((box) => {
            const section = box.dataset.random;
            const entries = randoms[section];
            if (!Array.isArray(entries) || entries.length === 0) {
                console.error(`Random section "${section}" is missing or empty.`);
                return;
            }
            box.textContent = entries[getRandomInt(entries.length)];
        });

        const score = document.getElementById("overview-score");
        if (score) {
            score.textContent = userData.score || "";
        }

        document.getElementById("results").style.display = "block";
    }
});

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

async function downloadPdf() {
    console.log("Downloading user PDF");

    try {
        const queryString = new URLSearchParams({name:selectedName}).toString();
        const response = await fetch(`${server}/api/getDataDownload?${queryString}`);

        if(response.status != 200) {
            showError(`${response.status} - ${response.statusText}`);
        } else {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `${selectedName}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
    } catch (error) {
        console.error("Failed to download PDF:", error);
        showError("Failed to download PDF. Please try again.");
    }
}

async function downloadCert() {
    console.log("Downloading user cert");

    try {
        const queryString = new URLSearchParams({name:selectedName}).toString();
        const response = await fetch(`${server}/api/getCertDownload?${queryString}`);

        if(response.status != 200) {
            showError(`${response.status} - ${response.statusText}`);
        } else {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `${selectedName}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
    } catch (error) {
        console.error("Failed to download cert:", error);
        showError("Failed to download certificate. Please try again.");
    }
}

async function downloadGift() {
    console.log("Downloading user gift");

    try {
        const queryString = new URLSearchParams({name:selectedName}).toString();
        const response = await fetch(`${server}/api/getGiftDownload?${queryString}`);

        if(response.status != 200) {
            showError(`${response.status} - ${response.statusText}`);
        } else {
            const xmlName = document.getElementById("present-gift").textContent;
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `${xmlName}.xml`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
    } catch (error) {
        console.error("Failed to download gift:", error);
        showError("Failed to download present. Please try again.");
    }
}