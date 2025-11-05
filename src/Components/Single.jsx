import { useState } from "react";
import data from "./data";

export default function Single() {
  const [selection, setSelection] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setmultiple] = useState([]);

  function handleSingleSelection(getelemntId) {
    setSelection(getelemntId === selection ? null : getelemntId);
  }
  function handleMultiSelection(getelemntId) {
    let cpyMultiple = [...multiple];
    
    const findindexofmultiple = cpyMultiple.indexOf(getelemntId);
    
    console.log(findindexofmultiple);
    
    if (findindexofmultiple === -1) cpyMultiple.push(getelemntId);
    else cpyMultiple.splice(findindexofmultiple, 1);
    setmultiple(cpyMultiple);
  }
  console.log(multiple);

  return (
    <>
      <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>
        enable the multi
      </button>
      <div className="Accordian">
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="item">
              <div
                onClick={
                  enableMultiSelection
                    ? () => handleMultiSelection(dataItem.id)
                    : () => handleSingleSelection(dataItem.id)
                }
                className="title"
              >
                <h2>{dataItem.question}</h2>
                <span>+</span>
              </div>
              {enableMultiSelection
                ? multiple.indexOf(dataItem.id) !== -1 && (
                    <div>{dataItem.answer}</div>
                  )
                : selection === dataItem.id && <div>{dataItem.answer}</div>}
            </div>
          ))
        ) : (
          <div>there is no data</div>
        )}
      </div>
    </>
  );
}
