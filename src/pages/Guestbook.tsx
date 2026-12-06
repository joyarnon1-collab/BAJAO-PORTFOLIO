import { useState } from "react";

function Guestbook() {
    const [waves, setWaves] = useState(0);
    const [name, setName] = useState("");

    let greeting = "Hi, Visitor!";
    if (name !="") {
        greeting = "Hi, " + name + "! Thank you for visiting my Portfolio :)";
    }



    return (
        <main>
            <h1>Guestbook</h1>
            <p>Hello!, Thanks for dropping by!. Say Hi before you go.</p>

            <div className="card">
                <button onClick={() => setWaves(waves + 1)}>👋 Wave on Me Please!</button>
                 <p>Total Guest Wave: {waves}</p>
            </div>
           
            <div className="card">
                <label> Your name </label>
                <input 
                    type="text"
                    value={name}
                    onChange={(e) =>setName(e.target.value)}
                />
               <p>{greeting}</p>

            </div>

        </main>
    );
}

export default Guestbook;