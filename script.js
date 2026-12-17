// masalalar 110 funksiyaga doir

// 1.Funksiya yasang, ushbu funksiya 2ta argument qabul qilsin
// va ularning yig’indisini qaytarib bersin.

function argQow(son1, son2 = 0) {
  console.log(son1 + son2);
}
argQow(23, 27);

// 2.Minutlarni butun son sifatida qabul qilib, uni sekundlarga
// o’girib beradigan funksiya yasang.

function secMin(son = 0) {
  let secund = 60;
  console.log(son * 60);
}
secMin(10);

// 3.Funksiya butun son qabul qiladi. Funksiya ushbu butun
// sondan keyingi sonni qaytarsin

function butunSon(butun = 0) {
  console.log(butun + 1);
}
butunSon(69);

// 4.Funskiya uchburchakning asosi va balandligini qabul qiladi.
// Funksiya uchburchakning yuzini hisoblab qaytarsin. Uchburchak yuz

function UchburchakYuzi(asosi, balandlig) {
  console.log((asosi * balandlig) / 2);
}
UchburchakYuzi(6, 4);

// 5.Funksiya yoshni yil ko’rinishida qabul qiladi. ushbu funksiya
// yoshni kunlarda hisoblab natijani qaytarsin. Bir yil 365 kun deb
// oling.

function yosh(yil = 0) {
  let biryil = 365;
  console.log(biryil * yil);
}
yosh(18);

// 6.Quyidagi namunalarga muvofiq ravishda funksiyani tana
// qismini yozing.
function sonkub(kub = 0) {
  console.log(kub ** 3);
}
sonkub(10);

// 7.Massivni ichidan birinchi elementini qaytaradigan funksiya
// yasang
function FirstElement(arr) {
  return arr[0];
}
console.log(FirstElement([1, 2, 30]));
console.log(FirstElement(["olma", "anjir", "anor"]));

// 8.Funksiya 2ta argument qabul qilsin. Ushbu funksiya birinchi
// qiymatning ikkinchi qiymat bilan ko’paytmasini qaytarsin

function kopaytma(x1, y1) {
  console.log(x1 * y1);
}
kopaytma(3, 9);

// 9.Soat ko’rinishida qiymat kiritilsa, sekundlarda qaytaradigan
// funksiya yasang.

function soatsec(son3 = 0) {
  let sec = 3600;
  console.log(son3 * sec);
}
soatsec(10);

// 10.Uchburchakning uchinchi tomonining eng uzun qiymatini
// qaytaradigan funksiya yasang.

function tomon3(tomon1, tomon2) {
  console.log(tomon1 + tomon2 - 1);
}
tomon3(10, 8);

// 11.Ikkita son argument sifatida kiritilsa, ushbu ikkala sonni birinchisini ikkinchisiga bo’lgandagi qoldiqni qaytarib beradigan
// funksiya yasang

function qoldiq(a, b) {
  return a % b;
}
console.log(qoldiq(10, 10));

// 12.Turtburchakning bo’yi va eni berilsa uning yuzini hisoblab
// qaytaradigan funksiya yasang. Formula S = bo’yi * eni

function tortyuz(boy, en) {
  console.log(boy * en);
}
tortyuz(10, 2);

// 13.Funksiya “a” argument sifatida string ma’lumot qabul qiladi.
// ushbu funksiya “Something” stringiga ” ” bo’sh joy va “a”
// stringini birlashtirib qaytarsin

function somethingqow(a) {
  return "something " + a;
}
console.log(somethingqow("is better than nothing"));

// 14.Quyidagi namunalarga qaragan holatda funksiya yasang.

function kvadrat(son = 0) {
  console.log(son ** 2);
}
kvadrat(10);

// 15.Funksiya raqam qabul qiladi. Agar ushbu raqam 0dan kichik
// yoki teng bo’lsa funksiya rost qaytarsin aks holda yolg’on
function rostyolgon(son = 0) {
  if (son <= 0) {
    console.log(false);
  } else {
    console.log(true);
  }
}
rostyolgon(10);

// 16.Funksiya ko’p burchakli shaklning burchaklar sonini qabul
// qiladi. Natijada funksiya ushbu shaklning ichki burchaklar
// yig’indisini qaytarsin. Formula (n - 2) x 180

function burYigindi(n = 0) {
  console.log((n - 2) * 180);
}
burYigindi(5);

