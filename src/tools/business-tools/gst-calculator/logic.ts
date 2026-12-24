export function gst(n:number,r:number,inc:boolean){const tax=inc?n*r/(100+r):n*r/100,net=inc?n-tax:n;return{net,tax,total:net+tax}}
