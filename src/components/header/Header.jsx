import "./header.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBed, faCar, faPlane, faTaxi, faGlobe, faCalendarDays, faPerson } from "@fortawesome/free-solid-svg-icons"  
import { DateRange } from 'react-date-range'; 
import { useState } from "react";
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; 

import { format } from "date-fns";


export default function Header({type}) {
const [openDate, setOpenDate] = useState(false)   
const [date, setdate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection'
    }
  ]);

const [openOptions, setOpenOptions] = useState(false)   
const [options, setOptions] = useState({
    adult:1,
    child:0,
    room:1
})   

const handelOptions = (name,operation)=>{
  setOptions((prev) =>{
return{
  ...prev,
  [name]: operation ==="i" ? options[name] +1 : options[name] -1,
}
  })
}

  return (
    <div className="header">
<div className={type ==="list" ? "headerContainer listMode" : "headerContainer"}>

        <div className="headerList">
            <div className="headerItem active">
               <FontAwesomeIcon icon={faBed} />
               <span>Stays</span>

            </div>

              <div className="headerItem">
               <FontAwesomeIcon icon={faPlane} />
               <span>Flights</span>

            </div>

              <div className="headerItem">
               <FontAwesomeIcon icon={faCar} />
               <span>Rent Cars</span>

            </div>

              <div className="headerItem">
               <FontAwesomeIcon icon={faGlobe} />
               <span>Attractions</span>

            </div>

              <div className="headerItem">
               <FontAwesomeIcon icon={faTaxi} />
               <span>Airport Cabs</span>

            </div>

        </div>
    
   { type !== "list"  &&
    <> <h1 className="headerTitle">Where Your Journey Begins</h1>
    <p className="headerDesc">Plan with ease, book with confidence, and unlock stays that make every trip unforgettable.</p>
    <button className="headerbtn">Sign in / Register</button>
<div className="headerSearch">
    <div className="headerSearchItem">
           <FontAwesomeIcon icon={faBed}  className="headerIcon"/>
           <input type="text" placeholder="What are you looking for" className="headerSearchInput" />
    </div>

     <div className="headerSearchItem">
           <FontAwesomeIcon icon={faCalendarDays}  className="headerIcon"/>
           <span onClick={()=>setOpenDate(!openDate)} className="headerSearchText">{`${format(date[0].startDate, "dd/MM/yyyy")} to ${format(date[0].endDate, "dd/MM/yyyy")} `}</span>

         {openDate &&  <DateRange
  editableDateInputs={true}
  onChange={item => setdate([item.selection])}
  moveRangeOnFirstSelection={false}
  ranges={date}
  className="date"
/>}
    </div>

 <div className="headerSearchItem">
           <FontAwesomeIcon icon={faPerson}  className="headerIcon"/>
           <span  onClick={()=>setOpenOptions(!openOptions)} className="headerSearchText">{`${options.adult} adults . ${options.child} children . ${options.room} room`}</span>
   {openOptions &&  <div className="options" >
            <div className="optionItem">
        <span className="optionText">Adult</span>
            <div className="optionCounter">
        <button className="optionCounterBtn" onClick={() =>handelOptions("adult","i")}>+</button>
        <span className="optionCounterNumber">{options.adult}</span>
        <button
        disabled={options.adult<=1}
        className="optionCounterBtn" onClick={() =>handelOptions("adult","d")}>-</button>
           </div>
      </div>

           <div className="optionItem">
        <span className="optionText">Child</span>
             <div className="optionCounter">
        <button className="optionCounterBtn" onClick={() =>handelOptions("child","i")}>+</button>
        <span className="optionCounterNumber">{options.child}</span>
        <button
           disabled={options.child<=0} 
        className="optionCounterBtn" onClick={() =>handelOptions("child","d")}>-</button>
             </div>
      </div>

       <div className="optionItem">
        <span className="optionText">Room</span>
                 <div className="optionCounter">
        <button className="optionCounterBtn" onClick={() =>handelOptions("room","i")}>+</button>
        <span className="optionCounterNumber">{options.room}</span>
        <button 
            disabled={options.room<=1}
            className="optionCounterBtn" onClick={() =>handelOptions("room","d")}>-</button>
              </div>
      </div>

    </div>}

    

    </div>
 <div className="headerSearchItem">
         <button className="headerbtn">Search</button>
    </div>

</div></>}

        </div>
    </div>
    
  )
}
