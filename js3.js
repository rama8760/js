function runTask() {

    // Data types
    let number = Number(document.getElementById("num").value);
    let arr = [1, 2, 3];
    let obj = { name: "User", age: 20 };

    console.log(typeof number); // number
    console.log(typeof arr);    // object
    console.log(typeof obj);    // object

    
    if (number > 0 && number <= 100) {
        console.log("VALIED");
    } else {
        console.log("NOT");
    }

   
    let evenSum = 0;
    let oddSum = 0;

    for (let i = 0; i <= number; i++) {

        if (i === 0) continue;

        if (i % 2 === 0) {
            evenSum += i;
        } else {
            oddSum += i;
        }

        if (i === number) break;
    }

    document.getElementById("result").innerHTML =
        "sum of odd: " + oddSum + "<br>" +
        "sum of even: " + evenSum;
}
