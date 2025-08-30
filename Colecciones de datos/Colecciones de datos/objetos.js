//Declarar un objeto
/* 
let verduras={
    "v1":"tomate",
    v2:"cebolla",
    v3: "Lechuga",
    "1":"Zanahoria"
}

verduras.v4="Pepino";

let totalVerduras = Object.keys(verduras).length;
//Mostrar los datos en un objeto
document.write("Total verduras: " + totalVerduras + "<br>")
document.write("Verdura: "+verduras+"<br>");//Esta falla, muestra object object
document.write("Verdura: "+verduras.v1+"<br>");
document.write("Verdura: "+verduras.v2+"<br>");
document.write("Verdura: "+verduras[1]+"<br>");
document.write("Verdura: "+verduras.v4+"<br>")
 */

//Guardar varios tipos de datos en un objeto
/* let sancocho={
    "s1":"hola",
    "s2":35549654,
    "s3":false,
    "s4": function(){
        return "Hola desde funcion";
    },
    "s5":["Hola desde array",8787, true],
    "s6":{
        "ss1": "Hola desde otro objeto",
        "ss2":4747
    }
};

//Mostrar datos

document.write("dato : "+sancocho.s1 + "<br>");
document.write("dato : "+sancocho.s2 + "<br>");
document.write("dato : "+sancocho.s3 + "<br>");
document.write("dato : "+sancocho.s4() + "<br>");
document.write("dato : "+sancocho.s5[1] + "<br>");
document.write("dato : "+sancocho.s6.ss1 + "<br>"); */

let peliculas = [
    {
        "titulo": "spiderman",
        "descripcion": "un joven que lo pico una araña",
        "lanzamiento": 2001,
        "genero": "accion, ficcion,super heroes",
        "imagen": "https://i.blogs.es/c7ed10/screenshot_90/1366_2000.jpeg"
    },
    {
        "titulo": "Rapido y furioso",
        "descripcion": "competencias ilegales de piques",
        "lanzamiento": 2002,
        "genero": "accion, ficcion,carreras",
        "imagen": "https://www.elpais.com.co/resizer/v2/5X5G23FRZZDFHNJTE3SM5I23BI.jpg?auth=5942f63ad6fcc80242bc1a9101a2df6d85d8e47557cca6b8a88612ea33281589&smart=true&quality=75&width=1280&height=720"
    },
    {
        "titulo": "El perfume",
        "descripcion": "Un hombre con un sentido del olfato muy desarrollado",
        "lanzamiento": 2001,
        "genero": "accion, ficcion,suspenso",
        "imagen": "https://m.media-amazon.com/images/S/pv-target-images/9d481990a227a43ad6437de7d56b50a274bf6a33f663dd536fa693740f175801.jpg"
    },

];

peliculas.forEach(function (peli, pos) {
    document.write(
        `
        <div class="card" style="width: 18rem;">
            <img src="${peli.imagen}" class="card-img-top" alt="...">
            <div class="card-body">
                <h5 class="card-title">${peli.titulo}</h5>
                <p class="card-text">${peli.descripcion}</p>
                <a href="#" class="btn btn-primary">Go somewhere</a>
            </div>
        </div>
        
        `

    );
});