function goToDashboard() {

    const career =
        document.getElementById("careerSelect").value;

    if (career === "") {

        alert("Please select a career");

        return;
    }

    localStorage.setItem("career", career);

    window.location.href = "dashboard.html";
}



if (window.location.pathname.includes("dashboard.html")) {

    const career =
        localStorage.getItem("career");

    document.getElementById("careerTitle").innerText =
        "Selected Career: " + career;
}



function openRoadmap() {

    window.location.href = "roadmap.html";
}



if (window.location.pathname.includes("roadmap.html")) {

    const career =
        localStorage.getItem("career");

    const roadmapContainer =
        document.getElementById("roadmapContainer");

    let roadmap = [];



    if (career === "Data Scientist") {

        roadmap = [
            "Learn Python",
            "Learn Statistics",
            "Learn SQL",
            "Machine Learning",
            "Build Projects"
        ];
    }

    else if (career === "Web Developer") {

        roadmap = [
            "Learn HTML",
            "Learn CSS",
            "Learn JavaScript",
            "Learn React",
            "Build Portfolio"
        ];
    }

    else if (career === "AI Engineer") {

        roadmap = [
            "Learn Python",
            "Learn Machine Learning",
            "Deep Learning",
            "Neural Networks",
            "AI Projects"
        ];
    }

    else {

        roadmap = [
            "Networking Basics",
            "Linux",
            "Ethical Hacking",
            "Cyber Security Tools",
            "Security Projects"
        ];
    }



    roadmap.forEach((step, index) => {

        roadmapContainer.innerHTML += `

            <div class="roadmap-step">

                <h3>Step ${index + 1}</h3>

                <p>${step}</p>
             <progress value="${(index + 1) * 20}" max="100"></progress>

            </div>
        `;
    });
}
const text = "Your AI Career Companion";

let index = 0;

function typeEffect() {

    if(document.getElementById("typing")) {

        if(index < text.length) {

            document.getElementById("typing").innerHTML +=
                text.charAt(index);

            index++;

            setTimeout(typeEffect, 100);
        }
    }
}

typeEffect();
if(document.getElementById("myChart")) {

    const ctx =
    document.getElementById("myChart");

    new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Python",
                "SQL",
                "Machine Learning",
                "Projects"
            ],

            datasets: [{

                label: "Skill Progress",

                data: [90, 70, 50, 40],

                borderWidth: 1
            }]
        }
    });
}
window.addEventListener("load", function () {

    const loader =
    document.getElementById("loader");

    if(loader) {

        loader.style.display = "none";
    }
});
