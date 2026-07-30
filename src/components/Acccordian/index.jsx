import React, { useState } from 'react'
import data from './data'
import './styles.css'
const Accordian = () => {

  const [select, setselect] = useState(null);
  const [EnbaleMultiSelection, setEnableMultiSelection] = useState(false)
  const [multiple, setMultiple] = useState([]);


  const handleSingleSelection = (getcurrid) => {
    setselect(getcurrid === select ? null : getcurrid)
    console.log("current id is", getcurrid);
  }
  const handleMultiselection = (itemid) => {
    const copymultiple = [...multiple];
    const findIndex = copymultiple.indexOf(itemid);
    console.log(findIndex);

    if(findIndex === -1) {
      copymultiple.push(itemid)
    }
    else{
      copymultiple.splice(findIndex,1)
    }
    setMultiple(copymultiple)

    console.log(select, multiple);
    
  }

  return (
    <>
      <div className="wrapper">
        <button className="btn" onClick={() => handleMultiselection(setEnableMultiSelection(!EnbaleMultiSelection))}>enbale multiselection</button>
        <div className="accordian">
          {
            data && data.length > 0 ?
              data.map(item =>
                <div className='item' key={item.id}>
                  <div onClick={ EnbaleMultiSelection ? () => handleMultiselection(item.id) : () => handleSingleSelection(item.id)} className="title">
                    <h3>{item.question}</h3>
                    <span>+</span>
                  </div>
                  {/* {
                    select === item.id || multiple.indexOf(item.id === -1) ? <div className="answers">
                      {item.answer}
                    </div> : null
                  } */}

                  {
                    EnbaleMultiSelection ? 
                    multiple.indexOf(item.id) !== -1 && 
                    <div className="answers"> {item.answer}</div> :
                    select === item.id && <div className="answers"> {item.answer}</div>
                    
                  }
                </div>
                )

              : <div className="empthy-state">No data found...</div>
          }
        </div>
      </div>
    </>
  )
}

export default Accordian



