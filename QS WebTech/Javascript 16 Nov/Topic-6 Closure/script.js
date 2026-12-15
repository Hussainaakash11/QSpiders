/**
 * ! Closure:-
 * i) Closure is a memory .
 * ii) It is created in nested function when inner function tries to access variable from its outer function even after outer function has finished execution.
 * 
 * ! Disadvantage of closure
 *  1. High Memory Consumption.
 *  2. Memory Leak 
 */

const outer = () => {
    const a = 10;
    const b = 20;

    const inner = () => {
        console.log("Inner function");
        const c = 30;
        const d = 40;

        const child = () => {
            console.log(a);
            console.log(b);
            console.log(c);
            console.log(d);
        }
        
        return child;
    }

    return inner;
}

const x =  outer()()();

console.log("x:",x);