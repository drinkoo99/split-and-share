document.addEventListener('DOMContentLoaded',()=>{
  //info: Select the the button, where the calculation will be performed
  const calculateBtn = document.getElementById('calculateBtn');

  //info: Add addEventListener to button
  calculateBtn.addEventListener('click', ()=>{
    //info: Select the user inputs
    const bill = parseFloat(document.getElementById('bill').value);
    const service = parseFloat(document.getElementById('service').value);
    const people = parseFloat(document.getElementById('people').value);

    //info: Select the containers, where the result is going to display
    const tipAmount = document.getElementById('tipAmount');
    const totalAmount = document.getElementById('totalAmount');
    const perPerson = document.getElementById('perPerson');
    const tipPerPerson = document.getElementById('tipPerPerson');

    //info: Saving the calculations in variables
    const tip = service * bill;
    const totalBill = tip + bill;
    const perPersonAmount = totalBill / people;
    const tipPerPersonAmount = tip / people;

    //info: Displaying the results
    tipAmount.innerHTML = `$${tip.toFixed(2)}`;
    totalAmount.innerHTML = `$${totalBill.toFixed(2)}`;
    perPerson.innerHTML = `$${perPersonAmount.toFixed(2)}`;
    tipPerPerson.innerHTML = `$${tipPerPersonAmount.toFixed(2)}`;

    //info: Making some checks in user values
    if(bill <= 0 || isNaN(bill)){
      alert('Please enter a valid number');
    } else if(people <= 0 || isNaN(people)) {
      alert('Please enter a valid number');
    }
  })


});
