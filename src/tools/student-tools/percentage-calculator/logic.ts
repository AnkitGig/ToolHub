export const percentage=(a:number,b:number)=>b>0&&a>=0&&a<=b?(a/b*100).toFixed(2)+"%":"Marks must be between 0 and the maximum.";
