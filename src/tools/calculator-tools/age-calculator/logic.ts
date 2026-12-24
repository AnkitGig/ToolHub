export function age(a:string,b:string){const s=new Date(a),e=new Date(b);if(!a||!b||s>e)return"Enter a birth date on or before the second date.";
 const at=(m:number)=>{const y=s.getUTCFullYear(),mo=s.getUTCMonth()+m,last=new Date(Date.UTC(y,mo+1,0)).getUTCDate();return new Date(Date.UTC(y,mo,Math.min(s.getUTCDate(),last)))};
 let m=(e.getUTCFullYear()-s.getUTCFullYear())*12+e.getUTCMonth()-s.getUTCMonth();if(at(m)>e)m--;
 return`${Math.floor(m/12)} years, ${m%12} months, ${Math.round((+e-+at(m))/864e5)} days`}
