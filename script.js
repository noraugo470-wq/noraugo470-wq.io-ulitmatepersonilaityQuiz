// MY PERSONALITY QUIZ

const personalityTypes = [
    "Creative",
    "Thinker",
    "Social",
    "Adventurous"
];

// Descriptions for the results page

const descriptions = {
    Creative: "You have a big imagination! You enjoy expressing yourself, making things and coming up with original ideas.",

    Thinker: "You love understanding how things work! You enjoy learning, solving problems and thinking carefully.",

    Social: "You enjoy connecting with people! You value friendships, conversations and making memories with others.",

    Adventurous: "You enjoy exciting experiences! You love discovering new places, trying activities and stepping outside your comfort zone."
};

// Each answer represents one personality type.
// Answer 1 = Creative
// Answer 2 = Thinker
// Answer 3 = Social
// Answer 4 = Adventurous

function makeQuestion(question, a, b, c, d) {
    return {
        question: question,
        answers: [a, b, c, d]
    };
}

const questions = [

    // QUESTION 1
    makeQuestion(
        "What would you rather do?",
        "Draw or make something",
        "Read a book or solve puzzles",
        "Hang out with friends",
        "Explore somewhere new"
    ),

    // QUESTION 2
    makeQuestion(
        "What would your perfect weekend look like?",
        "Working on a fun project",
        "Learning something interesting",
        "Going shopping with friends",
        "Going on a spontaneous trip"
    ),

    // QUESTION 3
    makeQuestion(
        "What do you usually do when you're bored?",
        "Make something random",
        "Watch interesting videos",
        "Text or call someone",
        "Go outside and explore"
    ),

    // QUESTION 4
    makeQuestion(
        "Which superpower would you choose?",
        "Bring my drawings to life",
        "Read people's minds",
        "Understand every language",
        "Teleport anywhere"
    ),

    // QUESTION 5
    makeQuestion(
        "What sounds like the best birthday?",
        "A painting or pottery party",
        "An escape room",
        "A massive party with friends",
        "A trip to a theme park"
    ),

    // QUESTION 6
    makeQuestion(
        "What would you do if you won £1,000?",
        "Buy supplies for my hobbies",
        "Save or invest it",
        "Treat my friends and family",
        "Travel somewhere exciting"
    ),

    // QUESTION 7
    makeQuestion(
        "What type of games do you enjoy most?",
        "Building and designing games",
        "Strategy and puzzle games",
        "Multiplayer games",
        "Adventure and exploration games"
    ),

    // QUESTION 8
    makeQuestion(
        "What would you do on a rainy day?",
        "Start a new creative project",
        "Read or research something",
        "Have a movie night with friends",
        "Go outside anyway"
    ),

    // QUESTION 9
    makeQuestion(
        "What would you rather be famous for?",
        "Making amazing artwork",
        "Inventing something useful",
        "Being a popular entertainer",
        "Discovering something incredible"
    ),

    // QUESTION 10
    makeQuestion(
        "What is your favourite part of school?",
        "Making creative projects",
        "Learning new information",
        "Seeing my friends",
        "Going on school trips"
    ),

    // QUESTION 11
    makeQuestion(
        "How would your friends describe you?",
        "Imaginative",
        "Smart and curious",
        "Funny and friendly",
        "Brave and energetic"
    ),

    // QUESTION 12
    makeQuestion(
        "What would you do if you had a free afternoon?",
        "Write a story or draw",
        "Learn a new skill",
        "Meet up with someone",
        "Visit somewhere I've never been"
    ),

    // QUESTION 13
    makeQuestion(
        "Which job sounds the most interesting?",
        "Fashion or game designer",
        "Scientist or programmer",
        "Presenter or event organiser",
        "Wildlife photographer"
    ),

    // QUESTION 14
    makeQuestion(
        "What would you bring on a long journey?",
        "A sketchbook",
        "A puzzle book",
        "A friend to talk to",
        "A camera"
    ),

    // QUESTION 15
    makeQuestion(
        "Which activity sounds the most enjoyable?",
        "Decorating my room",
        "Solving a difficult mystery",
        "Going to a concert",
        "Trying an extreme sport"
    ),

    // QUESTION 16
    makeQuestion(
        "What would you do if you started a YouTube channel?",
        "Make art and DIY videos",
        "Make educational videos",
        "Make funny videos with friends",
        "Make travel and adventure videos"
    ),

    // QUESTION 17
    makeQuestion(
        "What would you do at a sleepover?",
        "Make something with everyone",
        "Play mystery games",
        "Talk and laugh all night",
        "Suggest a midnight adventure"
    ),

    // QUESTION 18
    makeQuestion(
        "What would you rather learn?",
        "How to animate",
        "How to code",
        "How to speak confidently",
        "How to rock climb"
    ),

    // QUESTION 19
    makeQuestion(
        "What is your biggest strength?",
        "Coming up with ideas",
        "Solving problems",
        "Making people feel included",
        "Trying new things"
    ),

    // QUESTION 20
    makeQuestion(
        "What would you do in a group project?",
        "Design how everything looks",
        "Research all the information",
        "Present the project",
        "Take charge of practical tasks"
    ),

    // QUESTION 21
    makeQuestion(
        "What would you rather receive as a gift?",
        "A drawing tablet",
        "A new book or puzzle",
        "Tickets to an event with friends",
        "An exciting experience"
    ),

    // QUESTION 22
    makeQuestion(
        "What kind of film would you choose?",
        "A fantasy film",
        "A mystery film",
        "A comedy film",
        "An action film"
    ),

    // QUESTION 23
    makeQuestion(
        "How do you react when something goes wrong?",
        "Think of a completely new idea",
        "Work out what caused the problem",
        "Talk to someone about it",
        "Try again without giving up"
    ),

    // QUESTION 24
    makeQuestion(
        "Where would you rather spend the day?",
        "An art studio",
        "A science museum",
        "A shopping centre with friends",
        "A forest or mountain"
    ),

    // QUESTION 25
    makeQuestion(
        "What would your dream bedroom have?",
        "A creative workspace",
        "A huge bookshelf and computer",
        "A comfortable space for friends",
        "A collection of travel souvenirs"
    ),

    // QUESTION 26
    makeQuestion(
        "What would you do if you had no internet?",
        "Draw, paint or make something",
        "Read or play puzzles",
        "Spend time talking to people",
        "Go somewhere outdoors"
    ),

    // QUESTION 27
    makeQuestion(
        "What type of challenge would you enjoy?",
        "Designing something original",
        "Solving a complicated problem",
        "Organising a big event",
        "Completing an obstacle course"
    ),

    // QUESTION 28
    makeQuestion(
        "What would you do if you could travel through time?",
        "See how art changes in the future",
        "Discover future inventions",
        "Meet interesting people from history",
        "Explore ancient civilisations"
    ),

    // QUESTION 29
    makeQuestion(
        "What makes you feel most accomplished?",
        "Finishing something I created",
        "Finally understanding something difficult",
        "Making someone happy",
        "Overcoming a scary challenge"
    ),

    // QUESTION 30
    makeQuestion(
        "Which sentence describes your dream life?",
        "A life full of imagination and creativity",
        "A life full of learning and discovery",
        "A life surrounded by amazing people",
        "A life full of exciting adventures"
    )

];
// CURRENT QUESTION NUMBER

