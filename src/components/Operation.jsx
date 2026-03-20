import {useState} from "react";

const Operation = ({deposit, withdraw}) => {
    const [sum, setSum] = useState(0)

    return (
        <div>
            <button onClick={() => withdraw(sum)}>Withdraw</button>
            <input
                onChange={e => setSum(+e.target.value)}
                value={sum}
                type="number"
                min="0"
            />
            <button onClick={() => deposit(sum)}>Deposit</button>
        </div>
    );
};

export default Operation;