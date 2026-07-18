document.addEventListener("DOMContentLoaded", function () {

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", function () {
            card.style.transform = "scale(1.05)";
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "scale(1)";
        });

    });

});
const game = document.body.dataset.game;

const quizData = {

    abc: [
        {
            question: "Which letter comes after A?",
            options: ["B","C","D","E"],
            answer: "B"
        },
        {
            question: "Which letter comes after C?",
            options: ["A","B","D","E"],
            answer: "D"
        },
        {
            question: "Which letter comes after X?",
            options: ["Y","Z","W","V"],
            answer: "Y"
        },
        {
            question: "Which letter comes before M?",
            options: ["L","N","O","P"],
            answer: "L"
        },
        {
            question: "Which letter comes after P?",
            options: ["Q","R","S","T"],
            answer: "Q"
        },
        {
            question: "Which letter comes before Z?",
            options: ["Y","X","W","V"],
            answer: "Y"
        }
    ],

    fruits: [
        {
            question: "Which fruit is yellow?",
            options: ["Apple","Banana","Orange","Grapes"],
            answer: "Banana"
        },
        {
            question: "Which fruit is red?",
            options: ["Apple","Banana","Kiwi","Guava"],
            answer: "Apple"
        },
        {
            question: "Which fruit is rich in Vitamin C?",
            options: ["Orange","Rice","Milk","Egg"],
            answer: "Orange"
        },
        {
            question: "Which fruit has seeds outside?",
            options: ["Strawberry","Apple","Banana","Mango"],
            answer: "Strawberry"
        },
        {
            question: "Which fruit is green inside?",
            options: ["Kiwi","Orange","Apple","Papaya"],
            answer: "Kiwi"
        },
        {
            question: "Which fruit is known as the king of fruits?",
            options: ["Mango","Banana","Apple","Orange"],
            answer: "Mango"
        }
    ],

    animals: [
        {
            question: "King of the Jungle?",
            options: ["Lion","Dog","Cat","Cow"],
            answer: "Lion"
        },
        {
            question: "Which animal gives milk?",
            options: ["Cow","Tiger","Lion","Fox"],
            answer: "Cow"
        },
        {
            question: "Which animal barks?",
            options: ["Dog","Cat","Cow","Horse"],
            answer: "Dog"
        },
        {
            question: "Which animal is the largest?",
            options: ["Elephant","Dog","Cat","Goat"],
            answer: "Elephant"
        },
        {
            question: "Which animal says Meow?",
            options: ["Cat","Dog","Lion","Horse"],
            answer: "Cat"
        },
        {
            question: "Which animal has a long neck?",
            options: ["Giraffe","Dog","Tiger","Rabbit"],
            answer: "Giraffe"
        }
    ],

    colors: [
        {
            question: "What color is the sky?",
            options: ["Blue","Green","Red","Black"],
            answer: "Blue"
        },
        {
            question: "What color is grass?",
            options: ["Green","Blue","Pink","Yellow"],
            answer: "Green"
        },
        {
            question: "What color is the sun?",
            options: ["Yellow","Blue","Black","White"],
            answer: "Yellow"
        },
        {
            question: "What color is coal?",
            options: ["Black","White","Green","Blue"],
            answer: "Black"
        },
        {
            question: "What color is milk?",
            options: ["White","Red","Green","Blue"],
            answer: "White"
        },
        {
            question: "What color is an orange fruit?",
            options: ["Orange","Purple","Blue","Black"],
            answer: "Orange"
        }
        
    ],
maths: [

{
    question: "25 + 15 = ?",
    options: ["30","35","40","45"],
    answer: "40"
},

{
    question: "9 × 8 = ?",
    options: ["72","81","64","70"],
    answer: "72"
},

{
    question: "100 ÷ 20 = ?",
    options: ["2","4","5","10"],
    answer: "5"
},

{
    question: "50 - 18 = ?",
    options: ["30","32","28","35"],
    answer: "32"
},

{
    question: "12 × 12 = ?",
    options: ["124","132","144","154"],
    answer: "144"
},

{
    question: "81 ÷ 9 = ?",
    options: ["7","8","9","10"],
    answer: "9"
}

],

science: [

{
    question: "Water formula?",
    options: ["CO2","H2O","O2","NaCl"],
    answer: "H2O"
},

{
    question: "Which planet is known as the Red Planet?",
    options: ["Earth","Mars","Venus","Jupiter"],
    answer: "Mars"
},

{
    question: "Plants prepare food by?",
    options: ["Photosynthesis","Respiration","Digestion","Evaporation"],
    answer: "Photosynthesis"
},

{
    question: "Sun is a?",
    options: ["Planet","Moon","Star","Satellite"],
    answer: "Star"
},

{
    question: "Which gas do humans breathe in?",
    options: ["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],
    answer: "Oxygen"
},

{
    question: "Which organ pumps blood?",
    options: ["Brain","Liver","Heart","Kidney"],
    answer: "Heart"
}

],

gk: [

{
    question: "Capital of India?",
    options: ["Mumbai","Delhi","Chennai","Hyderabad"],
    answer: "Delhi"
},

{
    question: "National Animal of India?",
    options: ["Lion","Tiger","Elephant","Peacock"],
    answer: "Tiger"
},

{
    question: "How many states are there in India?",
    options: ["28","29","30","27"],
    answer: "28"
},

{
    question: "Who wrote the National Anthem?",
    options: ["Rabindranath Tagore","Gandhi","Nehru","Subhash Bose"],
    answer: "Rabindranath Tagore"
},

{
    question: "Indian flag has how many colors?",
    options: ["2","3","4","5"],
    answer: "3"
},

{
    question: "Currency of India?",
    options: ["Dollar","Rupee","Euro","Yen"],
    answer: "Rupee"
}

],

memory: [

{
    question: "Remember: Apple, Ball, Cat. Which came second?",
    options: ["Apple","Ball","Cat","Dog"],
    answer: "Ball"
},

{
    question: "How many days in a week?",
    options: ["5","6","7","8"],
    answer: "7"
},

{
    question: "Which month comes after March?",
    options: ["April","May","June","July"],
    answer: "April"
},

{
    question: "Which shape has 3 sides?",
    options: ["Triangle","Circle","Square","Rectangle"],
    answer: "Triangle"
},

{
    question: "Sky color?",
    options: ["Blue","Green","Pink","Black"],
    answer: "Blue"
},

{
    question: "Which comes first?",
    options: ["A","B","C","D"],
    answer: "A"
}
],
finance: [

{
    question: "Saving money is a?",
    options: ["Good Habit","Bad Habit","Game","Waste"],
    answer: "Good Habit"
},

{
    question: "Which is used to keep money safe?",
    options: ["Bank","School","Park","Hospital"],
    answer: "Bank"
},

{
    question: "Which card is used for ATM withdrawal?",
    options: ["Debit Card","Library Card","ID Card","SIM Card"],
    answer: "Debit Card"
},

{
    question: "Which app is used for digital payments?",
    options: ["PhonePe","Camera","Gallery","YouTube"],
    answer: "PhonePe"
},

{
    question: "What is India's currency?",
    options: ["Dollar","Euro","Rupee","Yen"],
    answer: "Rupee"
},

{
    question: "Saving helps in?",
    options: ["Future","Losing Money","Sleeping","Nothing"],
    answer: "Future"
}

],

health: [

{
    question: "How many glasses of water should we drink daily?",
    options: ["2","4","8","12"],
    answer: "8"
},

{
    question: "Which food is healthiest?",
    options: ["Vegetables","Chocolates","Soft Drinks","Chips"],
    answer: "Vegetables"
},

{
    question: "Which vitamin comes from sunlight?",
    options: ["A","B","C","D"],
    answer: "D"
},

{
    question: "Walking daily improves?",
    options: ["Health","Laziness","Stress","Nothing"],
    answer: "Health"
},

{
    question: "Which organ pumps blood?",
    options: ["Heart","Brain","Liver","Kidney"],
    answer: "Heart"
},

{
    question: "How many hours should adults sleep?",
    options: ["7-9","2-3","12-15","1-2"],
    answer: "7-9"
}

],

roadsafety: [

{
    question: "Traffic signal Red means?",
    options: ["Stop","Go","Run","Slow"],
    answer: "Stop"
},

{
    question: "Traffic signal Green means?",
    options: ["Go","Stop","Sleep","Jump"],
    answer: "Go"
},

{
    question: "Helmet should be worn while riding?",
    options: ["Bike","Bus","Train","Plane"],
    answer: "Bike"
},

{
    question: "Seat belt is used in?",
    options: ["Car","Bicycle","Boat","Ship"],
    answer: "Car"
},

{
    question: "Where should pedestrians cross?",
    options: ["Zebra Crossing","Middle of Road","Anywhere","Footpath"],
    answer: "Zebra Crossing"
},

{
    question: "Driving after drinking alcohol is?",
    options: ["Dangerous","Safe","Funny","Normal"],
    answer: "Dangerous"
}

],

logic: [

{
    question: "Which number comes next? 2,4,6,8,?",
    options: ["10","11","12","9"],
    answer: "10"
},

{
    question: "Odd one out?",
    options: ["Apple","Banana","Car","Orange"],
    answer: "Car"
},

{
    question: "If CAT = 3 letters, DOG = ?",
    options: ["3","2","4","5"],
    answer: "3"
},

{
    question: "Which shape has 4 equal sides?",
    options: ["Square","Circle","Triangle","Oval"],
    answer: "Square"
},

{
    question: "5 + 5 × 2 = ?",
    options: ["15","20","10","25"],
    answer: "15"
},

{
    question: "Which comes first alphabetically?",
    options: ["Apple","Ball","Cat","Dog"],
    answer: "Apple"
}

],

seniormemory: [

{
    question: "How many months are there in a year?",
    options: ["12","10","11","13"],
    answer: "12"
},

{
    question: "Which day comes after Friday?",
    options: ["Saturday","Sunday","Monday","Thursday"],
    answer: "Saturday"
},

{
    question: "How many hours are in one day?",
    options: ["24","12","18","36"],
    answer: "24"
},

{
    question: "What is 10 + 5?",
    options: ["15","20","10","25"],
    answer: "15"
},

{
    question: "Which season comes after Summer?",
    options: ["Rainy","Winter","Spring","Autumn"],
    answer: "Rainy"
},

{
    question: "Which fruit is red?",
    options: ["Apple","Banana","Kiwi","Orange"],
    answer: "Apple"
}

],

seniorhealth: [

{
    question: "Walking every day is?",
    options: ["Healthy","Harmful","Waste","Dangerous"],
    answer: "Healthy"
},

{
    question: "Which drink keeps the body hydrated?",
    options: ["Water","Soft Drink","Alcohol","Ink"],
    answer: "Water"
},

{
    question: "Which food is rich in calcium?",
    options: ["Milk","Candy","Chips","Cola"],
    answer: "Milk"
},

{
    question: "Doctors recommend regular?",
    options: ["Health Checkups","Skipping Meals","Smoking","No Exercise"],
    answer: "Health Checkups"
},

{
    question: "Which habit is healthy?",
    options: ["Exercise","Smoking","Overeating","Sleeping All Day"],
    answer: "Exercise"
},

{
    question: "Fresh fruits provide?",
    options: ["Vitamins","Plastic","Iron Rods","Oil"],
    answer: "Vitamins"
}

],

india: [

{
    question: "National Flag has how many colors?",
    options: ["3","2","4","5"],
    answer: "3"
},

{
    question: "Capital of India?",
    options: ["Delhi","Mumbai","Hyderabad","Chennai"],
    answer: "Delhi"
},

{
    question: "National Bird of India?",
    options: ["Peacock","Crow","Parrot","Eagle"],
    answer: "Peacock"
},

{
    question: "National Animal of India?",
    options: ["Tiger","Lion","Elephant","Horse"],
    answer: "Tiger"
},

{
    question: "Currency of India?",
    options: ["Rupee","Dollar","Euro","Yen"],
    answer: "Rupee"
},

{
    question: "Indian Independence Day?",
    options: ["15 August","26 January","2 October","14 November"],
    answer: "15 August"
}

],

nature: [

{
    question: "Plants give us?",
    options: ["Oxygen","Plastic","Smoke","Petrol"],
    answer: "Oxygen"
},

{
    question: "Largest planet?",
    options: ["Jupiter","Mars","Earth","Venus"],
    answer: "Jupiter"
},

{
    question: "Sun rises in the?",
    options: ["East","West","North","South"],
    answer: "East"
},

{
    question: "Which season is very hot?",
    options: ["Summer","Winter","Rainy","Spring"],
    answer: "Summer"
},

{
    question: "Trees help by giving?",
    options: ["Oxygen","Smoke","Plastic","Dust"],
    answer: "Oxygen"
},

{
    question: "Rain comes from?",
    options: ["Clouds","Road","Mountain","Tree"],
    answer: "Clouds"
}
]
};


let questions = shuffle([...quizData[game]]).slice(0,5);
function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];

    }

    return array;
}
let currentQuestion = 0;
let score = 0;
let answered = false;
let timeLeft = 30;
let timer;
function startTimer() {

    clearInterval(timer);

    timeLeft = 30;

    document.getElementById("timer").innerHTML =
        "⏰ Time Left: " + timeLeft;

    timer = setInterval(function () {

        timeLeft--;

        document.getElementById("timer").innerHTML =
            "⏰ Time Left: " + timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            answered = true;

            nextQuestion();

        }

    }, 1000);

}
function loadQuestion() {

    document.getElementById("question").innerHTML =
        questions[currentQuestion].question;

    let buttons = document.querySelectorAll(".option");

    for (let i = 0; i < 4; i++) {
        buttons[i].innerHTML = questions[currentQuestion].options[i];
    }

    document.getElementById("result").innerHTML = "";

    document.getElementById("progress").innerHTML =
        "Question " + (currentQuestion + 1) + " / " + questions.length;

    let percent = ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-fill").style.width =
        percent + "%";

    answered = false;
startTimer();

}


function checkAnswer(index) {

    if (answered) return;

    answered = true;
    clearInterval(timer);

    let selected = questions[currentQuestion].options[index];

    if (selected === questions[currentQuestion].answer) {

        score++;
        document.getElementById("result").innerHTML =
            "✅ Correct Answer!";

    } else {

        document.getElementById("result").innerHTML =
            "❌ Correct Answer: " + questions[currentQuestion].answer;

    }

}

function nextQuestion() {

    if (!answered) {
        alert("Please select an answer first!");
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        answered = false;
        loadQuestion();

    } else {

        window.location.href =
            "/result?score=" + score +
            "&game=" + game;

    }

}


window.onload = loadQuestion;
