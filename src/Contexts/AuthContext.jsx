import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedSession = JSON.parse(localStorage.getItem("currentUser"));
    if (savedSession) setUser(savedSession);
  }, []);

  const signup = (data) => {
    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");

    const newUser = {
      ...data,
      // Automatically assign these on the "server" side (Context)
      accountNumber: Math.floor(
        1000000000 + Math.random() * 9000000000,
      ).toString(),
      userId: "USER-" + Math.floor(10000 + Math.random() * 90000),
      balance: 100000,
      transactions: [],
    };

    allUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(allUsers));
  };

  const login = (email, password) => {
    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = allUsers.find(
      (u) => u.email === email && u.password === password,
    );
    if (foundUser) {
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const transfer = (amount, recipientAccount, memo) => {
    // 1. Safety Check: Ensure user is logged in
    if (!user)
      return {
        success: false,
        message: "Session expired. Please login again.",
      };

    if (amount > user.balance)
      return { success: false, message: "Insufficient funds" };

    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const recipient = allUsers.find(
      (u) => u.accountNumber === recipientAccount,
    );

    if (!recipient)
      return { success: false, message: "Recipient account not found" };

    // 2. Defensive Programming: Ensure transactions array exists for both users
    const senderTransactions = Array.isArray(user.transactions)
      ? user.transactions
      : [];
    const recipientTransactions = Array.isArray(recipient.transactions)
      ? recipient.transactions
      : [];

    // 3. Update Sender
    const updatedSender = {
      ...user,
      balance: user.balance - amount,
      transactions: [
        {
          type: "Debit",
          amount,
          description: memo || "Transfer",
          date: new Date().toLocaleString(),
        },
        ...senderTransactions, // Use the safe array here
      ],
    };

    // 4. Update Recipient
    const updatedRecipient = {
      ...recipient,
      balance: recipient.balance + amount,
      transactions: [
        {
          type: "Credit",
          amount,
          description: `From ${user.name}`,
          date: new Date().toLocaleString(),
        },
        ...recipientTransactions, // Use the safe array here
      ],
    };

    // 5. Save to Database
    const updatedUsersList = allUsers.map((u) => {
      if (u.email === updatedSender.email) return updatedSender;
      if (u.email === updatedRecipient.email) return updatedRecipient;
      return u;
    });

    localStorage.setItem("users", JSON.stringify(updatedUsersList));
    localStorage.setItem("currentUser", JSON.stringify(updatedSender));
    setUser(updatedSender);

    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, transfer }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
