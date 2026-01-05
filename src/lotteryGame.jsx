import React, { useState } from "react";
import { getDigitNum, sumAll, getLuckyNum } from "./helper";

const LotteryGame = () => {
  const [ticket, setTicket] = useState([0, 0, 0]);
  const [luckyNum, setLuckyNum] = useState(getLuckyNum);
  const [isRestart, setIsReStart] = useState(false);
  const [heading, setHeading] = useState(
    `Start the game you should get ${luckyNum} as total to win!`
  );

  const handleTicket = () => {
    const newTicket = getDigitNum(3);
    const total = sumAll(newTicket);

    if (total === luckyNum) {
      setHeading("Congratulations, You won!! 🎉");
      setIsReStart(true);
    } else {
      setHeading(`Better luck next time, try again! 🎟️`);
    }

    setTicket(newTicket);
  };
  const handleRestart = ()=>{
    setLuckyNum(getLuckyNum)
    setIsReStart(false)
  }

  return (
    <div>
      <h2>Play Lottery Game</h2>
      <hr />
      <h3>{heading}</h3>
      <h3>Get : {luckyNum}</h3>
      <div>
        Lottery Ticket is &nbsp;
        {ticket.length > 0 &&
          ticket.map((digit) => (
            <span style={{ fontWeight: "bold" }}>{digit}</span>
          ))}
      </div>
      {isRestart ? (
        <button onClick={handleRestart} style={{ margin: "10px" }}>
          Restart
        </button>
      ) : (
        <button onClick={handleTicket} style={{ margin: "10px" }}>
          Get New Lottery
        </button>
      )}
    </div>
  );
};

export default LotteryGame;
