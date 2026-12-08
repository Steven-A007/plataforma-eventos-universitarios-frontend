export function generarCsv(inscritos) {
    const celda = v => { let s = String(v ?? ""); if (/^[\s]*[=+@-]|^[\t\r\n]/.test(s)) s = "'"+s; return '"'+s.replaceAll('"','""')+'"'; };
    return "\uFEFF" + [["Nombre","Correo","Carrera","Asistencia"], ...inscritos.map(i=>[i.nombre,i.correo,i.carrera,i.asistio?"Sí":"No"])].map(f=>f.map(celda).join(";")).join("\r\n");
}
export function descargarCsv(inscritos,id) {
    const url=URL.createObjectURL(new Blob([generarCsv(inscritos)],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a"); a.href=url; a.download=`inscritos-${id}.csv`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
