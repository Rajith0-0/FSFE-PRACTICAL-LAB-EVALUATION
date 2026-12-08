import abc, { add, PI } from "./math.js"; //{} for named functions, default no need {}

document.body.innerHTML +=
"Value of PI: " + PI + "<br>" +
"Addition (5 + 3): " + add(5,3) + "<br>" +
"Multiplication (4 x 6): " + abc(4, 6);