let currentQuestion = 0;

// PERSONALITY SCORES

let scores = {
    Creative: 0,
    Thinker: 0,
    Social: 0,
    Adventurous: 0
};

// DISPLAY A QUESTION

function showQuestion() {

    const current = questions[currentQuestion];

    document.getElementById("question").textContent =
        current.question;

    document.getElementById("progress").textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    // UPDATE ANSWER BUTTONS

    for (let i = 0; i < 4; i++) {

        const button =
            document.getElementById("answer" + (i + 1));

        button.textContent = current.answers[i];

    }

    // UPDATE PROGRESS BAR

    const percentage =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-fill").style.width =
        percentage + "%";
    document.querySelector(".progress-bar").setAttribute(
        "aria-valuenow",
        currentQuestion + 1
    );

}
// WHEN AN ANSWER IS CLICKED

function buttonClicked(answerNumber) {

    // FIND WHICH PERSONALITY WAS CHOSEN

    const chosenPersonality =
        personalityTypes[answerNumber];

    // ADD ONE POINT

    scores[chosenPersonality]++;

    // GO TO NEXT QUESTION

    currentQuestion++;

    // CHECK IF QUIZ IS FINISHED

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResults();

    }

}
// DISPLAY FINAL RESULTS

function showResults() {

    // HIDE QUIZ

    document.getElementById("quiz").hidden = true;

    // SHOW RESULTS

    document.getElementById("results").hidden = false;

    let highestScore = -1;
    let mainPersonality = "";

    const percentagesElement =
        document.getElementById("percentages");

    percentagesElement.innerHTML = "";

    // CALCULATE PERCENTAGES

    for (const type of personalityTypes) {

        const percentage =
            Math.round((scores[type] / questions.length) * 100);

        // CREATE RESULT CARD

        const card = document.createElement("div");
        card.className = "result-card";

        const label = document.createElement("div");
        label.className = "result-label";

        const name = document.createElement("span");
        name.textContent = type;

        const value = document.createElement("span");
        value.textContent = percentage + "%";

        label.appendChild(name);
        label.appendChild(value);

        // CREATE PERCENTAGE BAR

        const bar = document.createElement("div");
        bar.className = "result-bar";

        const fill = document.createElement("div");
        fill.className = "result-fill";

        fill.style.width = percentage + "%";

        bar.appendChild(fill);

        card.appendChild(label);
        card.appendChild(bar);

        percentagesElement.appendChild(card);

        // FIND HIGHEST PERSONALITY

        if (scores[type] > highestScore) {

            highestScore = scores[type];
            mainPersonality = type;

        }

    }

    // SHOW MAIN PERSONALITY

    document.getElementById("main-result").textContent =
        "You are mostly " + mainPersonality + "! 💗";

    // SHOW DESCRIPTION

    document.getElementById("description").textContent =
        descriptions[mainPersonality];

    // COMPLETE PROGRESS BAR

    document.getElementById("progress-fill").style.width =
        "100%";
    document.querySelector(".progress-bar").setAttribute(
        "aria-valuenow",
        questions.length
    );

}
// RESTART QUIZ

function restartQuiz() {

    // RESET QUESTION NUMBER

    currentQuestion = 0;

    // RESET SCORES

    scores = {
        Creative: 0,
        Thinker: 0,
        Social: 0,
        Adventurous: 0
    };

    // HIDE RESULTS

    document.getElementById("results").hidden = true;

    // SHOW QUIZ

    document.getElementById("quiz").hidden = false;

    // START AGAIN

    showQuestion();

}

// START QUIZ WHEN PAGE LOADS

showQuestion();