// 17.Basketbol o’yinida ikki ochkolik va uch ochkolik gollar
// mavjud. Agar funksiya 1-argument sifatida ikki ochkolik gollar
// sonini va 2-argument sifatida uch ochkolik gollar sonini qabul
// qilsa, jamoaning jami ochkosini qaytaradigan funksiya yasang
function ochko(gol1, gol2) {
  console.log(gol1 * 2 + gol2 * 3);
}
ochko(3, 4);

// 18.Quyidagi namunalarni kuzatgan holda unga muvofiq
// funksiya yasang.
function sozQow(a) {
  return a + "Edabit";
}
console.log(sozQow("javascript"));

// 19.Ikkita son kiritilsa, agar ularning yig’indisi 100dan kichkina
// bo’lsa rost, katta bo’lsa yolg’on qiymat qaytaradigan funksiya
// yasang.
function TrueFalse(son1, son2) {
  let result = son1 + son2;
  if (result < 100) {
    console.log(true);
  } else {
    console.log(false);
  }
}
TrueFalse(50, 51);

// 20.Quyidagi namunalarni kuzatgan holda unga muvofiq keladigan funksiya yasang
function printArray(n) {
  let arr = [];

  for (let i = 1; i <= n; i++) {
    arr.push(i);
  }

  return arr;
}

console.log(printArray(3));

// 21.Fermada turli xildagi hayvonlar mavjud. Shunday funksiya
// yasangki, ushbu funksiya jami fermadagi hayvonlar oyoqlari
// nechta ekanligini hisoblab qaytarsin. Bunda funksiya birinchi
// argument sifatida tovuqlar sonini, ikkinchi argument sifatida
// qo’ylarni va uchinchi argument sifatida sigirlarning sonini
// qabul qiladi
function farm(arg1, arg2, arg3) {
  console.log(arg1 * 2 + arg2 * 4 + arg3 * 4);
}
farm(2, 2, 2);

// 22.Javascriptda “&&” matiqiy operatori mavjud. Ushbu operator ikkita mantiqiy ifoda qabul qiladi. Quyidagi namunaga
// muvofiq keladigan funskiya yasang. Ushbu operatordan foydalangan

function and(f, t) {
  console.log(f && t);
}
and(false, true);

// 23.Funksiya 2ta son qiymat qabul qiladi. Agar 1-son 2-songa
// teng bo’lsa rost, aks holda yolg’on qiymat qaytsin. Bunda ikkala
// qiymatning ma’lumot turi bir xil bo’lsin.

function taq(son1, son2) {
  if (son1 == son2) {
    console.log(true);
  } else {
    console.log(false);
  }
}
taq(5, 6);

// 24.Futbolda ochkoni hisoblaydigan funksiya yasang. Bunda
// funksiya yutishlar soni, duranglar soni va mag’lubiyatlar sonini
// qabul qiladi. 1ta yutish = 3 ochko, 1ta durang = 1 ochko, 1ta
// mag’lubiyat = 0 ochko hisoblanadi.

function football(yutish, durang, defeat = 0) {
  console.log(yutish * 3 + durang * 1 + defeat * 0);
}
football(2, 4, 1);

// 25.Funskiya soatlar va minutlarni argument sifatida qabul
// qiladi. Ushbu funkisya soatlar va minutlarni sekundga o’girib
// ularning yig’indisini qaytarsin.

function sekund(soat, minut) {
  console.log(soat * 3600 + minut * 60 + " sekund");
}
sekund(1, 10);

// 26.Quyidagi namunalarni kuzatgan holda funksiya yasang.

function fun(n) {
  for (let i = 2; i < n; i++) {
    if (n % i == 0) {
      return false;
    }
  }
  return true;
}

console.log(fun(10));

// 27.Funskiay 2ta istalgan turdagi qiymatlar qabul qiladi. Agar
// ushbu 2ta qiymat ham qiymat jihatidan ham ma’lumot turi
// jihatidan teng bo’lsa rost, aks holda funkisya yolg’on qiymat
// qaytarsin.
function qiymat(arg1, arg2) {
  if (arg1 === arg2) {
    console.log(true);
  } else {
    console.log(false);
  }
}
qiymat("0", 0);

// 28.Funksiya boolean qiymat qabul qiladi. Ushbu funksiya
// boolean qiymatni stringga o’girib qaytarib bersin.

