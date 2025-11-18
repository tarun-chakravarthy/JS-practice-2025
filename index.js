function add (a,b){
    return a + b;
};


// Remove duplicates from an array.

const numbersArray= [1,2,2,4];

function checkDuplicates (anyArray) {
    let removeDuplicates = Array.from( new Set (anyArray));// to remove duplications of an array
    console.log("New Set: ", removeDuplicates);
    return removeDuplicates;
}

checkDuplicates(numbersArray);

// Group deals by destination

const deals = [
  { id: 1, destination: "Bali", price: 1200 },
  { id: 2, destination: "Fiji", price: 1500 },
  { id: 3, destination: "Bali", price: 1100 }
];


function groupDealsByDestination(deals) {
    const results = {};

    for(const deal of deals) {
        const price = deal.price;
        console.log("dest", price);

        if(!results[price]) {
            results[price] = [];
        }

        results[price].push(deal.destination);
    }

    console.log("Results;", JSON.stringify(results));

    return results;
}

groupDealsByDestination(deals);

// Concept for closures
function outer(){
    let counter = 0;

    return function inner() {
        counter++;
        console.log("Increment", counter);
        return counter;
    }
}

const increment = outer();


increment();
increment();
increment();
increment();

// BFS concept using FIFO, that's Breadth First Search
function bfs(graph, start) {
    const visited = new Set(); // New object for unique values
    const queue = [start]; //uses the Start as the index
    const order = []; // Final order of the node
    visited.add(start); //Added the first value
    
    while(queue.length > 0 ) {
        const node = queue.shift();
        order.push(node);

        for (const neighbour of graph[node]) {
            if(!visited.has(neighbour)) {
                visited.add(neighbour);
                queue.push(neighbour);
            }
        }
    }
    
    return order;
}

const graph = {
  A: ["B", "C"],
  B: ["D"],
  C: ["E"],
  D: [],
  E: []
};

console.log(bfs(graph, "A"));