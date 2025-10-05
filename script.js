const myinput = document.getElementById("myinput")
function add() {
    myinput.value = Number(myinput.value) + 1
}
    let accountBalance = 1000;
    let cashBalance = 1000;


    function proceed() {
      const operation = document.getElementById("operation").value;
      const amount = parseInt(document.getElementById("amount").value);
      const outputBox = document.getElementById("outputBox");

      if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
      }

      if (operation === "deposit") {
        accountBalance += amount;
        cashBalance -= amount;
      } 
      else if (operation === "withdraw") {
        if (accountBalance < amount) {
          alert("Not enough balance in account!");
          return;
        }
        accountBalance -= amount;
        cashBalance += amount;
      }


      document.getElementById("accountBalance").value = accountBalance;
      document.getElementById("cashBalance").value = cashBalance;


      outputBox.value += 
        `${operation.toUpperCase()} ${amount}, ` +
        `Account balance: ${accountBalance}, Cash balance: ${cashBalance}\n`;
    
    }

        function ChangeBalance() {
            const newAccount = parseInt(document.getElementById("accountBalance").value);
            const newCash = parseInt(document.getElementById("cashBalance").value);
            const outputBox = document.getElementById("outputBox");

            if (isNaN(newAccount) || isNaN(newCash) || newAccount < 0 || newCash < 0) {
                alert("Please enter valid numbers greater than or equal to 0!");
                return;
            }

            accountBalance = newAccount;
            cashBalance = newCash;

            outputBox.value += 
                `CHANGE balances -> Account: ${accountBalance}, Cash: ${cashBalance}\n`;
        
        }


    function resetBalances() {
      accountBalance = 1000;
      cashBalance = 1000;
      counter = 1;

      document.getElementById("accountBalance").value = accountBalance;
      document.getElementById("cashBalance").value = cashBalance;
      document.getElementById("outputBox").value = "";
    }