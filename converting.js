// Task 1: Decode the Following Reversed Messages

let message1 = ` !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks
gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam
gnidoC`;
let decodeMessage1 = message1.split('').reverse().join('');
console.log(decodeMessage1);


let message2 = `!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw
gnitirw edoc tuB`;
let decodeMessage2 = message2.split('').reverse().join('');
console.log(decodeMessage2);


let message3 = `!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI
.lanoisseforp a ekil leef ot evah t'nod uoY`;
let decodeMessage3 = message3.split('').reverse().join('');
console.log(decodeMessage3);


let message4 = `.rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom
tcefrep eht rof tiaw t'noD .yadot trats tsuJ`;
let decodeMessage4 = message4.split('').reverse().join('');
console.log(decodeMessage4);


//Task 2: Write your own reverse messages

let message5 = "Keep moving forward. Every step counts. You’ve got this.";
let reverseMessage5 = message5.split('').reverse().join('');
console.log(reverseMessage5);

let message6 = "Keep calm. Push forward. Win.";
let reverseMessage6 = message6.split('').reverse().join('');
console.log(reverseMessage6);
