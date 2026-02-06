const mobile ={
    brand : 'redmi',
    price : 45000,
    color :'black',
    camera : '200mpx'

}
console.log(mobile)
for (const prop in mobile){
    console.log(prop)
    console.log(mobile[prop])
}

const keys  = Object.keys(mobile);
console.log(keys)
for ( key of  keys){
    console.log(key, ':', mobile[key])
}