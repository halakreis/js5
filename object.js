//Task1
let obj = {
    name: "Adam",
    age: 25,
    gender:"male",
}
console.log(obj.name + " " + obj.age + " " + obj.gender)
//Task2
let obj2 = {
    name: "Adam",
    age: 25,
}
obj2.gender = "male";
console.log(obj2)
//Task3
let obj3 = {
    name: "Adam",
    age: 25,
}
obj3["gender"] = "male"
console.log(obj3)
//Task4
let obj4 = {
    name: "Adam",
    age: 25,
    gender:"male",
}
console.log(obj4.name)
//Task5
let obj5 = {
    "name": "Adam",
    age: 25,
    gender:"male",
}
console.log(obj5["name"])
//Task6
let obj6 = {
    name: "Adam",
    age: 25,
    gender:"male",
}
let list = [];
for (let i = 0; i < Object.keys(obj6).length; i++){
    list += [Object.keys(obj6)[i] + " " ,Object.values(obj6)[i]] + " ,"
}
console.log(list)
//Task7
let obj7 = {
    name: "Adam",
    age: 25,
    gender:"male",
}
console.log(Object.keys(obj7))
//Task8
console.log(Object.values(obj7))
//Task9
console.log(Object.entries(obj7))
//Task10
let obj8 = {
    name: "Adam",
    age: 25,
}   
let obj9 ={
 gender:"male",
}
console.log(Object.assign({},obj8,obj9))
//Task11
Object.freeze(obj7)
obj7.age = 11
console.log(obj7)
//Task12
Object.seal(obj3)
obj3.life = "dead";
obj3.age=10;
console.log(obj3)
