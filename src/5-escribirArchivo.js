const fs = require('fs')

const textoNuevo= `\n *Canciones Nuevas* \n 4-Skillet - Legendary\n 5-Linkin Park - One Step Closer\n 6-System of a Down - BYOB`

try{
fs.appendFileSync('./canciones.txt' , textoNuevo, 'utf-8')
console.log('Archivo actualizado')
}catch(error){
console.error('Ocurrio un problema al escribir en el archivo: ' ,error)
}