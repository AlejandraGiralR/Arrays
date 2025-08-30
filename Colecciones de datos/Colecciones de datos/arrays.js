

//Declaracion de un array
/*                 //0      1        2
let frutas = ["mango","fresas","bananos"];

//mostrar datos
document.write("Frutas: "+frutas + "<br>")

//Mostrar por posicion
//document.write("Frutas: "+frutas[1] + "<br>")

 */

/* 
//Llenar array dinamicamente
let frutas =[];
let totalFrutas = Number(prompt("¿Cuantas frutas vas a comprar?"))

for (let x =0; x < totalFrutas; x++){
    frutas[x]=prompt("Digite fruta #"+(x+1));
}

//mostrar datos dinamicamente
for(let y=0; y < frutas.length;y++){
    document.write("Fruta "+(y+1)+": "+frutas[y]+"<br>")
} */

/*     // Metodos de los arrays
let frutas = ["Fresas", "Mangos", "Bananos"];

//propiedad length ->Indica el total de los datos guardados
document.write("Frutas : "+frutas+"<br>");
document.write("Total frutas : "+frutas.length+"<br>");

//Metodo push ->Agrega un nuevo dato en la ultima posicion
frutas.push("Kiwis");
document.write("Frutas : "+frutas+"<br>");
document.write("Total frutas : "+frutas.length+"<br>");

//Metodo unshift() ->Agrega un nuevo dato en la primera posicion
frutas.unshift("Peras");
document.write("Frutas : "+frutas+"<br>");
document.write("Total frutas : "+frutas.length+"<br>");

//Metodo pop() ->Elimina el ultimo dato del array
frutas.pop();
document.write("Frutas : "+frutas+"<br>");
document.write("Total frutas : "+frutas.length+"<br>");

//Metodo shift()->Elimina el primer dato del array
frutas.shift();
document.write("Frutas : "+frutas+"<br>");
document.write("Total frutas : "+frutas.length+"<br>");

//metodo slice(inicio,final)->seleccionar un rango de datos
let frutadelmedio=frutas.slice(1,2);
document.write("Frutas : "+frutas+"<br>");
document.write("fruta seleccionada : "+frutadelmedio+"<br>");

//Metodo splice(posicion,eliminar,agregar/reemplazar)->Agrega, reemplaza y elimina uno o varios datos del array

//let frutaEliminada = frutas.splice(1,1);//Eliminar
//frutas.splice(1,1,"Uvas");//Reemplazar un dato
frutas.splice(2,0,"Uvas")//Agregar uun dato

document.write("Frutas : "+frutas+"<br>");

//Metodo forEach()-> Ciclo integrado en el array
frutas.forEach(function(fruta,pos){
    document.write(pos +"<------>"+fruta+"<br>")
}); */

let sancocho =[
    "Hola",//0
    566,//1
    true,//2
    function(){//3
        return "Hola desde funcion"
    },
    ["Hola desde array",5454,false]//4

];

//Mostrar datos
document.write("dato : "+ sancocho[0]+"<br>");
document.write("dato : "+ sancocho[1]+"<br>");
document.write("dato : "+ sancocho[2]+"<br>");
document.write("dato : "+ sancocho[3]()+"<br>");//Los parentesis hacen q la funcion se ejecute y q no me salga el codigo
document.write("dato : "+ sancocho[4][1]+"<br>");//array matriz, un array dentro de otro, primero posicion y luego objeto del array
