function add(){
    var weight=prompt("Enter your weight:");
     var height=prompt("Enter your height:");
     var weight1=parseFloat(weight);
     var height1=parseFloat(height);
     var height=height1/100;
    var bmi=weight1/(height*height);
    var status=(bmi<=18.5)?"underweight":(bmi<18.5||bmi>=25)?"normal":(bmi>=30)?"overweight":"obese";
    document.getElementById("hi").innerText=`Your BMI is ${bmi.toFixed(2)} and you are ${status}`;
}

