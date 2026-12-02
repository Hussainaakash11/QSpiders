// Monday 10:30-12:00

// Closure Function:

const outer = () => {
    const a = 10;
    const b = 20;

    const inner=()=>{
        console.log("Inner Function");
        const c = 30;
        const d = 40;

        const child=()=> {
        console.log("a:",a);
        console.log("b:",b);
        console.log("c:",c);
        console.log("d:",d);
        }
        return child;
    }
    return inner;
}
const x = outer()()()
console.log("x",x)