function qiymat2(n = true || false) {
  console.log(n.toString());
}
qiymat2(true);

// 29.Arrow funksiyasini yarating ushbu funksiya shunchaki
// berilgan qiymatni qaytarsin
const arrowm = (n) => {
  return n;
};

console.log(arrowm("3"));

// 30.Framelar sonini hisoblaydigan funksiya yarating. Frame bu
// 1 sekundda necha marta ko’rinishlar soni aylanishi. Funksiya
// minutlar va 1 sekundda nechta framelar soni aylanishini argument sifatida qabul qiladi. Funksiya jami framelar sonini
// qaytarsin.

function frame(fr, sec) {
  console.log(fr * (sec * 60));
}
frame(1, 10);

// 31.Oddiy matematik amallar ketma-ketligi string ko’rinishida
// funksiyaga argument sifatida beriladi. Ushbu funksiya matematik ifodani bajarin

function calc(n) {
  console.log(n.toString());
}
calc(1 + 1);

// 32.Shunday funksiya yasangki, unda 2ta butun son argument
// qilib beriladi. Agar ushbu sonlardan birontasi 10ga teng bo’lsa
// yoki ularning yig’indisi 10ga teng bo’lsa funksiya rost qiymat
// qaytaradi. Aks hold yolg’on

function on(arg1, arg2) {
  if (arg1 == 10 || arg2 == 10 || arg1 + arg2 == 10) {
    return true;
  }
  return false;
}
console.log(on(5, 5));

// 33.Mashina kilometriga 10litr benzin ichadi. Mashina doim
// yo’lga chiqishdan oldin kamida 100litr benzin bilan chiqadi.
// Agar masofa funksiyaga argument sifatida berilsa, ushbu masofaga chiqish uchun Mashina necha litr benzin bilan chiqishi
// keraglini funksiya qaytarib bersin

function masofa(n) {
  let benzin = 100;
  let kmbenzin = 10;
  if (n <= 10) {
    console.log("masofa uchun benzin yetarli");
  }
  console.log(n * kmbenzin - benzin);
}
masofa(500);

// 34.Quyidagi namunaga nazar tashlagan holda funksiya yasang.

function katta(ar6, ar5) {
  if (ar6 < ar5) {
    return ar5;
  } else {
    return ar6;
  }
}
console.log(katta(100, 3));

// 36.Funksiyaga 2ta argument sifatida string ko’rinishidagi ma’lumotlar beriladi. Agar ushbu ikkala stringdagi belgilar soni bir17
// DASTURLASHDAN MASALALAR
// birinikiga teng bo’lsa funksiya rost qiymat qaytarsin, aks hold
// yolg’on.

function str(str1, str2) {
  if (str1.length == str2.length) {
    console.log(true);
  } else {
    console.log(false);
  }
}
str("ag", "AD");

// 37.Shunday funksiya yasangki, unga string argument qilib
// beriladi, agar ushbu string bo’sh bo’lsa funksiya true qaytaradi,
// aks holda false.
function bow(string) {
  if (string == "") {
    console.log(true);
  } else {
    console.log(false);
  }
}
bow("salom");

// 38.Shunday funksiya yasang.Unda butun son argument qilib
// beriladi. Agar ushbu butun son 5ga bo’linsa, funksiya true
// qaytarsin, aks holda false.
function bew(n) {
  if (n % 5 == 0) {
    console.log(true);
  } else {
    console.log(false);
  }
}
bew(126);

// 39.Shunday funksiya yasang.Unda butun son argument qilib
// beriladi. Agar ushbu butun son 100ga bo’linsa, funksiya true
// qaytarsin, aks holda false.

function bew(n) {
  if (n % 100 == 0) {
    console.log(true);
  } else {
    console.log(false);
  }
}
bew(100);

// 40.Shunday funksiya yasangki, ushbu funksiya stringni ichida
// nechta belgi borligini aytsin. Bunda length propertisidan foydalanmang va rekursiv f
function uzunlik(str) {
  if (str.length == 0) {
    return 0;
  }

  return 1 + uzunlik(str.slice(1));
}

console.log(uzunlik("apple")); // 5
console.log(uzunlik("make")); // 4
console.log(uzunlik("")); // 0

// 41.Funksiya 2ta argument qabul qiladi. Birinchi argument
// ikkinchi argumentdan katta emas. Agar birinchi argumentni
// ikkinchisiga bo’linsa, funksiya true qaytaradi aks holda false

