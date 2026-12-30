export function analyze(csv) {
 const [header,...rows]=csv.trim().split(/\r?\n/)
 if(header.toLowerCase().replaceAll(' ','')!=='id,actual,predicted'||!rows.length) throw Error('Use the required header and at least one record.')
 const ids=new Set(), duplicates=[], counts=new Map(), matrix=new Map()
 let correct=0
 for(const [index,line] of rows.entries()){
   const values=line.split(',').map(s=>s.trim())
   if(values.length!==3||values.some(x=>!x)) throw Error('Invalid row '+(index+2))
   const [id,actual,predicted]=values
   if(ids.has(id)){duplicates.push(id);continue}
   ids.add(id)
   const cell=JSON.stringify([actual,predicted])
   matrix.set(cell,(matrix.get(cell)||0)+1)
   const count=counts.get(actual)||{total:0,correct:0}
   count.total++
   if(actual===predicted){count.correct++;correct++}
   counts.set(actual,count)
 }
 const recall=Array.from(counts,([label,c])=>({label,...c,recall:+(100*c.correct/c.total).toFixed(2)}))
 return {metrics:{'Unique images':ids.size,'Accuracy':(100*correct/ids.size).toFixed(1)+'%','Duplicates':duplicates.length,'Errors':ids.size-correct},
 details:{recall,duplicates,confusion:Array.from(matrix,([key,n])=>[...JSON.parse(key),n])}}
}