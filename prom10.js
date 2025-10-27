const componerTransformaciones = (func1,func2) => text => func2(func1(text));
const mayus = text => text.toUpperCase();
const signo = text => text + "!";
const transformar =componerTransformaciones(mayus,signo);
console.log(transformar("hola"));
console.log(transformar("Aedo"));
console.log(transformar("Diego"));