function ipr(arg1, arg2) {
  arg1 >= arg2;
  if (arg1 % arg2 == 0) {
    console.log(true);
  } else {
    console.log(false);
  }
}
ipr(95, 5);

// 42.Funksiyaga raqam string ko’rinishida berilsa, funksiya ushbu
// ma’lumotni yana raqam ma’lumot turi ko’rinishida qaytarib
// bersin
function number(son) {
  return Number(son);
}
console.log(number("99"));

// 43.To’rtburchakning yuzini hisoblaydigan funksiya yasang.
// Bunda funksiyaga to’rtburchakning(ya’ni to’g’ri turtburchak)
// tomonlari beriladi. Funksiya uning yuzini qaytarishi kerak,
// agar tomonlar xato kiritilgan bo’lsa funksiya -1 qaytarsin.
function yuz(boy, en) {
  if (boy <= en) {
    return -1;
  }
  return boy * en;
}
console.log(yuz(6, 6));

// 44.Funksiyaga ism va familiya argument qilib berilsa, funksiya
// “ism, familiya” formatdagi string qaytarsin

function IsmFam(ism, familiya) {
  return `${familiya} ${ism}`;
}
console.log(IsmFam("sardorbek", " ibrohimjonov"));

// 45.Quyidaga namunani kuzatgan holda funksiya yasang

function bug(matn) {
  if (matn.includes("good")) {
    console.log(true);
  } else if (matn.includes("bad")) {
    console.log(false);
  }
}
bug("it's a good day");

// 46.Shunday funksiya yasangki, ushbu funksiya 2ta argument
// qabul qiladi. Birinchi argument massive, ikkinchi argument
// ushbu massivni boshidan boshlab nechta elementni tushurib
// qoldirish. Tushirib qoldirilgandan so’ng funksiya natijani
// qaytarsin.

function massive(arr, son) {
  return arr.slice(son);
}
console.log(massive([1, 2, 3], 1));
console.log(massive([1, 2, 3], 2));
console.log(massive([1, 2, 3], 5));
console.log(massive([1, 2, 3], 0));

// 47.Funksiya argument sifatida ovoz berib qo’llab quvvatlashlar
// soni va ovoz berib qo’llamaganlar sonini qabul qiladi. Funksiya
// natijani qaytarsin.
function ovozlar(yes, no) {
  return yes - no;
}
console.log(ovozlar(12, 19));

// 48.Funksiya son qabul qilsa, ushbu sonning negativini qaytarsin

function minus(son) {
  return son / -1;
}
console.log(minus(4));

// 49.Massivni elementlarini o’rnin almashtiradigan funksiya
// yasang. Reverse metodi siz ham urinib ko’ring.
function teskari(arr) {
  return arr.reverse();
}
console.log(teskari([1, 2, 3, 4, 5]));

// 50.Kinoteatrga bollar kino ko’rgani kirmoqchi bunda 2ta talab
// mavjud. Shunda funksiya 2ta argument qabul qiladi. Bolaning
// yoshini va ota-onasi bilan birgami degan boolean qiymat. Agar
// bolaning yoshi kamida 15 bo’lsa va ota-onasi bilan birga bo’lsa
// funksiya true qaytarsin aks holda false.
function kino(age, OtaOna) {
  if (age <= 15 && OtaOna === true) {
    return true;
  }
  return false;
}
console.log(kino(16));

// 51.Quyidagi namunalarda kamchilik bor funksiya aslida har
// bir massivning elementiga 1 qo’shishi kerak. Funksiya to’g’ri
// yasang

function qow(arr) {
  let count = [];
  for (let i = 0; i < arr.length; i++) {
    count.push(arr[i] + 1);
  }
  return count;
}
console.log(qow([1, 2, 3, 4, 5]));

// 52.Template string yordamida ya’ni backticlar orqali “ ushbu
// formatdagi stringni hosil qiling
var ism = "sardorbek";
var familiya = "ibrohimjonov";
var natija = ` ${ism} ${familiya}`;
console.log(natija);

// 53.Quyidagi namunani ternary operator ko’rinishida yozing.
// Ternary operatorga misol:
function ternary(son1, son2) {
  if (son1 === son2) {
    return "sonlar teng";
  }
  return "sonlar teng emas";
}
console.log(ternary(2, 2));

