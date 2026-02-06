const person = {
    name : 'amamul',
    age : 20,
    salary : 25000,
    propesstion : 'developer',
    marrid : false,
    'fav places': ['kuakata', 'feni', 'kolkata', 'khulna']

}
person.salary = 1555;

console.log(person);
person['age'] = '21';
console.log(person)
person['fav places'] = ['bola', 'khulna', 'cox. baz'];
console.log(person)
const keyName = 'propesstion';
console.log(person['propesstion'])
const popName = 'propesstion';
person[popName] = 'devops';
console.log(person)