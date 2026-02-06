const clg = {
    name : 'vnc',
    class : [9, 10, 11, 12],
    evats : ['science fair','bijoy dibos', '14 feb'],
        unique:{
      color : 'blue',
         result :{
            gap :5,
            marit: 'top'
         }
        }  
}   
console.log(clg.unique.result)
clg.unique.result.marit = 'most top'
console.log(clg.unique.result.marit)
console.log(clg.evats)
clg.evats[2]= '16 dec'
console.log(clg.evats)
delete clg.class;
console.log(clg.class)
