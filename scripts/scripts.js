/****************** YOUR NAME: Haiden Porter

The instructions describe the missing logic that is needed; you will translate these into JavaScript in the places indicated.

You are encouraged to use the provided naming convention for ease of review.

*/

/****************** create variables ******************/
/* create variables to hold the values for modelName and duration */

// INSERT YOUR CODE HERE


let current_Model = "XYZ";
let num_Days = 0;


/****************** helper function ******************/
/* create a function called recalculate() which will
    - create a variable to represent the calculated-cost span element. That will look something like:
        // let costLabel = document.getElementById("calculated-cost");
    - check the value of the modelName variable, and use that to calculate the new total cost:
        e.g. if modelName is currently "XYZ", duration * 100 gives us the new total cost.
        if modelName is currently "CPRG", duration * 213 gives us the new total cost.
    - set the value of the calculated-cost element's innerHTML to this new value
*/

// INSERT YOUR CODE HERE


function update_Cost() {
    const cost_Output = document.getElementById("calculated-cost");

    let price_Per_Day;

    if (current_Model === "XYZ") {
        price_Per_Day = 100;
    } else {
        price_Per_Day = 213;
    }

    const total = num_Days * price_Per_Day;

    cost_Output.innerHTML = total.toFixed(2);
}




/****************** model button logic ******************/

/* 
- first, create a variable to represent the "Switch Model" pseudo-button (hint: can use getElementById)
- second, create a function called changeModel() which checks the value of the model name variable. This function will:
    - create a variable to represent the model-text span element
    - if modelName is currently "XYZ", change the value of modelName to "CPRG", and change the innerHTML of the model-text span element to "Model CPRG"
    - if modelName is currently "CPRG", change the value of modelName to "XYZ", and change the innerHTML of the model-text span element to "Model XYZ"
    - then, recalculate() the total cost.
- finally, uncomment the following line of JavaScript to have this function run automatically whenever the pseudo-button is clicked: */
    // modelButton.addEventListener("click", changeModel);

// INSERT YOUR CODE HERE



const model_Button = document.getElementById("model-button");

function switch_Model() {
    const model_Text = document.getElementById("model-text");

    if (current_Model === "XYZ") {
        current_Model = "CPRG";
        model_Text.innerHTML = "Model CPRG";
    } else {
        current_Model = "XYZ";
        model_Text.innerHTML = "Model XYZ";
    }

    update_Cost();
}

model_Button.addEventListener("click", switch_Model);




/****************** duration button logic ******************/
/*  - first, create a variable to represent the "Change Duration" pseudo-button.
    - then, create a function called changeDuration() that will
        - create a variable to represent the duration-text span element
        - prompt() the user for a new duration
        - save the result of the prompt() to the duration variable
        - change the innerHTML of the duration-text span element to this new value
        - recalculate() the total cost/
    - finally, attach this function to the "Change Duration" pseudo-button, so it runs whenever the button is clicked.
*/

// INSERT YOUR CODE HERE

const duration_Button = document.getElementById("duration-button");

function update_Days() {
    const duration_Text = document.getElementById("duration-text");

    let input = prompt("How many days do you want to rent the robot?");

    if (input !== null && input !== "") {
        num_Days = Number(input);
        duration_Text.innerHTML = num_Days;
        update_Cost();
    }
}
duration_Button.addEventListener("click", update_Days);

