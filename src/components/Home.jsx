import { useState } from "react";
import { useAuth } from "../Contexts/AuthContext";
import "../style/Home.css";

const Home = () => {
  const { transfer, user } = useAuth();
  const [name, setName] = useState("");
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [memo, setMemo] = useState("");

  const handleTransfer = async () => {
    if (!name || !account || !amount) {
      alert("Please fill all required fields");
      return;
    }

    // Updated to use the new transfer logic
    const result = await transfer(Number(amount), account, memo || "Transfer");
    
    if (result.success) {
      alert("Transfer successful");
      setName("");
      setAccount("");
      setAmount("");
      setMemo("");
    } else {
      alert(result.message);
    }
  };

  return (
    <main>
      <div className="body">
        <section className="section1">
          <div className="funds">
            <div className="card">
              <div>
                <h4>Transfer funds</h4>
              </div>

              <h5>From Account</h5>
              <div className="input">
                <select>
                  <option value=""> Personal Checking (..{user?.accountNumber?.slice(-3)})</option>
                  <option value="">Current</option>
                  <option value="">Savings</option>
                  <option value=""> Student</option>
                </select>
              </div>

              <div>
                <h5>Recipient Full Name</h5>
                <input
                  type="text"
                  placeholder="E.g. Jane Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <h5>Recipient Account Number</h5>
                <input
                  type="text"
                  placeholder="E.g. 987654321 "
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                />
              </div>

              <div>
                <h5>Amount</h5>
                <input
                  type="text"
                  placeholder="₦ 0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <div>
                <h5>Memo(Optional)</h5>
                <input
                  type="text"
                  placeholder="Rent, dinner, etc"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                />
              </div>

              <div>
                <button className="send" onClick={handleTransfer}>
                  Send transfer
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="holder2">
          <div className="box1">
            <div className="text">
              <p>Total Available Balance</p>
              <h1>₦{user?.balance?.toLocaleString()}</h1>
              <h3>Across 2 accounts</h3>
            </div>
          </div>

          <div className="box2">
            <div className="two">
              <h1>Transaction history</h1>
              {/* Dynamically mapping through real transactions */}
              {user?.transactions?.length > 0 ? (
                user.transactions.map((t, index) => (
                  <div className="div" key={index}>
                    <h4>{t.description}</h4> 
                    <h4 style={{ color: t.type === 'Debit' ? '#f87171' : '#4ade80' }}>
                      {t.type === 'Debit' ? '-' : '+'}₦{t.amount.toLocaleString()}
                    </h4>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: 'center', marginTop: '1rem', opacity: 0.6 }}>No transactions yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
