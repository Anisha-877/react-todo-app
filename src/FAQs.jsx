import React, { useState } from 'react'
import { Question } from './Data/Qestion';
export default function FAQs() {
    let [currentId,setCurrentId]=useState(Question[0].id);
   let items= Question.map((itemData,idx)=>{
    let itemsDetails={
        itemData,
        currentId,
        setCurrentId
    }
        return (
            <FaqItems itemsDetails={itemsDetails} key={idx}/>
        );
    })
  return (
    <div>
        <h1>Frequently Asked Qenstions (FAQ)</h1>
        <div className='faqOuter'>
           {items}
        </div>
    </div>
  )
}
function FaqItems({itemsDetails}){
    return(
         <div className='faqItems'>
            <h3 onClick={()=>itemsDetails.setCurrentId(itemsDetails.itemData.id)}>{itemsDetails.itemData.question}</h3>
            <p className={itemsDetails.currentId===itemsDetails.itemData.id? 'activeAns' : ''}>{itemsDetails.itemData.ans}</p>
        </div>
    );
}
