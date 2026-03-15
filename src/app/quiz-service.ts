import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  questions: any[] = [];
  currentQuestionIndex = 0;
  score = 0;

  shuffle(array: any[]) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
  startQuiz(category: string) {
    this.currentQuestionIndex = 0;
    this.score = 0;

    if (category === 'gk') {
      this.questions = [
        { question: "What is the capital of India?", options: ["Mumbai","New Delhi","Chennai","Kolkata"], answer: "New Delhi" },
        { question: "Which planet is known as the Red Planet?", options: ["Earth","Mars","Jupiter","Saturn"], answer: "Mars" },
        { question: "Who wrote 'Harry Potter'?", options: ["J.K. Rowling","Tolkien","C.S. Lewis","George R.R. Martin"], answer: "J.K. Rowling" },
        { question: "What is the largest ocean on Earth?", options: ["Atlantic","Indian","Pacific","Arctic"], answer: "Pacific" },
        { question: "Which country gifted the Statue of Liberty to USA?", options: ["France","UK","Germany","Canada"], answer: "France" }
      ];
    }

    if (category === 'math') {
      this.questions = [
        { question: "5 + 7 = ?", options: ["10","12","13","11"], answer: "12" },
        { question: "9 × 3 = ?", options: ["18","21","27","24"], answer: "27" },
        { question: "Square root of 144 = ?", options: ["10","11","12","14"], answer: "12" },
        { question: "15 ÷ 3 = ?", options: ["3","4","5","6"], answer: "5" },
        { question: "7 × 8 = ?", options: ["54","56","64","58"], answer: "56" }
      ];
    }

    if (category === 'game') {
      this.questions = [
        { question: "Which company created PlayStation?", options: ["Sony","Microsoft","Nintendo","EA"], answer: "Sony" },
        { question: "Which game is famous for building blocks?", options: ["PUBG","Minecraft","GTA","Valorant"], answer: "Minecraft" },
        { question: "In which game do you catch Pokémon?", options: ["Pokemon Go","Mario Kart","Call of Duty","FIFA"], answer: "Pokemon Go" },
        { question: "Which game features a battle royale mode?", options: ["PUBG","Tetris","Chess","FIFA"], answer: "PUBG" },
        { question: "Which game series has characters Link and Zelda?", options: ["Zelda","Mario","Sonic","Halo"], answer: "Zelda" }
      ];
    }

    if (category === 'science') {
      this.questions = [
        { question: "Water's chemical formula?", options: ["H2O","CO2","NaCl","O2"], answer: "H2O" },
        { question: "Force = ?", options: ["Mass × Acceleration","Mass + Acceleration","Mass ÷ Acceleration","Acceleration ÷ Mass"], answer: "Mass × Acceleration" },
        { question: "Sun is a?", options: ["Planet","Star","Moon","Asteroid"], answer: "Star" },
        { question: "Speed of light?", options: ["3 × 10^8 m/s","3 × 10^6 m/s","3 × 10^5 m/s","3 × 10^7 m/s"], answer: "3 × 10^8 m/s" },
        { question: "Human body’s largest organ?", options: ["Heart","Skin","Liver","Lungs"], answer: "Skin" }
      ];
    }

    if (category === 'sports') {
      this.questions = [
        { question: "How many players in a football team?", options: ["11","10","12","9"], answer: "11" },
        { question: "Which country won 2018 FIFA World Cup?", options: ["France","Croatia","Brazil","Germany"], answer: "France" },
        { question: "Which sport uses a shuttlecock?", options: ["Tennis","Badminton","Squash","Table Tennis"], answer: "Badminton" },
        { question: "Olympics are held every how many years?", options: ["2","3","4","5"], answer: "4" },
        { question: "Michael Jordan is famous in which sport?", options: ["Basketball","Cricket","Football","Tennis"], answer: "Basketball" }
      ];
    }

    if (category === 'history') {
      this.questions = [
        { question: "Who was the first President of USA?", options: ["Abraham Lincoln","George Washington","Thomas Jefferson","John Adams"], answer: "George Washington" },
        { question: "In which year India gained independence?", options: ["1947","1950","1935","1945"], answer: "1947" },
        { question: "Who discovered America?", options: ["Columbus","Magellan","Vasco da Gama","Marco Polo"], answer: "Columbus" },
        { question: "The Great Wall of China built to protect from?", options: ["Mongols","Russians","Indians","Japanese"], answer: "Mongols" },
        { question: "French Revolution started in which year?", options: ["1789","1790","1776","1800"], answer: "1789" }
      ];
    }

    if (category === 'technology') {
      this.questions = [
        { question: "Who is the CEO of Tesla?", options: ["Elon Musk","Jeff Bezos","Bill Gates","Mark Zuckerberg"], answer: "Elon Musk" },
        { question: "HTML stands for?", options: ["Hyper Text Markup Language","High Text Machine Language","Hyper Tabular Markup Language","None"], answer: "Hyper Text Markup Language" },
        { question: "First programming language?", options: ["Fortran","C","Python","Java"], answer: "Fortran" },
        { question: "What does CPU stand for?", options: ["Central Processing Unit","Central Print Unit","Computer Processing Unit","Central Power Unit"], answer: "Central Processing Unit" },
        { question: "Windows OS is developed by?", options: ["Microsoft","Apple","IBM","Oracle"], answer: "Microsoft" }
      ];
    }

    if (category === 'geography') {
      this.questions = [
        { question: "Largest continent by area?", options: ["Asia","Africa","Europe","America"], answer: "Asia" },
        { question: "Longest river in the world?", options: ["Amazon","Nile","Ganga","Yangtze"], answer: "Nile" },
        { question: "Highest mountain in the world?", options: ["K2","Everest","Kangchenjunga","Lhotse"], answer: "Everest" },
        { question: "Capital of France?", options: ["Paris","London","Berlin","Madrid"], answer: "Paris" },
        { question: "Which ocean is on the east coast of USA?", options: ["Atlantic","Pacific","Indian","Arctic"], answer: "Atlantic" }
      ];
    }

    if (category === 'movies') {
      this.questions = [
        { question: "Who directed 'Titanic'?", options: ["James Cameron","Steven Spielberg","Christopher Nolan","Peter Jackson"], answer: "James Cameron" },
        { question: "Which movie features the character Iron Man?", options: ["Iron Man","Batman","Superman","Spider-Man"], answer: "Iron Man" },
        { question: "Who played Jack Sparrow?", options: ["Johnny Depp","Orlando Bloom","Tom Cruise","Leonardo DiCaprio"], answer: "Johnny Depp" },
        { question: "Movie with talking toys?", options: ["Toy Story","Cars","Minions","Frozen"], answer: "Toy Story" },
        { question: "Who directed 'Inception'?", options: ["Christopher Nolan","James Cameron","Steven Spielberg","Quentin Tarantino"], answer: "Christopher Nolan" }
      ];
    }

    this.shuffle(this.questions);
  }
}