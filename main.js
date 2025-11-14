// DRY Don't Repeat Yourself

// Funzioni
// Il corpo della funzione deve essewre astratto e con i parametri formali e reali rendo riutilizzabile la sua logica
// La funzione ha uno scope locale


// DIchiarando una funzione
function presentati(name, surname){
    let mioNome = "Francesco "
    console.log(`Ciao mi chiamo ${surname}, ${mioNome} ${surname}`);
}


// console.log(mioNome);
// Scope globale
let name1 = "Francesco"
let surname1 = "Talamona"
let name2 = "Giovanni"
let surname2 = "Bianchi"

// Invocazione della funzione
presentati(name1, surname1);
presentati(surname2, name2);


// let argoments = ["Javascript", "Php", "laravel", "Python"];
// function getArguments(){
   
//     for (let i = 0; i < argoments.length; i++) {
//         console.log(argoments[i]);
//     }
// }

// console.log(prova);
// getArguments();

// Return
// User function
// Built in function

function sum(a=0, b=0){
    
    let result =  a + b;
    

    return result;

    
}
let num1 = 6
let num2 = 7

let result = sum(1);

// console.log(sum(3,4));
// console.log(sum(7,9));
// console.log(sum(num1, num2));
// console.log(sum(12123615, 89375893465));
// console.log(sum());

function calculator(num1, num2, operation){
    switch (operation) {
        case "+":
            return num1 + num2;
           
        case "-":
            return num1 - num2;
           
        case "*":
            return num1 * num2;
           
        case "/":
            return num1 / num2;
           
        default:
            console.log("Operation not found");
            break;
         
    }
}

// let firstNumber = +prompt("Inserisci il primo numero");
// let secondNumber = +prompt("Inserisci il secondo numero");
// let operation = prompt("Inserisci l'operazione");

// let risultato =calculator(firstNumber, secondNumber, operation);

// console.log(risultato);