import  { Dispatch, MouseEvent, SetStateAction, useEffect, useMemo } from 'react'
import './index.css'

interface QuestionType  {
    question : string;
    correct_answer : string;
    incorrect_answers : string[];
 }

interface QuizCardProps {
    number : number;
    total : number;
    question: QuestionType;
    setNumber : Dispatch<SetStateAction<number>>;
    score : number;
    setScore : Dispatch<SetStateAction<any>>;
    updateAnswer : (index :number ,isCorrect :number) => void
    calculateScore : () => void
}




const Index = ({number,total,setNumber,question,updateAnswer,calculateScore} : QuizCardProps) => {

    const handleNext = () => {
       if(number === total-1) {
           calculateScore();
       };
       setNumber((prev) => prev + 1);
     }

const answers = [...question.incorrect_answers,question.correct_answer]

const checkAnswer = (event : MouseEvent<HTMLInputElement>) => {
    if(event.currentTarget.value == question.correct_answer){
        updateAnswer(number,1)
    } else{
        updateAnswer(number,0);
    }
}



  return (
    <div  style={{background : "white", width : "40%", borderRadius : "5px", margin : "20px auto" , padding : "20px"}}>
         <div style={{display:'flex',justifyContent:'space-between' , width : "80%", margin : "10px auto"}}>
            <p style={{fontSize : "16px", fontWeight : "600"}}>No. of Questions</p>
            <div style={{border : "3px solid #D3D3D3", width: "40px", height:"40px", borderRadius : "50%" , display : "flex", justifyContent : "center", alignItems : "center"}}>
                <p style={{fontSize :"12px"}}>{number+1}/{total}</p>
            </div>
         </div>


         <p style={{ width : "80%", height :"150px", background: "linear-gradient(135deg, #d0ebff,#ffd6e7, #ffd8a8)", 
            borderRadius : "5px", margin : "10px auto",
            display : "flex", justifyContent : "center", alignItems : "center" , fontWeight :"600"}}>
               {question.question}
         </p>

        <div>

              {
                  answers.map((option, index) => (
                      <div key={`${number}-${index}`} style={{ boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)", borderRadius: "5px", margin: "15px auto", width: "80%" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", width: "80%", margin: "10px auto" }}>
                              <p> {option}</p>
                              <input type="radio"  id={`option-${number}-${index}`} name={`option-${number}`} value={option} onClick={checkAnswer}/>
                          </div>
                      </div>
                  ))
              }
        

        </div>


        <div style={{display : "flex", justifyContent : "space-between", width : "80%", margin : "20px auto"}}>
            <button style={{background : "linear-gradient(135deg, #ffd8a8, #ffd6e7, #d0ebff)", color : "white", padding : "10px 20px", border : "none", borderRadius : "5px", cursor : "pointer"}}>
                Prev
            </button>
            <button style={{background : "linear-gradient(135deg, #ffd8a8, #ffd6e7, #d0ebff)", 
                color : "white", padding : "10px 20px", border : "none", 
                borderRadius : "5px", cursor : "pointer"}}
                onClick={handleNext}>
                {number == total-1 ?  "Submit" : "Next"}
            </button>
        </div>
        
    </div>
  )
}

export default Index