// 54.Funksiya string qabul qiladi. Agar ushbu stringning uzunligi.
// juft bo’lsa funksiya true qaytarsin, aks holda false

function str(matn) {
  if (matn.lenght % 2 == 0) {
    return true;
  }
  return false;
}
console.log(str("salom"));

// 55.Funksiya 2ta argument qabul qiladi. Ikkala argument ham
// son, funksiya 1-sonni 2-songa darajaga ko’tarilgan qiymatni
// qaytarsin

function daraja(son1, son2) {
  return son1 ** son2;
}
console.log(daraja(2, 10));

// 56.Funksiya massiv qabul qiladi. Ushbu funksiya massivning
// so’nggi elementini qaytarib bersin.

function last(arr) {
  return arr[arr.length - 1];
}
console.log(last([1, 2, 3, 4, 5]));

// 57.Kabisa yilini aniqlaydigan funksiya yasang. Agar kiritilgan
// yil kabisa bo’lsa funksiya true qaytaradi, aks holda false. Kabisa
// yili 4ga bo’linadigan yil bo’lib, lekin 100ga bo’linsa u holda
// 400ga ham bo’linganidagina kabisa hisoblanadi

function kabisa(yil) {
  yil.length = 4;
  if (yil % 4 == 0) {
    return "kabisa yili";
  }
  return "kabisa yili emas";
}
console.log(kabisa(2020));

// 58.Funskiyaga so’z kiritilsa funksiya ushbu so’zni birinchi
// harfisiz qaytarib bersin

function xarf(matn) {
  return matn.slice(1);
}
console.log(xarf("olma"));

// 59.Boolen qiymatini teskarisini qaytarib beradigan funksiya
// yasang.

function teskari(qiymat = Boolean) {
  if ((qiymat = true)) {
    return false;
  }
  return true;
}
console.log(teskari(true));

// 60.Funskiya son qabul qiladi, agar son juft bo’lsa funskiya “juft”
// qaytaradi, agar toq bo’lsa “toq” qaytarsin.
function juftoq(son) {
  if (son % 2 == 0) {
    return "juft";
  }
  return "toq";
}
console.log(juftoq(15));

// 61.Quyidagi rasmga muvofiq qutilar teriladi. Qutilarning
// qavatiga qarab ularning soni oshib boradi
function quti(qavat) {
  return qavat * qavat;
}
console.log(quti(4));

// 62.Funskiya massiv qabul qiladi, ushbu massivni ichida yoki
// stringlar yoki numberlar joyshlashgan bo’ladi. funksiya massiv
// elementlarini bitta string qilib qaytarsin.

function strnum(arr) {
  let bow = "";
  for (let i = 0; i < arr.length; i++) {
    bow += arr[i];
  }
  return bow;
}
console.log(strnum(["salom", 123, "hello"]));

// 63.Funksia 2ta sonlardan iborat massiv qabul qilsa, ularni
// birlashtirib bitta massiv ko’rinishida qaytarib bersin
function masqow(arr) {
  let qowvor = [];
  for (let i = 0; i < arr.length; i++) {
    qowvor.push(...arr[i]);
  }
  return qowvor;
}
console.log(
  masqow([
    [1, 2, 3],
    [1, 2, 3],
  ]),
);

// 64.Funskiya 2ta argument qabul qiladi. 1-argument massiv,
// 2-argument ushbu massivning biron elementi. Funksiya ushbu
// elementning massiv ichida nechinchi indexda turishini qaytarib
// bersin

function sanoq(arr, str) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === str) {
      return i;
    }
  }
}
console.log(sanoq(["hi", "edabit", "fgh", "abc"], "fgh"));

// 65.Funksiya massive bilan index qabul qilsa, ushbu indexdagi
// massiv elementini qaytarsin.
// !!! Indexni eng kichik qiymatga qarab yaxlitlang.
function inmas(arr, index) {
  index = Math.floor(index);
  return arr[index];
}
console.log(inmas([1, 2, 3, 4, 5, 6], 10 / 2));

// 66.Quyidagi namunani kuzatgan holda funksiya yasang

function qow(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    count += arr[i];
  }
  return count;
}
console.log(qow([1, 2, 3, 4, 5]));

// 67.Funksiyaga son so’z ko’rinishida kiritilsa, raqam ko’rinishida
// qaytarilsin
// “bir” -> 1

