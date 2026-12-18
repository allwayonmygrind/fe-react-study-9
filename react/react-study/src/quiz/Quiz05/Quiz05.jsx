import { useState } from "react";
import "./Quiz05.css";

export default function Quiz05() {
    let [boxes, setBoxes] = useState(["redd", "bluee", "greenn", "black"]);
    let posit = ["앞", "뒤"];
    let colorss = [
        { name: "빨간", className: "redd" },
        { name: "파란", className: "bluee" },
        { name: "초록", className: "greenn" }
    ];

    return (
        <div className="mainBox">
            <div className="buttTon">
                {posit.map((position) => colorss.map((color) => (
                    <button key={position + color.name} onClick={() => {
                        if (position === "앞") {
                            setBoxes([color.className, ...boxes]);
                        } else {
                            setBoxes([...boxes, color.className]);
                        }
                    }}>
                        {position}{color.name}박스추가
                    </button>
                )))}
                <button onClick={() => {
                    let temp = [...boxes];
                    temp.shift();
                    setBoxes(temp);
                }}>앞 박스 삭제</button>
                <button onClick={() => {
                    let temp = [...boxes];
                    temp.pop();
                    setBoxes(temp);
                }}>뒷 박스 삭제</button>
            </div>
            <div>
                {boxes.map((color, index) => (
                    <Boxes key={index} className={color} />
                ))}
            </div>
        </div>
    );
}

function Boxes({ className }) {
    return (
        <div className={`box ${className}`}></div>
    );
}
