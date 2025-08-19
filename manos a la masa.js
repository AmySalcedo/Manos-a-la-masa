function pizzaOven(crustType, sauceType, cheeses, toppings) {
    return {
        crustType: crustType,
        sauceType: sauceType,
        cheeses: cheeses,
        toppings: toppings,
    };
}

var pizza1 = pizzaOven("estilo Chicago", "tradicional", ["mozzarella"], ["pepperoni", "salchicha"]);
console.log(pizza1);

var pizza2 = ("lanzada a mano", "marinara", ["mozzarella", "feta"], ["champiñones", "aceitunas", "cebollas"]);
console.log(pizza2);

var pizza3 = pizzaOven("delgada y crujiente", "tomate al ajo", ["mozzarella"], ["pepperoni"]);
console.log(pizza4);

var pizza4 = pizzaOven("rellena de queso", "barbacoa", ["cheddar", "mozarrella"],["tocino", "cebolla caramelizada"]);
console.log(pizza4);