function sozson(matn) {
  switch (matn) {
    case "nol":
      return 0;
      break;
    case "bir":
      return 1;
      break;
    case "ikki":
      return 2;
      break;
    case "uch":
      return 3;
      break;
    case "tort":
      return 4;
      break;
    case "besh":
      return 5;
      break;
    case "olti":
      return 6;
      break;
    case "yetti":
      return 7;
      break;
    case "sakkiz":
      return 8;
      break;
    case "toqqiz":
      return 9;
      break;
    default:
      break;
  }
}
console.log(sozson("bir"));

// 68.Funskiyaga sonlar massivi beriladi, va 2-argument sifatida
// bitta son beriladi agar ushbu son massivni ichida bo’lsa funksiya
// true qaytarsin, aks holda false

function tp(arr, str) {
  for (let i = 0; i < arr.length; i++) {
    if ((arr[i] = str)) {
      return true;
    }
  }
}
console.log(tp([1, 2, 3, 4, 5], 3));

// 69.Funskiya sonlar va stringlar massivi berilsa, massivning
// ichidagi sonlarni stringga o’girib, ushbu massivni funksiya yana
// qaytarib bersin
function qaytar(arr) {
  let bow = [];
  for (let i = 0; i < arr.length; i++) {
    bow.push(arr[i].toString());
  }
  return bow;
}
console.log(qaytar([1, 2, "a", "b"]));

// 70.Kubik rubik yasash uchun kubikchalar kerak bo’ladi.
// Funksiya kubik rubikni necha qatorligiga qarab turib,
// kubikchalar sonini qaytasin.

function kubik(n) {
  return n * n * 6;
}
console.log(kubik(3));

// 71.Oddiy avtomobil 4ta yo’lovchi va 1ta havdovchini o’z ichiga
// olishi mumkin. Bundan kelib chiqib safarga chiqish uchun
// odamlar soni aniq bo’lsa funksiya kamida nechta avtomobil
// kerakligini qaytarsi
function avto(num) {
  let yolovchi = 4;
  if (avto == yolovchi) {
  }
  return num / yolovchi;
}
console.log(avto(40));

// 72.Funksiya tekshirisin, agar unga berilgan stringda bo’sh joy
// mavjud bo’lsa true qaytarsin, aks holda false
function tf(bulin) {
  if (bulin.includes(" ")) {
    return true;
  } else {
    return false;
  }
}
console.log(tf("Hello World"));

// 73.Funksiya biron qutining olchamlari ma’lumotlarini object
// sifatida qabul qiladi. funksiya ushbu qutining hajmini qaytarib
// bersin. Hajm = Balandlik * Eni * Uzunlik
function hajm(quti) {
  return quti.width * quti.length * quti.height;
}

console.log(hajm({ width: 2, length: 5, height: 1 }));

// 74.Funksiya son1, son2 va massiv qabul qiladi. Funksiya ushbu
// massivni ichidan son1dan katta va son2dan kichik sonlarni
// ajratib olib yangi massiv qaytarsin. Bunda son1 doim son2dan
// kichik.
function compare(son1, son2, arr) {
  let yangi = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > son1 && arr[i] < son2) {
      yangi.push(arr[i]);
    }
  }
  return yangi;
}
console.log(compare(3, 8, [1, 5, 95, 0, 4, 7]));

// 75.Funksiya massiv qabul qiladi. Ushbu funksiya unga berilgan
// massiv elementlariga mos o’rinda joylashgan elementlarning
// turini saqlagan massiv qaytarsin.

function turlar(arr) {
  let yangi = [];
  for (let i = 0; i < arr.length; i++) {
    yangi.push(typeof arr[i]);
  }
  return yangi;
}
console.log(turlar([1, 2, "null", []]));

// 76.Funskiya string va number qabul qiladi. Funksiya ushbu
// stringni berilgan son miqdoricha qayta-qayta yozib natijani
// string ko’rinishida qaytarsin.
function kopaytirish(str, miqdor) {
  if (typeof str === "string" && typeof miqdor === "number") {
    return str.repeat(miqdor);
  } else {
    return "ikkalasi ham raqam";
  }
}
console.log(kopaytirish("Matt", 3));

// 77.Funksiyaga so’z kiritilsa, agar ushbu so’z ko’plikda bo’lsa
// funksiya true qaytarsin, aks holda false.

function koplik(str) {
  if (str.includes("lar")) {
    return true;
  } else {
    return false;
  }
}
console.log(koplik("senlar"));

