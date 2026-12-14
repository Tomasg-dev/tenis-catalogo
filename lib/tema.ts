export type Tema = "light" | "dark";

export const TEMA_STORAGE_KEY = "tema";
export const TEMA_EVENTO = "tema-cambio";

// Se ejecuta en el <head> antes de pintar la página, para que quien eligió
// el tema oscuro no vea un destello del claro al cargar. El claro es el
// predeterminado: solo se aplica oscuro si el visitante lo eligió.
export const TEMA_INIT_SCRIPT = `try{if(localStorage.getItem("${TEMA_STORAGE_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
