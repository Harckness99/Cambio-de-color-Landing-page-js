/* =========================================================
   FUNCIÓN: Togglemenu
   Esta función abre y cierra el menú principal.

   Trabaja con estos elementos del HTML:
   - <div class="menuToggle" onclick="Togglemenu();"></div>
   - <div class="navigation"></div>
   ========================================================= */

function Togglemenu() {

    /* Busca el elemento con clase ".menuToggle"
       que es el botón del menú */
    const menuToggle = document.querySelector('.menuToggle');

    /* Agrega o quita la clase "active" al botón.
       Esto hace que cambie visualmente de:
       - icono menú
       a
       - icono cerrar */
    menuToggle.classList.toggle('active');

    /* Busca el contenedor principal del menú */
    const navigation = document.querySelector('.navigation');

    /* Agrega o quita la clase "active" al menú.
       Esto hace que el menú:
       - pase de oculto a visible
       - o de visible a oculto */
    navigation.classList.toggle('active');
}


/* =========================================================
   FUNCIÓN: ImgSlider
   Esta función cambia la imagen principal del menú.

   Recibe 1 parámetro:
   - parametros: la ruta de la imagen nueva

   Ejemplo de uso en el HTML:
   onmouseover="ImgSlider('/Img/img2.jpg')"
   ========================================================= */

function ImgSlider(parametros) {

    /* Busca el elemento con id="slider"
       En el HTML corresponde a:
       <img src="/Img/img1.jpg" id="slider"> */
    document.getElementById("slider").src = parametros;

    /* .src cambia la ruta de la imagen,
       permitiendo mostrar una imagen distinta
       según la opción del menú donde se pase el mouse */
}