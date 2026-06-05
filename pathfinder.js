const grid = Array(10)
  .fill()
  .map(() => Array(10).fill(' '));

const readline = require('readline');
let nono = [];
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Empty grid:");
grid.forEach(row => {
  console.log(row.map(cell => `[${cell}]`).join(' '));
});

function y_calculator(x,slope,b){
  return(Math.round(slope*x+b));
}
function x_calculator(y,slope,b){
  return(Math.round((y-b)/slope));
}

rl.question("Starting row? ", (rowInput) => {
//find starting row
  let startrow = Number(rowInput);
  startrow=startrow - 1;

  rl.question("Starting col? ", (colInput) => {
//find starting column
    let startcol = Number(colInput);
    startcol=startcol - 1;
    rl.question("Ending row? ", (rowInput) => {
//find ending row
      let endrow = Number(rowInput);
      endrow=endrow - 1;
    
      rl.question("Starting col? ", (colInput) => {
//find ending column

        let endcol = Number(colInput);
        endcol=endcol - 1;
    // NOW we have both values safely
//display the start and ending on the grid
        grid[startcol][startrow] = "*";
        grid[endcol][endrow] = "@";


//change the row and column for both start and finish into x and y values.
        let startx= startrow+1; 
        let starty = 10-(startcol);
        let endx= endrow+1;
        let endy= 10-endcol;
        let straightslope = (endy-starty)/(endx-startx);
        let b = endy-endx*straightslope;
//Distance calculator
console.log("distance");
if ((Math.abs(endy-starty)- Math.abs(endx-startx)) < 0){
  console.log(Math.abs(Math.abs(endy-starty)- Math.abs(endx-startx))+ (Math.sqrt(2)*Math.abs(endy-starty)))
}
else{
  console.log(Math.abs(Math.abs(endy-starty)- Math.abs(endx-startx))+ (Math.sqrt(2)*Math.abs(endx-startx)))
}
  



        if (startx<=endx){
          for (let step = startx+1; step<endx; step++){
            grid[10-y_calculator(step,straightslope,b)][step-1] = "~";
            nono.push(y_calculator(step,straightslope,b));
          }
        }
        if (startx>endx){
          for (let step = endx+1; step<startx; step++){
            grid[10-y_calculator(step,straightslope,b)][step-1] = "~";
            nono.push(y_calculator(step,straightslope,b));
          }
        }
        if (starty<=endy){
          for (let step = starty+1; step<endy; step++){
            if (!(nono.includes(step))){
              grid[10-step][x_calculator(step,straightslope,b)-1] = "~";
            }

          }
        }
        if (starty>endy){
          for (let step = endy+1; step<starty; step++){
            if (Number.isNaN(x_calculator(step, straightslope, b))){
                grid[10-step][startrow] = "~";
              }
              else{
              grid[10-step][x_calculator(step,straightslope,b)-1] = "~";
              }
          }
        }
      
    grid.forEach(row => {
      console.log(row.map(cell => `[${cell}]`).join(' '));
    });

    rl.close();
});
  });
});
});