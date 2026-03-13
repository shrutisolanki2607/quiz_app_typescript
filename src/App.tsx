import React, { FC, useEffect, useState } from 'react';
import './App.css';
import Navigation from './component/Navbar/navigation';
import QuizCard from './component/QuizCard';

const TOTAL_QUESTIONS = 10;

interface QuestionType  {
   question : string;
   correct_answer : string;
   incorrect_answers : string[];
   isCorrect : number;
}

const App = () => {

   const [number , setNumber] = useState(0)
   const [question , setQuestion] = useState<QuestionType[]>([])
   const [loading , setLoading] = useState(true)
   const [score,setScore] = useState(0)
   const [showResult ,setShowResult] = useState(false)



  const fetchQuizData = async () => {
    try {
      const response = await fetch("https://opentdb.com/api.php?amount=10&category=9&difficulty=easy&type=multiple")
      const data = await response.json();
      setQuestion(data.results);
    } catch (error) {
      console.error("Error in fetching", error)
    }
  }

    const updateAnswer = (index : number , isCorrect :number) =>{
          setQuestion((prev :QuestionType[]) => 
            prev.map((q,i) => i === index ? {...q,isCorrect} :q)
          )
    } 

const calculateScore = () => {
  const totalScore = question.filter(q => q.isCorrect === 1).length;
  setScore(totalScore);
  setShowResult(true);
}; 


 if(showResult){
       return (
        <div style={{  background: "linear-gradient(135deg, #ffd8a8, #ffd6e7, #d0ebff)",
           width: "100%",
           height: "100vh", textAlign: "center",
           display : "flex",
           justifyContent :"center",
           alignItems : "center"
         }}>
           <div style={{ background: "white", width: "40%", borderRadius: "5px", margin: "20px auto", padding: "20px" }}>
             <h1>Quiz Completed </h1>
             <h2>Your Score: {score} / {question.length}</h2>
           </div>
         </div>
  );
 }
  return (
    <div className="App">
      <div
        style={{
          background: "linear-gradient(135deg, #ffd8a8, #ffd6e7, #d0ebff)",
          width: "100%",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
         <Navigation/>
        { question?.length == 0 && <div onClick={()=>fetchQuizData()} style={{ width : "30%", height :"100px", backgroundColor: "white, #d0ebff,#ffd6e7, #ffd8a8)", 
            borderRadius : "5px", margin : "10px auto", cursor:"pointer",
            display : "flex", justifyContent : "center", alignItems : "center" , fontWeight :"600"}}>
              Daily  Quiz
               </div>}
         {question?.length > 0 && <QuizCard 
          number={number}
          total={TOTAL_QUESTIONS} 
          setNumber={setNumber}
          question={question[number]}
          score={score}
          setScore={setScore}
          updateAnswer = {updateAnswer}
          calculateScore={calculateScore}
          />}
      </div>
    </div>
  );
}

export default App;