// 78.Funksiya string qabul qiladi. Ushbu funksiya ushbu stringni
// bosh va oxirgi harflarini birlashtirgan stringni qaytarsin.
function nen(str) {
  let yangi = "";
  let everything = str.charAt(0);
  let something = str.charAt(str.length - 1);
  yangi += something + everything;
  return yangi;
}
console.log(nen("salom"));

// 79.Jon so’zni qiynalib talaffuz qiladi. Masalan quyosh so’zini
// qu… qu… quyosh deb, daraxt so’zini da… da… daraxt deb, ya’ni
// boshida 2 marta so’zini 2ta harfini aytadi keyin hammasini.
// Agar funksiya string kiritilsa xuddi shunday formatda string
// qaytarsin.
function ikki(str) {
  let yangi = "";
  let something = str.slice(0, 2);
  let qaytar = something.repeat(2);
  yangi += qaytar + str;
  return yangi;
}
console.log(ikki("outstanding"));

// 80.Quyidaga namunani kuzatgan holda funksiya yasang
function ahvol(kayfiyat) {
  let result = "Today, I am feeling ";
  if (kayfiyat === "") {
    return "Today, I am feeling natural";
  } else {
    return (result += kayfiyat);
  }
}
console.log(ahvol(""));

// 81.Funksiyaga so’z berilsa, ushbu funksiya ushbu so’zda nechta
// bo’g’in borligini aytsin
function soz(bogin) {
  let harflar = "AEIOUaeiou";
  let count = 0;
  for (let i = 0; i < bogin.length; i++) {
    if (harflar.includes(bogin[i])) {
      count++;
    }
  }
  return count;
}
console.log(soz("salom"));

// 83.Funksiyaga 2ta so’z beriladi, anashu 2ta so’z bir-biriga teng
// bo’lsa true qaytsin, aks holda false. Bunda ikkala so’zining katta
// yoki kichik harflarda yozilgani ahamiyatsiz deb oling.
function tekshir(str1, str2) {
  return str1.toLowerCase() === str2.toLowerCase();
}
console.log(tekshir("sAlOm", "salom"));

// 84.Funksiyaga so’z berilsa, funksiya ushbu so’zining nechta
// belgidan iborat ekanligini qaytarsin. Bunda string.length
// propertisizdan foydalanish mumkin emas !!!

function sozsoni(soz) {
  let count = 0;
  for (let i = 0; i < soz.length; i++) {
    count++;
  }
  return count;
}
console.log(sozsoni("salom"));

// 85. Karona virusdan tuzalganlar soni, yangi kasallanganlar
// soni va hozirda kasallar soni natijalari qo’limizda mavjud.
// Tuzalganlar soni va yangi kasallar soni har kuni bir xil natija.
// Funksiya necha kundan keyin barcha tuzalishini qaytarsin.
function kun(tuzalgan, yangi, kasallar) {
  let count = 0;

  while (kasallar > 0) {
    kasallar -= tuzalgan - yangi;
    count++;
  }

  return count;
}

console.log(kun(4000, 2000, 77000)); // 39

// 86.Quyidagi namunani kuzatgan holda funkisya yasang.
function ola(arr) {
  let count = [];
  for (let i = 0; i < arr.length; i++) {
    count.push(arr[i] * 2);
  }
  return count;
}
console.log(ola([2, 5, 3]));

// 87.Funksiya so’zlar massivini qabul qiladi. Funksiya ana shu
// so’zlarning uzunligidan iborat bo’lgan yangi massiv qaytarsin
function nam(arr) {
  let count = [];
  for (let i = 0; i < arr.length; i++) {
    count.push(arr[i].length);
  }
  return count;
}
console.log(nam(["salom", "tikaman"]));

// 88.Taksi kilometriga 1000 so’mdan haq oladi. Lekin birinchi
// kilometri 4000 so’m. Agar funksiya taksiga to’langan yakuniy
// summani qabul qilsa. Funksiya taksining necha kilometr yurganini qaytarsin
function taksi(summa) {
  let km = 1;
  summa -= 4000;

  for (let i = 0; i < summa; i += 1000) {
    km++;
  }

  return km;
}

console.log(taksi(7000)); // 4

