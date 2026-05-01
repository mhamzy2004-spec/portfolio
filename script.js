const typingText = document.getElementById("typing-text");
const text = "Data Analyst | BI Developer | Aspiring Data Scientist";
let i = 0;

function typeWriter(){
    if(i < text.length){
        typingText.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter,70);
    }
}

window.onload = typeWriter;

// PROJECT DETAILS
const projectDetails = {
    sales:{
        title:"Sales Performance Dashboard",
        desc:"Power BI dashboard for executive reporting.",
        points:[
            "Tracked $9.60M total sales.",
            "Measured $3.83M profit.",
            "Created KPI cards and filters.",
            "Identified top-performing products."
        ]
    },
    retail:{
        title:"Retail Analytics Dashboard",
        desc:"Excel based retail analysis project.",
        points:[
            "Processed 8,500+ records.",
            "Tracked $1.20M revenue.",
            "Used Pivot Tables and formulas.",
            "Built slicer-based dashboard."
        ]
    },
    sql:{
        title:"Revenue Trend Analysis",
        desc:"SQL sales trend project.",
        points:[
            "Wrote joins and subqueries.",
            "Analyzed monthly revenue.",
            "Found top selling products.",
            "Improved query performance."
        ]
    },
    titanic:{
        title:"Titanic Survival Analysis",
        desc:"EDA using Python.",
        points:[
            "Handled missing values.",
            "Used pandas and charts.",
            "Found gender/class survival patterns.",
            "Performed feature analysis."
        ]
    },
    stock:{
        title:"Stock Price Predictor",
        desc:"Deep learning LSTM model.",
        points:[
            "Prepared time-series data.",
            "Used LSTM neural network.",
            "Predicted future prices.",
            "Measured model accuracy."
        ]
    },
    cms:{
        title:"College Management System",
        desc:"Full-stack development project.",
        points:[
            "Frontend built in Flutter.",
            "Backend using Node.js.",
            "MySQL database integration.",
            "Admin/student management."
        ]
    }
};

function openModal(key){
    const data = projectDetails[key];
    document.getElementById("modalBody").innerHTML = `
        <h2>${data.title}</h2>
        <p>${data.desc}</p>
        <ul>
            ${data.points.map(item => `<li>${item}</li>`).join("")}
        </ul>
    `;
    document.getElementById("projectModal").style.display = "flex";
}

function closeModal(){
    document.getElementById("projectModal").style.display = "none";
}

window.onclick = function(e){
    if(e.target == document.getElementById("projectModal")){
        closeModal();
    }
}