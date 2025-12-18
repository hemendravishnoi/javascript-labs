let name = {
    firstName: "Hemendra",
    lastName: "Vishnoi",
    city: "Sujangarh",
    printName: function(city, state) {
        console.log(this.firstName + " " + this.lastName+ " from " + city + " ," + state);
    }
}

name.printName(name.city, "Rajasthan");

let name2 = {
    firstName: "John",
    lastName: "Dev"
}
name.printName.call(name2, "Jaipur", "Rajasthan");

name.printName.apply(name2, ["Jaipur", "Rajasthan"]);

const test = name.printName.bind(name2, ["Jaipur", "Rajasthan"]);

console.log(test);
test();


let animal = {
    legs: 4,
    color : "Brown",
    printProp : function () {
        console.log(this.legs +" " + this.color);
    }
}

let bird = {
    legs : 2,
    wings : false,
    color : "Red"
}

animal.printProp();

animal.printProp.call(bird);

const test2 = animal.printProp.bind({legs:4, color: "Black"});
test2();