// 89.Funksiya matn qabul qilsa, ushbu funksiya ushbu matnda “d”
// harfi nechi marta ishtirok etganligini qaytarsin. “d” harfining
// katta kichikligini ahamiyati yo’q.
function qaytar(str) {
  let harf = "Dd";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (harf.includes(str[i])) {
      count++;
    }
  }
  return count;
}
console.log(qaytar("damaD"));

// 90.Funksiya string qabul qiladi. Va har belgini orasiga bo’sh joy
// qo’yib qaytarsin.
function bow(space) {
  let joy = "";
  for (let i = 0; i < space.length; i++) {
    joy += space[i] + " ";
  }
  return joy;
}

//   91.Funksiya 2ta son argument qabul qiladi. Funksiya shunday
// qiymat qaytarsinki, ushbu qiymat ana shu ikkala sondan katta
// va 2-chi songa bo’linsin"));
function arg(son1, son2) {
  for (let i = son1 + 1; i < 100000; i++) {
    if (i > son1 && i % son2 == 0) {
      return i;
    }
  }
}
console.log(arg(5, 3)); // 6
console.log(arg(10, 4)); // 12

// 92.Agar men cafedan 3ta kofe olsam yana 1ta tekinga qo’shib
// berishadi. Funksiya nechta kofe olsam meni qo’limda jami
// nechta kofe bo’lishini qaytarsin.
function kofe(prize) {
  let bepul = Math.floor(prize / 3);
  return prize + bepul;
}
console.log(kofe(4));

// 93.Funksiyaga string va son berilsa, ushbu stringning oxirigi
// belgisini funksiya son marta takrorlab qaytarib bersin
function takrorla(str, num) {
  let count = str;
  for (let i = 0; i < num; i++) {
    count += str.charAt(str.length - 1);
  }
  return count;
}
console.log(takrorla("salom", 3));
// 94.Funksiyaga sonlar massivi berilsa, Ana shu massivdagi 5dan
// katta bo’lgan elementlarni yig’indiisini qaytarsin.
function besh(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 5) {
      count += arr[i];
    }
  }
  return count;
}
console.log(besh([1, 5, 20, 30, 4, 9, 18]));

// 95.Funksiyaga massiv berilsa, ushbu funksiya massiv elementlarini barchasini yigindisini qaytarsin
function qow(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    count += arr[i];
  }
  return count;
}
console.log(qow([-2, 84, 23]));

// 96.Funksiyaga faylning manzili kiritiladi. Funksiya ushbu
// ma’lumotdan faylining nomi ajratib bersin.
function faylNomi(manzil) {
  let index = manzil.lastIndexOf("/");
  return manzil.slice(index + 1);
}

console.log(faylNomi("C:/Users/Sardor/Desktop/photo.png"));

// 97.Doston uyidan masofalar bosib o’tadi. Uyidan yo oldinga
// yoki orqaga. Bosib o’tilgan masoflar massivi funksiya berilsa,
// funksiya Doston uyiga qaytishi uchun qancha masofa bosib
// o’tishini aytsin
function Doston(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    count += arr[i];
  }
  return Math.abs(count);
}
console.log(Doston([-6, -6]));

// 98.Funksiya uchburchakning tomonlari argument qilib beriladi.
// Agar ushbu berilgan tomonlardan uchburchak yasab bo’lsa
// unda funksiya true qaytarsin, aks holda false. Uchburchakning
// qoida, istalgan 2ta tomonining yig’igindisi uchunchi tomondan
// katta bo’lsagina uchburchak hosil bo’ladi.
function triangle(son1, son2, son3) {
  if (son1 + son2 > son3 && son1 + son3 > son2 && son3 + son2 > son1) {
    return true;
  } else {
    return false;
  }
}
console.log(triangle(6, 6, 5));

// 99.Funksiya 2 son oralig’gini qabul qilsa, ushbu 2ta son
// orasidagi sonlardan tuzilgan massivni ushbu funksiya
// qaytarsin.
function interval(son1, son2) {
  count = [];
  for (let i = son1 + 1; i < son2; i++) {
    count.push(i);
  }
  return count;
}
console.log(interval(10, 15));

// 100.Quyidagi namunani kuzatgan holda funksiya yasang
function namuna(str) {
  let arr = str.split("*");

  let teg = arr[0];
  let son = Number(arr[1]);

  let count = "";

  for (let i = 0; i < son; i++) {
    count += `<${teg}></${teg}>`;
  }

  return count;
}

console.log(namuna("div*2"));
console.log(namuna("p*1"));
console.log(namuna("li*3"));
