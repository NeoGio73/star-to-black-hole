var qh=0,Vc=1,Zh=2;var ja=1,Xh=2,na=3,Zs=0,Xt=1,wn=2,Nn=0,sa=1,qn=2,Hc=3,Gc=4,Yh=5;var gi=100,Jh=101,Kh=102,jh=103,Qh=104,ed=200,td=201,nd=202,sd=203,Wc=204,$c=205,id=206,ad=207,rd=208,od=209,ld=210,cd=211,ud=212,hd=213,dd=214,ho=0,po=1,fo=2,Zi=3,mo=4,go=5,vo=6,yo=7,qc=0,pd=1,fd=2,Zn=0,Qa=1,er=2,tr=3,vi=4,nr=5,sr=6,ir=7;var Zc=300,Xs=301,yi=302,Go=303,Wo=304,ar=306,_o=1e3,ts=1001,xo=1002,$t=1003,md=1004;var rr=1005;var Zt=1006,$o=1007;var Ys=1008;var Tn=1009,Xc=1010,Yc=1011,ia=1012,qo=1013,Xn=1014,Yn=1015,Bt=1016,Zo=1017,Xo=1018,aa=1020,Jc=35902,Kc=35899,jc=1021,Qc=1022,Dn=1023,ss=1026,Js=1027,eu=1028,Yo=1029,Ks=1030,Jo=1031;var Ko=1033,or=33776,lr=33777,cr=33778,ur=33779,jo=35840,Qo=35841,el=35842,tl=35843,nl=36196,sl=37492,il=37496,al=37488,rl=37489,hr=37490,ol=37491,ll=37808,cl=37809,ul=37810,hl=37811,dl=37812,pl=37813,fl=37814,ml=37815,gl=37816,vl=37817,yl=37818,_l=37819,xl=37820,bl=37821,Sl=36492,Ml=36494,wl=36495,Tl=36283,Al=36284,dr=36285,El=36286;var Da=2300,bo=2301,co=2302,Dc=2303,Uc=2400,kc=2401,Fc=2402;var gd=3200;var tu=0,vd=1,Ss="",hn="srgb",Ua="srgb-linear",ka="linear",ot="srgb";var uo=7680;var yd=519,_d=512,xd=513,bd=514,Cl=515,Sd=516,Md=517,Rl=518,wd=519,Td=35044;var nu="300 es",Wn=2e3,Fa=2001;function Ff(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Of(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ad(){let n=Oa("canvas");return n.style.display="block",n}var wh={},Xi=null;function su(...n){let e="THREE."+n.shift();Xi?Xi("log",e,...n):console.log(e,...n)}function Ed(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Ed(n);let e="THREE."+n.shift();if(Xi)Xi("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Ed(n);let e="THREE."+n.shift();if(Xi)Xi("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fi(...n){let e=n.join(" ");e in wh||(wh[e]=!0,Ge(...n))}function Cd(n,e,t){return new Promise(function(s,i){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:s()}}setTimeout(a,t)})}var Rd={[ho]:po,[fo]:vo,[mo]:yo,[Zi]:go,[po]:ho,[vo]:fo,[yo]:mo,[go]:Zi},is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){let s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){let s=this._listeners;if(s===void 0)return;let i=s[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let s=t[e.type];if(s!==void 0){e.target=this;let i=s.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,La=Math.PI/180,Yi=180/Math.PI;function ra(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function iu(n,e){return(n%e+e)%e}function Bf(n,e,t,s,i){return s+(n-e)*(i-s)/(t-e)}function zf(n,e,t){return n!==e?(t-n)/(e-n):0}function Na(n,e,t){return(1-t)*n+t*e}function Vf(n,e,t,s){return Na(n,e,1-Math.exp(-t*s))}function Hf(n,e=1){return e-Math.abs(iu(n,e*2)-e)}function Gf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Wf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $f(n,e){return n+Math.floor(Math.random()*(e-n+1))}function qf(n,e){return n+Math.random()*(e-n)}function Zf(n){return n*(.5-Math.random())}function Xf(n){n!==void 0&&(Th=n);let e=Th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yf(n){return n*La}function Jf(n){return n*Yi}function Kf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function jf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function em(n,e,t,s,i){let a=Math.cos,r=Math.sin,l=a(t/2),o=r(t/2),c=a((e+s)/2),h=r((e+s)/2),d=a((e-s)/2),u=r((e-s)/2),p=a((s-e)/2),g=r((s-e)/2);switch(i){case"XYX":n.set(l*h,o*d,o*u,l*c);break;case"YZY":n.set(o*u,l*h,o*d,l*c);break;case"ZXZ":n.set(o*d,o*u,l*h,l*c);break;case"XZX":n.set(l*h,o*g,o*p,l*c);break;case"YXY":n.set(o*p,l*h,o*g,l*c);break;case"ZYZ":n.set(o*g,o*p,l*h,l*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Jn={DEG2RAD:La,RAD2DEG:Yi,generateUUID:ra,clamp:et,euclideanModulo:iu,mapLinear:Bf,inverseLerp:zf,lerp:Na,damp:Vf,pingpong:Hf,smoothstep:Gf,smootherstep:Wf,randInt:$f,randFloat:qf,randFloatSpread:Zf,seededRandom:Xf,degToRad:Yf,radToDeg:Jf,isPowerOfTwo:Kf,ceilPowerOfTwo:jf,floorPowerOfTwo:Qf,setQuaternionFromProperEuler:em,normalize:un,denormalize:$i},cu=class cu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,s=this.y,i=e.elements;return this.x=i[0]*t+i[3]*s+i[6],this.y=i[1]*t+i[4]*s+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(et(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(et(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let s=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*s-r*i+e.x,this.y=a*i+r*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cu.prototype.isVector2=!0;var ze=cu,as=class{constructor(e=0,t=0,s=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=i}static slerpFlat(e,t,s,i,a,r,l){let o=s[i+0],c=s[i+1],h=s[i+2],d=s[i+3],u=a[r+0],p=a[r+1],g=a[r+2],x=a[r+3];if(d!==x||o!==u||c!==p||h!==g){let m=o*u+c*p+h*g+d*x;m<0&&(u=-u,p=-p,g=-g,x=-x,m=-m);let f=1-l;if(m<.9995){let A=Math.acos(m),C=Math.sin(A);f=Math.sin(f*A)/C,l=Math.sin(l*A)/C,o=o*f+u*l,c=c*f+p*l,h=h*f+g*l,d=d*f+x*l}else{o=o*f+u*l,c=c*f+p*l,h=h*f+g*l,d=d*f+x*l;let A=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=A,c*=A,h*=A,d*=A}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,s,i,a,r){let l=s[i],o=s[i+1],c=s[i+2],h=s[i+3],d=a[r],u=a[r+1],p=a[r+2],g=a[r+3];return e[t]=l*g+h*d+o*p-c*u,e[t+1]=o*g+h*u+c*d-l*p,e[t+2]=c*g+h*p+l*u-o*d,e[t+3]=h*g-l*d-o*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,i){return this._x=e,this._y=t,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let s=e._x,i=e._y,a=e._z,r=e._order,l=Math.cos,o=Math.sin,c=l(s/2),h=l(i/2),d=l(a/2),u=o(s/2),p=o(i/2),g=o(a/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let s=t/2,i=Math.sin(s);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,s=t[0],i=t[4],a=t[8],r=t[1],l=t[5],o=t[9],c=t[2],h=t[6],d=t[10],u=s+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(s>l&&s>d){let p=2*Math.sqrt(1+s-l-d);this._w=(h-o)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(l>d){let p=2*Math.sqrt(1+l-s-d);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+d-s-l);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let s=this.angleTo(e);if(s===0)return this;let i=Math.min(1,t/s);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let s=e._x,i=e._y,a=e._z,r=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=s*h+r*l+i*c-a*o,this._y=i*h+r*o+a*l-s*c,this._z=a*h+r*c+s*o-i*l,this._w=r*h-s*l-i*o-a*c,this._onChangeCallback(),this}slerp(e,t){let s=e._x,i=e._y,a=e._z,r=e._w,l=this.dot(e);l<0&&(s=-s,i=-i,a=-a,r=-r,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+s*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+s*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uu=class uu{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,s=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6]*i,this.y=a[1]*t+a[4]*s+a[7]*i,this.z=a[2]*t+a[5]*s+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*s+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*s+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*s+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*s+a[10]*i+a[14])*r,this}applyQuaternion(e){let t=this.x,s=this.y,i=this.z,a=e.x,r=e.y,l=e.z,o=e.w,c=2*(r*i-l*s),h=2*(l*t-a*i),d=2*(a*s-r*t);return this.x=t+o*c+r*d-l*h,this.y=s+o*h+l*c-a*d,this.z=i+o*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,s=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*s+a[8]*i,this.y=a[1]*t+a[5]*s+a[9]*i,this.z=a[2]*t+a[6]*s+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(et(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let s=e.x,i=e.y,a=e.z,r=t.x,l=t.y,o=t.z;return this.x=i*o-a*l,this.y=a*r-s*o,this.z=s*l-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(et(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y,i=this.z-e.z;return t*t+s*s+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){let i=Math.sin(t)*e;return this.x=i*Math.sin(s),this.y=Math.cos(t)*e,this.z=i*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uu.prototype.isVector3=!0;var V=uu,fc=new V,Ah=new as,hu=class hu{constructor(e,t,s,i,a,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,i,a,r,l,o,c)}set(e,t,s,i,a,r,l,o,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=a,h[5]=o,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,a=this.elements,r=s[0],l=s[3],o=s[6],c=s[1],h=s[4],d=s[7],u=s[2],p=s[5],g=s[8],x=i[0],m=i[3],f=i[6],A=i[1],C=i[4],y=i[7],b=i[2],M=i[5],S=i[8];return a[0]=r*x+l*A+o*b,a[3]=r*m+l*C+o*M,a[6]=r*f+l*y+o*S,a[1]=c*x+h*A+d*b,a[4]=c*m+h*C+d*M,a[7]=c*f+h*y+d*S,a[2]=u*x+p*A+g*b,a[5]=u*m+p*C+g*M,a[8]=u*f+p*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*r*h-t*l*c-s*a*h+s*l*o+i*a*c-i*r*o}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=h*r-l*c,u=l*o-h*a,p=c*a-r*o,g=t*d+s*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(i*c-h*s)*x,e[2]=(l*s-i*r)*x,e[3]=u*x,e[4]=(h*t-i*o)*x,e[5]=(i*a-l*t)*x,e[6]=p*x,e[7]=(s*o-c*t)*x,e[8]=(r*t-s*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,i,a,r,l){let o=Math.cos(a),c=Math.sin(a);return this.set(s*o,s*c,-s*(o*r+c*l)+r+e,-i*c,i*o,-i*(-c*r+o*l)+l+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<9;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var Ze=hu,mc=new Ze,Eh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let n={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ot&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ot&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ss?ka:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return fi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return fi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[Ua]:{primaries:e,whitePoint:s,transfer:ka,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:s,transfer:ot,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var Ke=tm();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Li,So=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Li===void 0&&(Li=Oa("canvas")),Li.width=e.width,Li.height=e.height;let i=Li.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),s=Li}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let i=s.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=ys(a[r]/255)*255;return s.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(ys(t[s]/255)*255):t[s]=ys(t[s]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nm=0,Ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ra(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,l=i.length;r<l;r++)i[r].isDataTexture?a.push(gc(i[r].image)):a.push(gc(i[r]))}else a=gc(i);s.url=a}return t||(e.images[this.uuid]=s),s}};function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?So.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var sm=0,vc=new V,mn=class n extends is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,s=ts,i=ts,a=Zt,r=Ys,l=Dn,o=Tn,c=n.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ra(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let s=e[t];if(s===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&s&&i.isVector2&&s.isVector2||i&&s&&i.isVector3&&s.isVector3||i&&s&&i.isMatrix3&&s.isMatrix3?i.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _o:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _o:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Zc;mn.DEFAULT_ANISOTROPY=1;var du=class du{constructor(e=0,t=0,s=0,i=1){this.x=e,this.y=t,this.z=s,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,i){return this.x=e,this.y=t,this.z=s,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*s+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*s+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*s+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*s+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,i,a,o=e.elements,c=o[0],h=o[4],d=o[8],u=o[1],p=o[5],g=o[9],x=o[2],m=o[6],f=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,y=(p+1)/2,b=(f+1)/2,M=(h+u)/4,S=(d+x)/4,v=(g+m)/4;return C>y&&C>b?C<.01?(s=0,i=.707106781,a=.707106781):(s=Math.sqrt(C),i=M/s,a=S/s):y>b?y<.01?(s=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),s=M/i,a=v/i):b<.01?(s=.707106781,i=.707106781,a=0):(a=Math.sqrt(b),s=S/a,i=v/a),this.set(s,i,a,t),this}let A=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-x)/A,this.z=(u-h)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(et(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};du.prototype.isVector4=!0;var Mt=du,Mo=class extends is{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:s.depth},a=new mn(i),r=s.count;for(let l=0;l<r;l++)this.textures[l]=a.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=s,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ji(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends Mo{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}},Ba=class extends mn{constructor(e=null,t=1,s=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends mn{constructor(e=null,t=1,s=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ho=class Ho{constructor(e,t,s,i,a,r,l,o,c,h,d,u,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,i,a,r,l,o,c,h,d,u,p,g,x,m)}set(e,t,s,i,a,r,l,o,c,h,d,u,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=s,f[12]=i,f[1]=a,f[5]=r,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){let t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,s=e.elements,i=1/Ni.setFromMatrixColumn(e,0).length(),a=1/Ni.setFromMatrixColumn(e,1).length(),r=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=s[0]*i,t[1]=s[1]*i,t[2]=s[2]*i,t[3]=0,t[4]=s[4]*a,t[5]=s[5]*a,t[6]=s[6]*a,t[7]=0,t[8]=s[8]*r,t[9]=s[9]*r,t[10]=s[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,s=e.x,i=e.y,a=e.z,r=Math.cos(s),l=Math.sin(s),o=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=r*h,p=r*d,g=l*h,x=l*d;t[0]=o*h,t[4]=-o*d,t[8]=c,t[1]=p+g*c,t[5]=u-x*c,t[9]=-l*o,t[2]=x-u*c,t[6]=g+p*c,t[10]=r*o}else if(e.order==="YXZ"){let u=o*h,p=o*d,g=c*h,x=c*d;t[0]=u+x*l,t[4]=g*l-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-l,t[2]=p*l-g,t[6]=x+u*l,t[10]=r*o}else if(e.order==="ZXY"){let u=o*h,p=o*d,g=c*h,x=c*d;t[0]=u-x*l,t[4]=-r*d,t[8]=g+p*l,t[1]=p+g*l,t[5]=r*h,t[9]=x-u*l,t[2]=-r*c,t[6]=l,t[10]=r*o}else if(e.order==="ZYX"){let u=r*h,p=r*d,g=l*h,x=l*d;t[0]=o*h,t[4]=g*c-p,t[8]=u*c+x,t[1]=o*d,t[5]=x*c+u,t[9]=p*c-g,t[2]=-c,t[6]=l*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,p=r*c,g=l*o,x=l*c;t[0]=o*h,t[4]=x-u*d,t[8]=g*d+p,t[1]=d,t[5]=r*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=r*o,p=r*c,g=l*o,x=l*c;t[0]=o*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=r*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=l*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,am)}lookAt(e,t,s){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ds.crossVectors(s,xn),Ds.lengthSq()===0&&(Math.abs(s.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ds.crossVectors(s,xn)),Ds.normalize(),Hr.crossVectors(xn,Ds),i[0]=Ds.x,i[4]=Hr.x,i[8]=xn.x,i[1]=Ds.y,i[5]=Hr.y,i[9]=xn.y,i[2]=Ds.z,i[6]=Hr.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,a=this.elements,r=s[0],l=s[4],o=s[8],c=s[12],h=s[1],d=s[5],u=s[9],p=s[13],g=s[2],x=s[6],m=s[10],f=s[14],A=s[3],C=s[7],y=s[11],b=s[15],M=i[0],S=i[4],v=i[8],w=i[12],R=i[1],I=i[5],P=i[9],O=i[13],L=i[2],z=i[6],j=i[10],K=i[14],N=i[3],k=i[7],$=i[11],G=i[15];return a[0]=r*M+l*R+o*L+c*N,a[4]=r*S+l*I+o*z+c*k,a[8]=r*v+l*P+o*j+c*$,a[12]=r*w+l*O+o*K+c*G,a[1]=h*M+d*R+u*L+p*N,a[5]=h*S+d*I+u*z+p*k,a[9]=h*v+d*P+u*j+p*$,a[13]=h*w+d*O+u*K+p*G,a[2]=g*M+x*R+m*L+f*N,a[6]=g*S+x*I+m*z+f*k,a[10]=g*v+x*P+m*j+f*$,a[14]=g*w+x*O+m*K+f*G,a[3]=A*M+C*R+y*L+b*N,a[7]=A*S+C*I+y*z+b*k,a[11]=A*v+C*P+y*j+b*$,a[15]=A*w+C*O+y*K+b*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[4],i=e[8],a=e[12],r=e[1],l=e[5],o=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15],A=o*p-c*u,C=l*p-c*d,y=l*u-o*d,b=r*p-c*h,M=r*u-o*h,S=r*d-l*h;return t*(x*A-m*C+f*y)-s*(g*A-m*b+f*M)+i*(g*C-x*b+f*S)-a*(g*y-x*M+m*S)}determinantAffine(){let e=this.elements,t=e[0],s=e[4],i=e[8],a=e[1],r=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(r*h-l*c)-s*(a*h-l*o)+i*(a*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=s),this}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],A=t*l-s*r,C=t*o-i*r,y=t*c-a*r,b=s*o-i*l,M=s*c-a*l,S=i*c-a*o,v=h*x-d*g,w=h*m-u*g,R=h*f-p*g,I=d*m-u*x,P=d*f-p*x,O=u*f-p*m,L=A*O-C*P+y*I+b*R-M*w+S*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return e[0]=(l*O-o*P+c*I)*z,e[1]=(i*P-s*O-a*I)*z,e[2]=(x*S-m*M+f*b)*z,e[3]=(u*M-d*S-p*b)*z,e[4]=(o*R-r*O-c*w)*z,e[5]=(t*O-i*R+a*w)*z,e[6]=(m*y-g*S-f*C)*z,e[7]=(h*S-u*y+p*C)*z,e[8]=(r*P-l*R+c*v)*z,e[9]=(s*R-t*P-a*v)*z,e[10]=(g*M-x*y+f*A)*z,e[11]=(d*y-h*M-p*A)*z,e[12]=(l*w-r*I-o*v)*z,e[13]=(t*I-s*w+i*v)*z,e[14]=(x*C-g*b-m*A)*z,e[15]=(h*b-d*C+u*A)*z,this}scale(e){let t=this.elements,s=e.x,i=e.y,a=e.z;return t[0]*=s,t[4]*=i,t[8]*=a,t[1]*=s,t[5]*=i,t[9]*=a,t[2]*=s,t[6]*=i,t[10]*=a,t[3]*=s,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,i))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let s=Math.cos(t),i=Math.sin(t),a=1-s,r=e.x,l=e.y,o=e.z,c=a*r,h=a*l;return this.set(c*r+s,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+s,h*o-i*r,0,c*o-i*l,h*o+i*r,a*o*o+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,i,a,r){return this.set(1,s,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,s){let i=this.elements,a=t._x,r=t._y,l=t._z,o=t._w,c=a+a,h=r+r,d=l+l,u=a*c,p=a*h,g=a*d,x=r*h,m=r*d,f=l*d,A=o*c,C=o*h,y=o*d,b=s.x,M=s.y,S=s.z;return i[0]=(1-(x+f))*b,i[1]=(p+y)*b,i[2]=(g-C)*b,i[3]=0,i[4]=(p-y)*M,i[5]=(1-(u+f))*M,i[6]=(m+A)*M,i[7]=0,i[8]=(g+C)*S,i[9]=(m-A)*S,i[10]=(1-(u+x))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,s){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let a=this.determinantAffine();if(a===0)return s.set(1,1,1),t.identity(),this;let r=Ni.set(i[0],i[1],i[2]).length(),l=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();a<0&&(r=-r),zn.copy(this);let c=1/r,h=1/l,d=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,t.setFromRotationMatrix(zn),s.x=r,s.y=l,s.z=o,this}makePerspective(e,t,s,i,a,r,l=Wn,o=!1){let c=this.elements,h=2*a/(t-e),d=2*a/(s-i),u=(t+e)/(t-e),p=(s+i)/(s-i),g,x;if(o)g=a/(r-a),x=r*a/(r-a);else if(l===Wn)g=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(l===Fa)g=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,s,i,a,r,l=Wn,o=!1){let c=this.elements,h=2/(t-e),d=2/(s-i),u=-(t+e)/(t-e),p=-(s+i)/(s-i),g,x;if(o)g=1/(r-a),x=r/(r-a);else if(l===Wn)g=-2/(r-a),x=-(r+a)/(r-a);else if(l===Fa)g=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<16;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};Ho.prototype.isMatrix4=!0;var wt=Ho,Ni=new V,zn=new wt,im=new V(0,0,0),am=new V(1,1,1),Ds=new V,Hr=new V,xn=new V,Rh=new wt,Ih=new as,zs=class n{constructor(e=0,t=0,s=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,i=this._order){return this._x=e,this._y=t,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){let i=e.elements,a=i[0],r=i[4],l=i[8],o=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zs.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rm=0,Ph=new V,Di=new as,ps=new wt,Gr=new V,Ca=new V,om=new V,lm=new as,Lh=new V(1,0,0),Nh=new V(0,1,0),Dh=new V(0,0,1),Uh={type:"added"},cm={type:"removed"},Ui={type:"childadded",child:null},yc={type:"childremoved",child:null},Sn=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new zs,s=new as,i=new V(1,1,1);function a(){s.setFromEuler(t,!1)}function r(){t.setFromQuaternion(s,void 0,!1)}t._onChange(a),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ze}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Gr.copy(e):Gr.set(e,t,s);let i=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Ca,Gr,this.up):ps.lookAt(Gr,Ca,this.up),this.quaternion.setFromRotationMatrix(ps),i&&(ps.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(ps),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,i=this.children.length;s<i;s++){let r=this.children[s].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,s=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*s-a[8]*i,a[13]+=s-a[1]*t-a[5]*s-a[9]*i,a[14]+=i-a[2]*t-a[6]*s-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){let a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0,s)}}toJSON(e){let t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];a(e.shapes,d)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));i.material=l}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(a(e.animations,o))}}if(t){let l=r(e.geometries),o=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);l.length>0&&(s.geometries=l),o.length>0&&(s.materials=o),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),d.length>0&&(s.shapes=d),u.length>0&&(s.skeletons=u),p.length>0&&(s.animations=p),g.length>0&&(s.nodes=g)}return s.object=i,s;function r(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){let i=e.children[s];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Sn.DEFAULT_UP=new V(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ns=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},Ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let i=null,a=null,r=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,s),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,s),i===null&&a!==null&&(i=a),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(um)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let s=new ns;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function _c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,s,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=s,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,s,i=Ke.workingColorSpace){if(e=iu(e,1),t=et(t,0,1),s=et(s,0,1),t===0)this.r=this.g=this.b=s;else{let a=s<=.5?s*(1+t):s+t-s*t,r=2*s-a;this.r=_c(r,a,e+1/3),this.g=_c(r,a,e),this.b=_c(r,a,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=hn){function s(a){a!==void 0&&parseFloat(a)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=i[1],l=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let s=Id[e.toLowerCase()];return s!==void 0?this.setHex(s,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Ke.workingToColorSpace(tn.copy(this),e),Math.round(et(tn.r*255,0,255))*65536+Math.round(et(tn.g*255,0,255))*256+Math.round(et(tn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(tn.copy(this),t);let s=tn.r,i=tn.g,a=tn.b,r=Math.max(s,i,a),l=Math.min(s,i,a),o,c,h=(l+r)/2;if(l===r)o=0,c=0;else{let d=r-l;switch(c=h<=.5?d/(r+l):d/(2-r-l),r){case s:o=(i-a)/d+(i<a?6:0);break;case i:o=(a-s)/d+2;break;case a:o=(s-i)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=hn){Ke.workingToColorSpace(tn.copy(this),e);let t=tn.r,s=tn.g,i=tn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(i*255)})`}offsetHSL(e,t,s){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(Wr);let s=Na(Us.h,Wr.h,t),i=Na(Us.s,Wr.s,t),a=Na(Us.l,Wr.l,t);return this.setHSL(s,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,s=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*s+a[6]*i,this.g=a[1]*t+a[4]*s+a[7]*i,this.b=a[2]*t+a[5]*s+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ke;ke.NAMES=Id;var ji=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zs,this.environmentIntensity=1,this.environmentRotation=new zs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new V,fs=new V,xc=new V,ms=new V,ki=new V,Fi=new V,kh=new V,bc=new V,Sc=new V,Mc=new V,wc=new Mt,Tc=new Mt,Ac=new Mt,Bs=class n{constructor(e=new V,t=new V,s=new V){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,i){i.subVectors(s,t),Vn.subVectors(e,t),i.cross(Vn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,s,i,a){Vn.subVectors(i,t),fs.subVectors(s,t),xc.subVectors(e,t);let r=Vn.dot(Vn),l=Vn.dot(fs),o=Vn.dot(xc),c=fs.dot(fs),h=fs.dot(xc),d=r*c-l*l;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(c*o-l*h)*u,g=(r*h-l*o)*u;return a.set(1-p-g,g,p)}static containsPoint(e,t,s,i){return this.getBarycoord(e,t,s,i,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,s,i,a,r,l,o){return this.getBarycoord(e,t,s,i,ms)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,ms.x),o.addScaledVector(r,ms.y),o.addScaledVector(l,ms.z),o)}static getInterpolatedAttribute(e,t,s,i,a,r){return wc.setScalar(0),Tc.setScalar(0),Ac.setScalar(0),wc.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,s),Ac.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(wc,a.x),r.addScaledVector(Tc,a.y),r.addScaledVector(Ac,a.z),r}static isFrontFacing(e,t,s,i){return Vn.subVectors(s,t),fs.subVectors(e,t),Vn.cross(fs).dot(i)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,i){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,s,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Vn.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,i,a){return n.getInterpolation(e,this.a,this.b,this.c,t,s,i,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let s=this.a,i=this.b,a=this.c,r,l;ki.subVectors(i,s),Fi.subVectors(a,s),bc.subVectors(e,s);let o=ki.dot(bc),c=Fi.dot(bc);if(o<=0&&c<=0)return t.copy(s);Sc.subVectors(e,i);let h=ki.dot(Sc),d=Fi.dot(Sc);if(h>=0&&d<=h)return t.copy(i);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(s).addScaledVector(ki,r);Mc.subVectors(e,a);let p=ki.dot(Mc),g=Fi.dot(Mc);if(g>=0&&p<=g)return t.copy(a);let x=p*c-o*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(s).addScaledVector(Fi,l);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return kh.subVectors(a,i),l=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(kh,l);let f=1/(m+x+u);return r=x*f,l=u*f,t.copy(s).addScaledVector(ki,r).addScaledVector(Fi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let a=s.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,l=a.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,Hn):Hn.fromBufferAttribute(a,r),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),$r.copy(s.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),qr.subVectors(this.max,Ra),Oi.subVectors(e.a,Ra),Bi.subVectors(e.b,Ra),zi.subVectors(e.c,Ra),ks.subVectors(Bi,Oi),Fs.subVectors(zi,Bi),ui.subVectors(Oi,zi);let t=[0,-ks.z,ks.y,0,-Fs.z,Fs.y,0,-ui.z,ui.y,ks.z,0,-ks.x,Fs.z,0,-Fs.x,ui.z,0,-ui.x,-ks.y,ks.x,0,-Fs.y,Fs.x,0,-ui.y,ui.x,0];return!Ec(t,Oi,Bi,zi,qr)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Oi,Bi,zi,qr))?!1:(Zr.crossVectors(ks,Fs),t=[Zr.x,Zr.y,Zr.z],Ec(t,Oi,Bi,zi,qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gs=[new V,new V,new V,new V,new V,new V,new V,new V],Hn=new V,$r=new Vs,Oi=new V,Bi=new V,zi=new V,ks=new V,Fs=new V,ui=new V,Ra=new V,qr=new V,Zr=new V,hi=new V;function Ec(n,e,t,s,i){for(let a=0,r=n.length-3;a<=r;a+=3){hi.fromArray(n,a);let l=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),o=e.dot(hi),c=t.dot(hi),h=s.dot(hi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ut=new V,Xr=new ze,hm=0,It=class extends is{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Td,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[s+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=$i(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=un(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),s=un(s,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this}setXYZW(e,t,s,i,a){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),s=un(s,this.array),i=un(i,this.array),a=un(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Va=class extends It{constructor(e,t,s){super(new Uint16Array(e),t,s)}};var Ha=class extends It{constructor(e,t,s){super(new Uint32Array(e),t,s)}};var xt=class extends It{constructor(e,t,s){super(new Float32Array(e),t,s)}},dm=new Vs,Ia=new V,Cc=new V,mi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let s=this.center;t!==void 0?s.copy(t):dm.setFromPoints(e).getCenter(s);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,s.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let s=Math.sqrt(t),i=(s-this.radius)*.5;this.center.addScaledVector(Ia,i/s),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Cc)),this.expandByPoint(Ia.copy(e.center).sub(Cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pm=0,Ln=new wt,Rc=new Sn,Vi=new V,bn=new Vs,Pa=new Vs,Wt=new V,Ot=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ff(e)?Ha:Va)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let a=new Ze().getNormalMatrix(e);s.applyNormalMatrix(a),s.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,s){return Ln.makeTranslation(e,t,s),this.applyMatrix4(Ln),this}scale(e,t,s){return Ln.makeScale(e,t,s),this.applyMatrix4(Ln),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let s=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xt(s,3))}else{let s=Math.min(e.length,t.count);for(let i=0;i<s;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,i=t.length;s<i;s++){let a=t[s];bn.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let s=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let l=t[a];Pa.setFromBufferAttribute(l),this.morphTargetsRelative?(Wt.addVectors(bn.min,Pa.min),bn.expandByPoint(Wt),Wt.addVectors(bn.max,Pa.max),bn.expandByPoint(Wt)):(bn.expandByPoint(Pa.min),bn.expandByPoint(Pa.max))}bn.getCenter(s);let i=0;for(let a=0,r=e.count;a<r;a++)Wt.fromBufferAttribute(e,a),i=Math.max(i,s.distanceToSquared(Wt));if(t)for(let a=0,r=t.length;a<r;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Wt.fromBufferAttribute(l,c),o&&(Vi.fromBufferAttribute(e,c),Wt.add(Vi)),i=Math.max(i,s.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=t.position,i=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new It(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let l=[],o=[];for(let v=0;v<s.count;v++)l[v]=new V,o[v]=new V;let c=new V,h=new V,d=new V,u=new ze,p=new ze,g=new ze,x=new V,m=new V;function f(v,w,R){c.fromBufferAttribute(s,v),h.fromBufferAttribute(s,w),d.fromBufferAttribute(s,R),u.fromBufferAttribute(a,v),p.fromBufferAttribute(a,w),g.fromBufferAttribute(a,R),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),l[v].add(x),l[w].add(x),l[R].add(x),o[v].add(m),o[w].add(m),o[R].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let v=0,w=A.length;v<w;++v){let R=A[v],I=R.start,P=R.count;for(let O=I,L=I+P;O<L;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let C=new V,y=new V,b=new V,M=new V;function S(v){b.fromBufferAttribute(i,v),M.copy(b);let w=l[v];C.copy(w),C.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(M,w);let I=y.dot(o[v])<0?-1:1;r.setXYZW(v,C.x,C.y,C.z,I)}for(let v=0,w=A.length;v<w;++v){let R=A[v],I=R.start,P=R.count;for(let O=I,L=I+P;O<L;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let u=0,p=s.count;u<p;u++)s.setXYZ(u,0,0,0);let i=new V,a=new V,r=new V,l=new V,o=new V,c=new V,h=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),l.fromBufferAttribute(s,g),o.fromBufferAttribute(s,x),c.fromBufferAttribute(s,m),l.add(h),o.add(h),c.add(h),s.setXYZ(g,l.x,l.y,l.z),s.setXYZ(x,o.x,o.y,o.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),s.setXYZ(u+0,h.x,h.y,h.z),s.setXYZ(u+1,h.x,h.y,h.z),s.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),p=0,g=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?p=o[x]*l.data.stride+l.offset:p=o[x]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new It(u,h,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,s=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=e(o,s);t.setAttribute(l,c)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,s);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,o=r.length;l<o;l++){let c=r[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let s=this.attributes;for(let o in s){let c=s[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[o]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new V,fm=new V,mm=new Ze,Gn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,i){return this.normal.set(e,t,s),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){let i=Ic.subVectors(s,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){let i=e.delta(Ic),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return s===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let s=t||mm.getNormalMatrix(e),i=this.coplanarPoint(Ic).applyMatrix4(e),a=this.normal.applyMatrix3(s).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gm=0,Hs=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=sa,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=$c,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let s=e[t];if(s===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(s):i&&i.isVector2&&s&&s.isVector2||i&&i.isEuler&&s&&s.isEuler||i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(a){let r=[];for(let l in a){let o=a[l];delete o.metadata,r.push(o)}return r}if(t){let a=i(e.textures),r=i(e.images);a.length>0&&(s.textures=a),r.length>0&&(s.images=r)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Gn().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ze().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,s=null;if(t!==null){let i=t.length;s=new Array(i);for(let a=0;a!==i;++a)s[a]=t[a].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vs=new V,Pc=new V,Yr=new V,Jr=new V,Ga=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,s,i){Pc.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Pc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Yr),l=Jr.dot(this.direction),o=-Jr.dot(Yr),c=Jr.lengthSq(),h=Math.abs(1-r*r),d,u,p,g;if(h>0)if(d=r*o-l,u=r*l-o,g=a*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+r*u+2*l)+u*(r*d+u+2*o)+c}else u=a,d=Math.max(0,-(r*u+l)),p=-d*d+u*(u+2*o)+c;else u=-a,d=Math.max(0,-(r*u+l)),p=-d*d+u*(u+2*o)+c;else u<=-g?(d=Math.max(0,-(-r*a+l)),u=d>0?-a:Math.min(Math.max(-a,-o),a),p=-d*d+u*(u+2*o)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-o),a),p=u*(u+2*o)+c):(d=Math.max(0,-(r*a+l)),u=d>0?a:Math.min(Math.max(-a,-o),a),p=-d*d+u*(u+2*o)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+l)),p=-d*d+u*(u+2*o)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Pc).addScaledVector(Yr,u),p}intersectSphere(e,t){if(e.radius<0)return null;vs.subVectors(e.center,this.origin);let s=vs.dot(this.direction),i=vs.dot(vs)-s*s,a=e.radius*e.radius;if(i>a)return null;let r=Math.sqrt(a-i),l=s-r,o=s+r;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){let s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,i,a,r,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(s=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(s=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),s>r||a>i||((a>s||isNaN(s))&&(s=a),(r<i||isNaN(i))&&(i=r),d>=0?(l=(e.min.z-u.z)*d,o=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,o=(e.min.z-u.z)*d),s>o||l>i)||((l>s||s!==s)&&(s=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(s>=0?s:i,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,s,i,a){let r=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=e.x-r.x,u=e.y-r.y,p=e.z-r.z,g=t.x-r.x,x=t.y-r.y,m=t.z-r.z,f=s.x-r.x,A=s.y-r.y,C=s.z-r.z,y=Math.abs(o),b=Math.abs(c),M=Math.abs(h),S,v,w,R,I,P,O,L,z,j,K,N;if(y>=b&&y>=M?(w=o,P=d,z=g,N=f,o>=0?(S=c,v=h,R=u,I=p,O=x,L=m,j=A,K=C):(S=h,v=c,R=p,I=u,O=m,L=x,j=C,K=A)):b>=M?(w=c,P=u,z=x,N=A,c>=0?(S=h,v=o,R=p,I=d,O=m,L=g,j=C,K=f):(S=o,v=h,R=d,I=p,O=g,L=m,j=f,K=C)):(w=h,P=p,z=m,N=C,h>=0?(S=o,v=c,R=d,I=u,O=g,L=x,j=f,K=A):(S=c,v=o,R=u,I=d,O=x,L=g,j=A,K=f)),w===0)return null;let k=S/w,$=v/w,G=1/w,ie=R-k*P,le=I-$*P,Ee=O-k*z,Ae=L-$*z,We=j-k*N,W=K-$*N,te=We*Ae-W*Ee,me=ie*W-le*We,Oe=Ee*le-Ae*ie;if(i){if(te<0||me<0||Oe<0)return null}else if((te<0||me<0||Oe<0)&&(te>0||me>0||Oe>0))return null;let Me=te+me+Oe;if(Me===0)return null;let Xe=G*(te*P+me*z+Oe*N);return(Me>0?Xe<0:Xe>0)?null:this.at(Xe/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_s=class extends Hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fh=new wt,di=new Ga,Kr=new mi,Oh=new V,jr=new V,Qr=new V,eo=new V,Lc=new V,to=new V,Bh=new V,no=new V,ht=class extends Sn{constructor(e=new Ot,t=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let i=t[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let l=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){let s=this.geometry,i=s.attributes.position,a=s.morphAttributes.position,r=s.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(a&&l){to.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let h=l[o],d=a[o];h!==0&&(Lc.fromBufferAttribute(d,e),r?to.addScaledVector(Lc,h):to.addScaledVector(Lc.sub(t),h))}t.add(to)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Kr.copy(s.boundingSphere),Kr.applyMatrix4(a),di.copy(e.ray).recast(e.near),!(Kr.containsPoint(di.origin)===!1&&(di.intersectSphere(Kr,Oh)===null||di.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(a).invert(),di.copy(e.ray).applyMatrix4(Fh),!(s.boundingBox!==null&&di.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,s){let i,a=this.geometry,r=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(l!==null)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=r[m.materialIndex],A=Math.max(m.start,p.start),C=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,b=C;y<b;y+=3){let M=l.getX(y),S=l.getX(y+1),v=l.getX(y+2);i=so(this,f,e,s,c,h,d,M,S,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let A=l.getX(m),C=l.getX(m+1),y=l.getX(m+2);i=so(this,r,e,s,c,h,d,A,C,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=r[m.materialIndex],A=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,b=C;y<b;y+=3){let M=y,S=y+1,v=y+2;i=so(this,f,e,s,c,h,d,M,S,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let A=m,C=m+1,y=m+2;i=so(this,r,e,s,c,h,d,A,C,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function vm(n,e,t,s,i,a,r,l){let o;if(e.side===Xt?o=s.intersectTriangle(r,a,i,!0,l):o=s.intersectTriangle(i,a,r,e.side===Zs,l),o===null)return null;no.copy(l),no.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(no);return c<t.near||c>t.far?null:{distance:c,point:no.clone(),object:n}}function so(n,e,t,s,i,a,r,l,o,c){n.getVertexPosition(l,jr),n.getVertexPosition(o,Qr),n.getVertexPosition(c,eo);let h=vm(n,e,t,s,jr,Qr,eo,Bh);if(h){let d=new V;Bs.getBarycoord(Bh,jr,Qr,eo,d),i&&(h.uv=Bs.getInterpolatedAttribute(i,l,o,c,d,new ze)),a&&(h.uv1=Bs.getInterpolatedAttribute(a,l,o,c,d,new ze)),r&&(h.normal=Bs.getInterpolatedAttribute(r,l,o,c,d,new V),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new V,materialIndex:0};Bs.getNormal(jr,Qr,eo,u.normal),h.face=u,h.barycoord=d}return h}var To=class extends mn{constructor(e=null,t=1,s=1,i,a,r,l,o,c=$t,h=$t,d,u){super(null,r,l,o,c,h,i,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=new mi,ym=new ze(.5,.5),io=new V,Wa=class{constructor(e=new Gn,t=new Gn,s=new Gn,i=new Gn,a=new Gn,r=new Gn){this.planes=[e,t,s,i,a,r]}set(e,t,s,i,a,r){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(s),l[3].copy(i),l[4].copy(a),l[5].copy(r),this}copy(e){let t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Wn,s=!1){let i=this.planes,a=e.elements,r=a[0],l=a[1],o=a[2],c=a[3],h=a[4],d=a[5],u=a[6],p=a[7],g=a[8],x=a[9],m=a[10],f=a[11],A=a[12],C=a[13],y=a[14],b=a[15];if(i[0].setComponents(c-r,p-h,f-g,b-A).normalize(),i[1].setComponents(c+r,p+h,f+g,b+A).normalize(),i[2].setComponents(c+l,p+d,f+x,b+C).normalize(),i[3].setComponents(c-l,p-d,f-x,b-C).normalize(),s)i[4].setComponents(o,u,m,y).normalize(),i[5].setComponents(c-o,p-u,f-m,b-y).normalize();else if(i[4].setComponents(c-o,p-u,f-m,b-y).normalize(),t===Wn)i[5].setComponents(c+o,p+u,f+m,b+y).normalize();else if(t===Fa)i[5].setComponents(o,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);let t=ym.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,s=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(s)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let s=0;s<6;s++){let i=t[s];if(io.x=i.normal.x>0?e.max.x:e.min.x,io.y=i.normal.y>0?e.max.y:e.min.y,io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ao=class extends Hs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zh=new wt,Oc=new Ga,ao=new mi,ro=new V,Qi=class extends Sn{constructor(e=new Ot,t=new Ao){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ao.copy(s.boundingSphere),ao.applyMatrix4(i),ao.radius+=a,e.ray.intersectsSphere(ao)===!1)return;zh.copy(i).invert(),Oc.copy(e.ray).applyMatrix4(zh);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=s.index,d=s.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,x=p;g<x;g++){let m=c.getX(g);ro.fromBufferAttribute(d,m),Vh(ro,m,o,i,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,x=p;g<x;g++)ro.fromBufferAttribute(d,g),Vh(ro,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let i=t[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let l=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}};function Vh(n,e,t,s,i,a,r){let l=Oc.distanceSqToPoint(n);if(l<t){let o=new V;Oc.closestPointToPoint(n,o),o.applyMatrix4(s);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var $a=class extends mn{constructor(e=[],t=Xs,s,i,a,r,l,o,c,h){super(e,t,s,i,a,r,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gs=class extends mn{constructor(e,t,s=Xn,i,a,r,l=$t,o=$t,c,h=ss,d=1){if(h!==ss&&h!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,a,r,l,o,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends Gs{constructor(e,t=Xn,s=Xs,i,a,r=$t,l=$t,o,c=ss){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,s,i,a,r,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qa=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ea=class n extends Ot{constructor(e=1,t=1,s=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:i,heightSegments:a,depthSegments:r};let l=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);let o=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,s,t,e,r,a,0),g("z","y","x",1,-1,s,t,-e,r,a,1),g("x","z","y",1,1,e,s,t,i,r,2),g("x","z","y",1,-1,e,s,-t,i,r,3),g("x","y","z",1,-1,e,t,s,i,a,4),g("x","y","z",-1,-1,e,t,-s,i,a,5),this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function g(x,m,f,A,C,y,b,M,S,v,w){let R=y/S,I=b/v,P=y/2,O=b/2,L=M/2,z=S+1,j=v+1,K=0,N=0,k=new V;for(let $=0;$<j;$++){let G=$*I-O;for(let ie=0;ie<z;ie++){let le=ie*R-P;k[x]=le*A,k[m]=G*C,k[f]=L,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[f]=M>0?1:-1,h.push(k.x,k.y,k.z),d.push(ie/S),d.push(1-$/v),K+=1}}for(let $=0;$<v;$++)for(let G=0;G<S;G++){let ie=u+G+z*$,le=u+G+z*($+1),Ee=u+(G+1)+z*($+1),Ae=u+(G+1)+z*$;o.push(ie,le,Ae),o.push(le,Ee,Ae),N+=6}l.addGroup(p,N,w),p+=N,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Za=class n extends Ot{constructor(e=1,t=32,s=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:s,thetaLength:i},t=Math.max(3,t);let a=[],r=[],l=[],o=[],c=new V,h=new ze;r.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=s+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,o.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var xs=class n extends Ot{constructor(e=1,t=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:i};let a=e/2,r=t/2,l=Math.floor(s),o=Math.floor(i),c=l+1,h=o+1,d=e/l,u=t/o,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let A=f*u-r;for(let C=0;C<c;C++){let y=C*d-a;g.push(y,-A,0),x.push(0,0,1),m.push(C/l),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let A=0;A<l;A++){let C=A+c*f,y=A+c*(f+1),b=A+1+c*(f+1),M=A+1+c*f;p.push(C,y,M),p.push(y,b,M)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xa=class n extends Ot{constructor(e=.5,t=1,s=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:i,thetaStart:a,thetaLength:r},s=Math.max(3,s),i=Math.max(1,i);let l=[],o=[],c=[],h=[],d=e,u=(t-e)/i,p=new V,g=new ze;for(let x=0;x<=i;x++){for(let m=0;m<=s;m++){let f=a+m/s*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),o.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<i;x++){let m=x*(s+1);for(let f=0;f<s;f++){let A=f+m,C=A,y=A+s+1,b=A+s+2,M=A+1;l.push(C,y,M),l.push(y,b,M)}}this.setIndex(l),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $n=class n extends Ot{constructor(e=1,t=32,s=16,i=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:i,phiLength:a,thetaStart:r,thetaLength:l},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));let o=Math.min(r+l,Math.PI),c=0,h=[],d=new V,u=new V,p=[],g=[],x=[],m=[];for(let f=0;f<=s;f++){let A=[],C=f/s,y=r+C*l,b=e*Math.cos(y),M=Math.sqrt(e*e-b*b),S=0;f===0&&r===0?S=.5/t:f===s&&o===Math.PI&&(S=-.5/t);for(let v=0;v<=t;v++){let w=v/t,R=i+w*a;d.x=-M*Math.cos(R),d.y=b,d.z=M*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(w+S,1-C),A.push(c++)}h.push(A)}for(let f=0;f<s;f++)for(let A=0;A<t;A++){let C=h[f][A+1],y=h[f][A],b=h[f+1][A],M=h[f+1][A+1];(f!==0||r>0)&&p.push(C,y,M),(f!==s-1||o<Math.PI)&&p.push(y,b,M)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function _i(n){let e={};for(let t in n){e[t]={};for(let s in n[t]){let i=n[t][s];if(Hh(i))i.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=i.clone();else if(Array.isArray(i))if(Hh(i[0])){let a=[];for(let r=0,l=i.length;r<l;r++)a[r]=i[r].clone();e[t][s]=a}else e[t][s]=i.slice();else e[t][s]=i}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let s=_i(n[t]);for(let i in s)e[i]=s[i]}return e}function Hh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _m(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function au(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Ms={clone:_i,merge:sn},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends Hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_i(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let s={};for(let i in this.extensions)this.extensions[i]===!0&&(s[i]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let s in e.uniforms){let i=e.uniforms[s];switch(this.uniforms[s]={},i.type){case"t":this.uniforms[s].value=t[i.value]||null;break;case"c":this.uniforms[s].value=new ke().setHex(i.value);break;case"v2":this.uniforms[s].value=new ze().fromArray(i.value);break;case"v3":this.uniforms[s].value=new V().fromArray(i.value);break;case"v4":this.uniforms[s].value=new Mt().fromArray(i.value);break;case"m3":this.uniforms[s].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[s].value=new wt().fromArray(i.value);break;default:this.uniforms[s].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ta=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Co=class extends Hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends Hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hi(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ws=class{constructor(e,t,s,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(s),this.sampleValues=t,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,s=this._cachedIndex,i=t[s],a=t[s-1];n:{e:{let r;t:{s:if(!(e<i)){for(let l=s+2;;){if(i===void 0){if(e<a)break s;return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===l)break;if(a=i,i=t[++s],e<i)break e}r=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(s=2,a=l);for(let o=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===o)break;if(i=a,a=t[--s-1],e>=a)break e}r=s,s=0;break t}break n}for(;s<r;){let l=s+r>>>1;e<t[l]?r=l:s=l+1}if(i=t[s],a=t[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,i)}return this.interpolate_(s,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=s[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Io=class extends Ws{constructor(e,t,s,i){super(e,t,s,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,s){let i=this.parameterPositions,a=e-2,r=e+1,l=i[a],o=i[r];if(l===void 0)switch(this.getSettings_().endingStart){case kc:a=e,l=2*t-s;break;case Fc:a=i.length-2,l=t+i[a]-i[a+1];break;default:a=e,l=s}if(o===void 0)switch(this.getSettings_().endingEnd){case kc:r=e,o=2*s-t;break;case Fc:r=1,o=s+i[1]-i[0];break;default:r=e-1,o=t}let c=(s-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-s),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(s-t)/(i-t),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,A=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,C=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let b=0;b!==l;++b)a[b]=f*r[h+b]+A*r[c+b]+C*r[o+b]+y*r[d+b];return a}},Po=class extends Ws{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(s-t)/(i-t),d=1-h;for(let u=0;u!==l;++u)a[u]=r[c+u]*d+r[o+u]*h;return a}},Lo=class extends Ws{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e){return this.copySampleValue_(e-1)}},No=class extends Ws{interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(s-t)/(i-t),x=1-g;for(let m=0;m!==l;++m)a[m]=r[c+m]*x+r[o+m]*g;return a}let u=l*2,p=e-1;for(let g=0;g!==l;++g){let x=r[c+g],m=r[o+g],f=p*u+g*2,A=d[f],C=d[f+1],y=e*u+g*2,b=h[y],M=h[y+1],S=Mm(s,t,A,b,i);a[g]=Pd(S,x,C,M,m)}return a}};function Pd(n,e,t,s,i){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*s+n*n*n*i}function Sm(n,e,t,s,i){let a=1-n;return 3*a*a*(t-e)+6*a*n*(s-t)+3*n*n*(i-s)}function Mm(n,e,t,s,i){let a=(n-e)/(i-e);for(let r=0;r<8;r++){let l=Pd(a,e,t,s,i)-n;if(Math.abs(l)<1e-10)break;let o=Sm(a,e,t,s,i);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var Mn=class{constructor(e,t,s,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hi(t,this.TimeBufferType),this.values=Hi(s,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,s;if(t.toJSON!==this.toJSON)s=t.toJSON(e);else{s={name:e.name,times:Hi(e.times,Array),values:Hi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(s.interpolation=i),Nc(e.settings)&&(s.settings={inTangents:Hi(e.settings.inTangents,Array),outTangents:Hi(e.settings.outTangents,Array)})}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new No(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break;case Dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return Ge("KeyframeTrack:",s),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]*=e;Nc(this.settings)&&(Gh(this.settings.inTangents,e),Gh(this.settings.outTangents,e))}return this}trim(e,t){let s=this.times,i=s.length,a=0,r=i-1;for(;a!==i&&s[a]<e;)++a;for(;r!==-1&&s[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);let l=this.getValueSize();this.times=s.slice(a,r),this.values=this.values.slice(a*l,r*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,i=this.values,a=s.length;a===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let l=0;l!==a;l++){let o=s[l];if(typeof o=="number"&&isNaN(o)){$e("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(r!==null&&r>o){$e("KeyframeTrack: Out of order keys.",this,l,o,r),e=!1;break}r=o}if(i!==void 0&&Of(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),s=this.getValueSize(),i=this.getInterpolation()===co,a=e.length-1,r=1;for(let l=1;l<a;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)o=!0;else{let d=l*s,u=d-s,p=d+s;for(let g=0;g!==s;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[p+g]){o=!0;break}}}if(o){if(l!==r){e[r]=e[l];let d=l*s,u=r*s;for(let p=0;p!==s;++p)t[u+p]=t[d+p]}++r}}if(a>0){e[r]=e[a];for(let l=a*s,o=r*s,c=0;c!==s;++c)t[o+c]=t[l+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*s)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),s=this.constructor,i=new s(this.name,e,t);return i.createInterpolant=this.createInterpolant,Nc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Gh(n,e){for(let t=0,s=n.length;t!==s;t+=2)n[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=bo;var $s=class extends Mn{constructor(e,t,s){super(e,t,s)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Da;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Mn{constructor(e,t,s,i){super(e,t,s,i)}};Do.prototype.ValueTypeName="color";var Uo=class extends Mn{constructor(e,t,s,i){super(e,t,s,i)}};Uo.prototype.ValueTypeName="number";var ko=class extends Ws{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=(s-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)as.slerpFlat(a,0,r,c-l,r,c,o);return a}},Ya=class extends Mn{constructor(e,t,s,i){super(e,t,s,i)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Mn{constructor(e,t,s){super(e,t,s)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Da;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Mn{constructor(e,t,s,i){super(e,t,s,i)}};Fo.prototype.ValueTypeName="vector";var Oo=class{constructor(e,t,s){let i=this,a=!1,r=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,l),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,l),r===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new Oo,Bo=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let s=this;return new Promise(function(i,a){s.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=new V,lo=new as,es=new V,Ja=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oo,lo,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,es.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){super.updateWorldMatrix(e,t,s),this.matrixWorld.decompose(oo,lo,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new V,Wh=new ze,$h=new ze,nn=class extends Ja{constructor(e=50,t=1,s=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yi*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Wh,$h),t.subVectors($h,Wh)}setViewOffset(e,t,s,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(La*.5*this.fov)/this.zoom,s=2*t,i=this.aspect*s,a=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/o,t-=r.offsetY*s/c,i*=r.width/o,s*=r.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bs=class extends Ja{constructor(e=-1,t=1,s=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=s-e,r=s+e,l=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Gi=-90,Wi=1,zo=class extends Sn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(Gi,Wi,e,t);i.layers=this.layers,this.add(i);let a=new nn(Gi,Wi,e,t);a.layers=this.layers,this.add(a);let r=new nn(Gi,Wi,e,t);r.layers=this.layers,this.add(r);let l=new nn(Gi,Wi,e,t);l.layers=this.layers,this.add(l);let o=new nn(Gi,Wi,e,t);o.layers=this.layers,this.add(o);let c=new nn(Gi,Wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[s,i,a,r,l,o]=t;for(let c of t)this.remove(c);if(e===Wn)s.up.set(0,1,0),s.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Fa)s.up.set(0,-1,0),s.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,l,o,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(s,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(s,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(s,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(s,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),s.texture.generateMipmaps=x,e.setRenderTarget(s,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,s.texture.needsPMREMUpdate=!0}},Vo=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ka=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wm(){this._document.hidden===!1&&this.reset()}var ru="\\[\\]\\.:\\/",Tm=new RegExp("["+ru+"]","g"),ou="[^"+ru+"]",Am="[^"+ru.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",ou),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Pm=new RegExp("^"+Em+Cm+Rm+Im+"$"),Lm=["material","materials","bones","map"],Bc=class{constructor(e,t,s){let i=s||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let s=this._targetGroup.nCachedObjects_,i=this._bindings[s];i!==void 0&&i.getValue(e,t)}setValue(e,t){let s=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=s.length;i!==a;++i)s[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].unbind()}},_t=class n{constructor(e,t,s){this.path=t,this.parsedPath=s||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,s){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,s):new n(e,t,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=s.nodeName&&s.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=s.nodeName.substring(i+1);Lm.indexOf(a)!==-1&&(s.nodeName=s.nodeName.substring(0,i),s.objectName=a)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(t);if(s!==void 0)return s}if(e.children){let s=function(a){for(let r=0;r<a.length;r++){let l=a[r];if(l.name===t||l.uuid===t)return l;let o=s(l.children);if(o)return o}return null},i=s(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)e[t++]=s[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,s=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=t.objectIndex;switch(s){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Bc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);var pu=class pu{constructor(e,t,s,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=s,a[3]=i,this}};pu.prototype.isMatrix2=!0;var zc=pu;function lu(n,e,t,s){let i=Nm(s);switch(t){case jc:return n*e;case eu:return n*e/i.components*i.byteLength;case Yo:return n*e/i.components*i.byteLength;case Ks:return n*e*2/i.components*i.byteLength;case Jo:return n*e*2/i.components*i.byteLength;case Qc:return n*e*3/i.components*i.byteLength;case Dn:return n*e*4/i.components*i.byteLength;case Ko:return n*e*4/i.components*i.byteLength;case or:case lr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cr:case ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qo:case tl:return Math.max(n,16)*Math.max(e,8)/4;case jo:case el:return Math.max(n,8)*Math.max(e,8)/2;case nl:case sl:case al:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case il:case hr:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sl:case Ml:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dr:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nm(n){switch(n){case Tn:case Xc:return{byteLength:1,components:1};case ia:case Yc:case Bt:return{byteLength:2,components:1};case Zo:case Xo:return{byteLength:2,components:4};case Xn:case qo:case Yn:return{byteLength:4,components:1};case Jc:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function ep(){let n=null,e=!1,t=null,s=null;function i(a,r){s=n.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(s=n.requestAnimationFrame(i),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Um(n){let e=new WeakMap;function t(l,o){let c=l.array,h=l.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(o,u),n.bufferData(o,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function s(l,o,c){let h=o.array,d=o.updateRanges;if(n.bindBuffer(c,l),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=e.get(l);o&&(n.deleteBuffer(o.buffer),e.delete(l))}function r(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,l,o),c.version=l.version}}return{get:i,remove:a,update:r}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,og=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Cg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ug=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,b0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,G0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,W0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ev=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ov=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:km,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:Vm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:$m,begin_vertex:qm,beginnormal_vertex:Zm,bsdfs:Xm,iridescence_fragment:Ym,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:eg,color_fragment:tg,color_pars_fragment:ng,color_pars_vertex:sg,color_vertex:ig,common:ag,cube_uv_reflection_fragment:rg,defaultnormal_vertex:og,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:ug,emissivemap_pars_fragment:hg,colorspace_fragment:dg,colorspace_pars_fragment:pg,envmap_fragment:fg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Cg,envmap_vertex:yg,fog_vertex:_g,fog_pars_vertex:xg,fog_fragment:bg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:wg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Eg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Pg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ug,lights_fragment_maps:kg,lights_fragment_end:Fg,lightprobes_pars_fragment:Og,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Hg,map_fragment:Gg,map_pars_fragment:Wg,map_particle_fragment:$g,map_particle_pars_fragment:qg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:Yg,morphcolor_vertex:Jg,morphnormal_vertex:Kg,morphtarget_pars_vertex:jg,morphtarget_vertex:Qg,normal_fragment_begin:e0,normal_fragment_maps:t0,normal_pars_fragment:n0,normal_pars_vertex:s0,normal_vertex:i0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:u0,packing:h0,premultiplied_alpha_fragment:d0,project_vertex:p0,dithering_fragment:f0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:_0,shadowmap_vertex:x0,shadowmask_pars_fragment:b0,skinbase_vertex:S0,skinning_pars_vertex:M0,skinning_vertex:w0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:E0,tonemapping_fragment:C0,tonemapping_pars_fragment:R0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:L0,uv_pars_vertex:N0,uv_vertex:D0,worldpos_vertex:U0,background_vert:k0,background_frag:F0,backgroundCube_vert:O0,backgroundCube_frag:B0,cube_vert:z0,cube_frag:V0,depth_vert:H0,depth_frag:G0,distance_vert:W0,distance_frag:$0,equirect_vert:q0,equirect_frag:Z0,linedashed_vert:X0,linedashed_frag:Y0,meshbasic_vert:J0,meshbasic_frag:K0,meshlambert_vert:j0,meshlambert_frag:Q0,meshmatcap_vert:ev,meshmatcap_frag:tv,meshnormal_vert:nv,meshnormal_frag:sv,meshphong_vert:iv,meshphong_frag:av,meshphysical_vert:rv,meshphysical_frag:ov,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:uv,points_frag:hv,shadow_vert:dv,shadow_frag:pv,sprite_vert:fv,sprite_frag:mv},xe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},os={basic:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:sn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:sn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:sn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:sn([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:sn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:sn([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:sn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:sn([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:sn([xe.common,xe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:sn([xe.lights,xe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};os.physical={uniforms:sn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Il={r:0,b:0,g:0},gv=new wt,tp=new Ze;tp.set(-1,0,0,0,1,0,0,0,1);function vv(n,e,t,s,i,a){let r=new ke(0),l=i===!0?0:1,o,c,h=null,d=0,u=null;function p(A){let C=A.isScene===!0?A.background:null;if(C&&C.isTexture){let y=A.backgroundBlurriness>0;C=e.get(C,y)}return C}function g(A){let C=!1,y=p(A);y===null?m(r,l):y&&y.isColor&&(m(y,1),C=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,C){let y=p(C);y&&(y.isCubeTexture||y.mapping===ar)?(c===void 0&&(c=new ht(new ea(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:_i(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gv.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tp),c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==ot,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new ht(new xs(2,2),new it({name:"BackgroundMaterial",uniforms:_i(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.toneMapped=Ke.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function m(A,C){A.getRGB(Il,au(n)),t.buffers.color.setClear(Il.r,Il.g,Il.b,C,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(A,C=1){r.set(A),l=C,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(r,l)},render:g,addToRenderList:x,dispose:f}}function yv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},i=u(null),a=i,r=!1;function l(I,P,O,L,z){let j=!1,K=d(I,L,O,P);a!==K&&(a=K,c(a.object)),j=p(I,L,O,z),j&&g(I,L,O,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(I,P,O,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function o(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,P,O,L){let z=L.wireframe===!0,j=s[P.id];j===void 0&&(j={},s[P.id]=j);let K=I.isInstancedMesh===!0?I.id:0,N=j[K];N===void 0&&(N={},j[K]=N);let k=N[O.id];k===void 0&&(k={},N[O.id]=k);let $=k[z];return $===void 0&&($=u(o()),k[z]=$),$}function u(I){let P=[],O=[],L=[];for(let z=0;z<t;z++)P[z]=0,O[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,P,O,L){let z=a.attributes,j=P.attributes,K=0,N=O.getAttributes();for(let k in N)if(N[k].location>=0){let G=z[k],ie=j[k];if(ie===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),G===void 0||G.attribute!==ie||ie&&G.data!==ie.data)return!0;K++}return a.attributesNum!==K||a.index!==L}function g(I,P,O,L){let z={},j=P.attributes,K=0,N=O.getAttributes();for(let k in N)if(N[k].location>=0){let G=j[k];G===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(G=I.instanceColor));let ie={};ie.attribute=G,G&&G.data&&(ie.data=G.data),z[k]=ie,K++}a.attributes=z,a.attributesNum=K,a.index=L}function x(){let I=a.newAttributes;for(let P=0,O=I.length;P<O;P++)I[P]=0}function m(I){f(I,0)}function f(I,P){let O=a.newAttributes,L=a.enabledAttributes,z=a.attributeDivisors;O[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),z[I]!==P&&(n.vertexAttribDivisor(I,P),z[I]=P)}function A(){let I=a.newAttributes,P=a.enabledAttributes;for(let O=0,L=P.length;O<L;O++)P[O]!==I[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function C(I,P,O,L,z,j,K){K===!0?n.vertexAttribIPointer(I,P,O,z,j):n.vertexAttribPointer(I,P,O,L,z,j)}function y(I,P,O,L){x();let z=L.attributes,j=O.getAttributes(),K=P.defaultAttributeValues;for(let N in j){let k=j[N];if(k.location>=0){let $=z[N];if($===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let G=$.normalized,ie=$.itemSize,le=e.get($);if(le===void 0)continue;let Ee=le.buffer,Ae=le.type,We=le.bytesPerElement,W=Ae===n.INT||Ae===n.UNSIGNED_INT||$.gpuType===qo;if($.isInterleavedBufferAttribute){let te=$.data,me=te.stride,Oe=$.offset;if(te.isInstancedInterleavedBuffer){for(let Me=0;Me<k.locationSize;Me++)f(k.location+Me,te.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<k.locationSize;Me++)m(k.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let Me=0;Me<k.locationSize;Me++)C(k.location+Me,ie/k.locationSize,Ae,G,me*We,(Oe+ie/k.locationSize*Me)*We,W)}else{if($.isInstancedBufferAttribute){for(let te=0;te<k.locationSize;te++)f(k.location+te,$.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<k.locationSize;te++)m(k.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let te=0;te<k.locationSize;te++)C(k.location+te,ie/k.locationSize,Ae,G,ie*We,ie/k.locationSize*te*We,W)}}else if(K!==void 0){let G=K[N];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(k.location,G);break;case 3:n.vertexAttrib3fv(k.location,G);break;case 4:n.vertexAttrib4fv(k.location,G);break;default:n.vertexAttrib1fv(k.location,G)}}}}A()}function b(){w();for(let I in s){let P=s[I];for(let O in P){let L=P[O];for(let z in L){let j=L[z];for(let K in j)h(j[K].object),delete j[K];delete L[z]}}delete s[I]}}function M(I){if(s[I.id]===void 0)return;let P=s[I.id];for(let O in P){let L=P[O];for(let z in L){let j=L[z];for(let K in j)h(j[K].object),delete j[K];delete L[z]}}delete s[I.id]}function S(I){for(let P in s){let O=s[P];for(let L in O){let z=O[L];if(z[I.id]===void 0)continue;let j=z[I.id];for(let K in j)h(j[K].object),delete j[K];delete z[I.id]}}}function v(I){for(let P in s){let O=s[P],L=I.isInstancedMesh===!0?I.id:0,z=O[L];if(z!==void 0){for(let j in z){let K=z[j];for(let N in K)h(K[N].object),delete K[N];delete z[j]}delete O[L],Object.keys(O).length===0&&delete s[P]}}}function w(){R(),r=!0,a!==i&&(a=i,c(a.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:w,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function _v(n,e,t){let s;function i(o){s=o}function a(o,c){n.drawArrays(s,o,c),t.update(c,s,1)}function r(o,c,h){h!==0&&(n.drawArraysInstanced(s,o,c,h),t.update(c,s,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=l}function xv(n,e,t,s){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){return!(S!==Dn&&s.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let v=S===Bt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Tn&&S!==Yn&&!v&&s.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:y,maxSamples:b,samples:M}}function bv(n){let e=this,t=null,s=0,i=!1,a=!1,r=new Gn,l=new Ze,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||s!==0||i;return i=u,s=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!i||g===null||g.length===0||a&&!m)a?h(null):c();else{let A=a?0:s,C=A*4,y=f.clippingState||null;o.value=y,y=h(g,u,C,p);for(let b=0;b!==C;++b)y[b]=t[b];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=o.value,g!==!0||m===null){let f=p+x*4,A=u.matrixWorldInverse;l.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let C=0,y=p;C!==x;++C,y+=4)r.copy(d[C]).applyMatrix4(A,l),r.normal.toArray(m,y),m[y+3]=r.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var la=4,Sv=6,Mv=20,wv=256,pr=new bs,Nd=new ke,fu=null,mu=0,gu=0,vu=!1,Tv=new V,xi=new V,Ll=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,s=.1,i=100,a={}){let{size:r=256,position:l=Tv}=a;fu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,s,i,o,l),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,mu,gu),this._renderer.xr.enabled=vu,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Bt,format:Dn,colorSpace:Ua,depthBuffer:!1},i=Dd(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dd(e,t,s);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Av(a)),this._blurMaterial=Cv(a,e,t),this._ggxMaterial=Ev(a,e,t)}return i}_compileMaterial(e){let t=new ht(new Ot,e);this._renderer.compile(t,pr)}_sceneToCubeUV(e,t,s,i,a){let o=new nn(90,1,t,s),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Nd),d.toneMapping=Zn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new ea,new _s({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,f=!1,A=e.background;A?A.isColor&&(m.color.copy(A),e.background=null,f=!0):(m.color.copy(Nd),f=!0);for(let C=0;C<6;C++){let y=C%3;y===0?(o.up.set(0,c[C],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x+h[C],a.y,a.z)):y===1?(o.up.set(0,0,c[C]),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y+h[C],a.z)):(o.up.set(0,c[C],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y,a.z+h[C]));let b=this._cubeSize;oa(i,y*b,C>2?b:0,b,b),d.setRenderTarget(i),f&&d.render(x,o),d.render(e,o)}d.toneMapping=p,d.autoClear=u,e.background=A}_textureToCubeUV(e,t){let s=this._renderer,i=e.mapping===Xs||e.mapping===yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let l=a.uniforms;l.envMap.value=e;let o=this._cubeSize;oa(t,0,0,3*o,2*o),s.setRenderTarget(t),s.render(r,pr)}_applyPMREM(e){let t=this._renderer,s=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=s}_applyGGXFilter(e,t,s){let i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,l=this._lodMeshes[s];l.material=r;let o=r.uniforms,c=s/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:g}=this,x=this._sizeLods[s],m=3*x*(s>g-la?s-g+la:0),f=4*(this._cubeSize-x);o.envMap.value=e.texture,o.roughness.value=p,o.mipInt.value=g-t,oa(a,m,f,3*x,2*x),i.setRenderTarget(a),i.render(l,pr),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=g-s,oa(e,m,f,3*x,2*x),i.setRenderTarget(e),i.render(l,pr)}_blur(e,t,s,i){let a=this._pingPongRenderTarget,r=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,s,r),this._blurPass(a,e,s,s,r)}_blurPass(e,t,s,i,a){let r=this._renderer,l=this._blurMaterial,o=this._lodMeshes[i];o.material=l;let c=l.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-s;let h=this._sizeLods[i],d=3*h*(i>this._lodMax-la?i-this._lodMax+la:0),u=4*(this._cubeSize-h);oa(t,d,u,3*h,2*h),r.setRenderTarget(t),r.render(o,pr)}};function Av(n){let e=[],t=[],s=n,i=n-la+1+Sv;for(let a=0;a<i;a++){let r=Math.pow(2,s);e.push(r);let l=1/(r-2),o=-l,c=1+l,h=[o,o,c,o,c,c,o,o,c,c,o,c],d=6,u=6,p=3,g=new Float32Array(p*u*d),x=new Float32Array(p*u*d);for(let f=0;f<d;f++){let A=f%3*2/3-1,C=f>2?0:-1,y=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];g.set(y,p*u*f);for(let b=0;b<u;b++){let M=h[b*2]*2-1,S=h[b*2+1]*2-1;f===0?xi.set(1,S,M):f===1?xi.set(-M,1,-S):f===2?xi.set(-M,S,1):f===3?xi.set(-1,S,-M):f===4?xi.set(-M,-1,S):xi.set(M,S,-1),xi.toArray(x,(f*u+b)*p)}}let m=new Ot;m.setAttribute("position",new It(g,p)),m.setAttribute("outputDirection",new It(x,p)),t.push(new ht(m,null)),s>la&&s--}return{lodMeshes:t,sizeLods:e}}function Dd(n,e,t){let s=new Tt(n,e,t);return s.texture.mapping=ar,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function oa(n,e,t,s,i){n.viewport.set(e,t,s,i),n.scissor.set(e,t,s,i)}function Ev(n,e,t){return new it({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ul(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Cv(n,e,t){return new it({name:"SphericalGaussianBlur",defines:{SAMPLES:Mv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ul(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ud(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function kd(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ul(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Nl=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let s={width:e,height:e,depth:1},i=[s,s,s,s,s,s];this.texture=new $a(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ea(5,5,5),a=new it({name:"CubemapFromEquirect",uniforms:_i(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Xt,blending:Nn});a.uniforms.tEquirect.value=t;let r=new ht(i,a),l=t.minFilter;return t.minFilter===Ys&&(t.minFilter=Zt),new zo(1,10,this).update(e,r),t.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,s=!0,i=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,s,i);e.setRenderTarget(a)}};function Rv(n){let e=new WeakMap,t=new WeakMap,s=null;function i(u,p=!1){return u==null?null:p?r(u):a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===Go||p===Wo)if(e.has(u)){let g=e.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Nl(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){let p=u.mapping,g=p===Go||p===Wo,x=p===Xs||p===yi;if(g||x){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return s===null&&(s=new Ll(n)),m=g?s.fromEquirectangular(u,m):s.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let A=u.image;return g&&A&&A.height>0||x&&A&&o(A)?(s===null&&(s=new Ll(n)),m=g?s.fromEquirectangular(u):s.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,p){return p===Go?u.mapping=Xs:p===Wo&&(u.mapping=yi),u}function o(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:i,dispose:d}}function Iv(n){let e={};function t(s){if(e[s]!==void 0)return e[s];let i=n.getExtension(s);return e[s]=i,i}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){let i=t(s);return i===null&&fi("WebGLRenderer: "+s+" extension not supported."),i}}}function Pv(n,e,t,s){let i={},a=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete i[u.id];let p=a.get(u);p&&(e.remove(p),a.delete(u)),s.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function o(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(p!==null){let A=p.array;x=p.version;for(let C=0,y=A.length;C<y;C+=3){let b=A[C+0],M=A[C+1],S=A[C+2];u.push(b,M,M,S,S,b)}}else{let A=g.array;x=g.version;for(let C=0,y=A.length/3-1;C<y;C+=3){let b=C+0,M=C+1,S=C+2;u.push(b,M,M,S,S,b)}}let m=new(g.count>=65535?Ha:Va)(u,1);m.version=x;let f=a.get(d);f&&e.remove(f),a.set(d,m)}function h(d){let u=a.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:l,update:o,getWireframeAttribute:h}}function Lv(n,e,t){let s;function i(d){s=d}let a,r;function l(d){a=d.type,r=d.bytesPerElement}function o(d,u){n.drawElements(s,u,a,d*r),t.update(u,s,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(s,u,a,d*r,p),t.update(u,s,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,u,0,a,d,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];t.update(x,s,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Nv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,r,l){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=l*(a/3);break;case n.LINES:t.lines+=l*(a/2);break;case n.LINE_STRIP:t.lines+=l*(a-1);break;case n.LINE_LOOP:t.lines+=l*a;break;case n.POINTS:t.points+=l*a;break;default:$e("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:s}}function Dv(n,e,t){let s=new WeakMap,i=new Mt;function a(r,l,o){let c=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=s.get(l);if(u===void 0||u.count!==d){let w=function(){S.dispose(),s.delete(l),l.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],C=0;p===!0&&(C=1),g===!0&&(C=2),x===!0&&(C=3);let y=l.attributes.position.count*C,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*b*4*d),S=new Ba(M,y,b,d);S.type=Yn,S.needsUpdate=!0;let v=C*4;for(let R=0;R<d;R++){let I=m[R],P=f[R],O=A[R],L=y*b*4*R;for(let z=0;z<I.count;z++){let j=z*v;p===!0&&(i.fromBufferAttribute(I,z),M[L+j+0]=i.x,M[L+j+1]=i.y,M[L+j+2]=i.z,M[L+j+3]=0),g===!0&&(i.fromBufferAttribute(P,z),M[L+j+4]=i.x,M[L+j+5]=i.y,M[L+j+6]=i.z,M[L+j+7]=0),x===!0&&(i.fromBufferAttribute(O,z),M[L+j+8]=i.x,M[L+j+9]=i.y,M[L+j+10]=i.z,M[L+j+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:S,size:new ze(y,b)},s.set(l,u),l.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",g),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function Uv(n,e,t,s,i){let a=new WeakMap;function r(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function l(){a=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),s.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:l}}var kv={[Qa]:"LINEAR_TONE_MAPPING",[er]:"REINHARD_TONE_MAPPING",[tr]:"CINEON_TONE_MAPPING",[vi]:"ACES_FILMIC_TONE_MAPPING",[sr]:"AGX_TONE_MAPPING",[ir]:"NEUTRAL_TONE_MAPPING",[nr]:"CUSTOM_TONE_MAPPING"};function Fv(n,e,t,s,i,a){let r=new Tt(e,t,{type:n,depthBuffer:i,stencilBuffer:a,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=new Ot;c.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ht(c,h),u=new bs(-1,1,1,-1,0,1),p=null,g=null,x=!1,m,f=null,A=[],C=!1;this.setSize=function(y,b){r.setSize(y,b),l!==null&&l.setSize(y,b),o!==null&&o.setSize(y,b);for(let M=0;M<A.length;M++){let S=A[M];S.setSize&&S.setSize(y,b)}},this.setEffects=function(y){A=y,C=A.length>0&&A[0].isRenderPass===!0;let b=r.width,M=r.height;A.length>0&&l===null&&(l=new Tt(b,M,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),o=new Tt(b,M,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<A.length;S++){let v=A[S];v.setSize&&v.setSize(b,M)}},this.begin=function(y,b){if(x||y.toneMapping===Zn&&A.length===0)return!1;if(f=b,b!==null){let M=b.width,S=b.height;(r.width!==M||r.height!==S)&&this.setSize(M,S)}return C===!1&&y.setRenderTarget(r),m=y.toneMapping,y.toneMapping=Zn,!0},this.hasRenderPass=function(){return C},this.end=function(y,b){y.toneMapping=m,x=!0;let M=r,S=l;for(let v=0;v<A.length;v++){let w=A[v];w.enabled!==!1&&(w.render(y,S,M,b),w.needsSwap!==!1&&(M=S,S=S===l?o:l))}if(p!==y.outputColorSpace||g!==y.toneMapping){p=y.outputColorSpace,g=y.toneMapping,h.defines={},Ke.getTransfer(p)===ot&&(h.defines.SRGB_TRANSFER="");let v=kv[g];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(f),y.render(d,u),f=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c.dispose(),h.dispose()}}var np=new mn,xu=new Gs(1,1),sp=new Ba,ip=new wo,ap=new $a,Fd=[],Od=[],Bd=new Float32Array(16),zd=new Float32Array(9),Vd=new Float32Array(4);function ua(n,e,t){let s=n[0];if(s<=0||s>0)return n;let i=e*t,a=Fd[i];if(a===void 0&&(a=new Float32Array(i),Fd[i]=a),e!==0){s.toArray(a,0);for(let r=1,l=0;r!==e;++r)l+=t,n[r].toArray(a,l)}return a}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,s=n.length;t<s;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,s=e.length;t<s;t++)n[t]=e[t]}function kl(n,e){let t=Od[e];t===void 0&&(t=new Int32Array(e),Od[e]=t);for(let s=0;s!==e;++s)t[s]=n.allocateTextureUnit();return t}function Ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Hv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,s))return;Vd.set(s),n.uniformMatrix2fv(this.addr,!1,Vd),Vt(t,s)}}function Gv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,s))return;zd.set(s),n.uniformMatrix3fv(this.addr,!1,zd),Vt(t,s)}}function Wv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,s))return;Bd.set(s),n.uniformMatrix4fv(this.addr,!1,Bd),Vt(t,s)}}function $v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function Yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function Qv(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i);let a;this.type===n.SAMPLER_2D_SHADOW?(xu.compareFunction=t.isReversedDepthBuffer()?Rl:Cl,a=xu):a=np,t.setTexture2D(e||a,i)}function ey(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture3D(e||ip,i)}function ty(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTextureCube(e||ap,i)}function ny(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture2DArray(e||sp,i)}function sy(n){switch(n){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return Vv;case 35674:return Hv;case 35675:return Gv;case 35676:return Wv;case 5124:case 35670:return $v;case 35667:case 35671:return qv;case 35668:case 35672:return Zv;case 35669:case 35673:return Xv;case 5125:return Yv;case 36294:return Jv;case 36295:return Kv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}function iy(n,e){n.uniform1fv(this.addr,e)}function ay(n,e){let t=ua(e,this.size,2);n.uniform2fv(this.addr,t)}function ry(n,e){let t=ua(e,this.size,3);n.uniform3fv(this.addr,t)}function oy(n,e){let t=ua(e,this.size,4);n.uniform4fv(this.addr,t)}function ly(n,e){let t=ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cy(n,e){let t=ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uy(n,e){let t=ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hy(n,e){n.uniform1iv(this.addr,e)}function dy(n,e){n.uniform2iv(this.addr,e)}function py(n,e){n.uniform3iv(this.addr,e)}function fy(n,e){n.uniform4iv(this.addr,e)}function my(n,e){n.uniform1uiv(this.addr,e)}function gy(n,e){n.uniform2uiv(this.addr,e)}function vy(n,e){n.uniform3uiv(this.addr,e)}function yy(n,e){n.uniform4uiv(this.addr,e)}function _y(n,e,t){let s=this.cache,i=e.length,a=kl(t,i);zt(s,a)||(n.uniform1iv(this.addr,a),Vt(s,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=xu:r=np;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||r,a[l])}function xy(n,e,t){let s=this.cache,i=e.length,a=kl(t,i);zt(s,a)||(n.uniform1iv(this.addr,a),Vt(s,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||ip,a[r])}function by(n,e,t){let s=this.cache,i=e.length,a=kl(t,i);zt(s,a)||(n.uniform1iv(this.addr,a),Vt(s,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||ap,a[r])}function Sy(n,e,t){let s=this.cache,i=e.length,a=kl(t,i);zt(s,a)||(n.uniform1iv(this.addr,a),Vt(s,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||sp,a[r])}function My(n){switch(n){case 5126:return iy;case 35664:return ay;case 35665:return ry;case 35666:return oy;case 35674:return ly;case 35675:return cy;case 35676:return uy;case 5124:case 35670:return hy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return fy;case 5125:return my;case 36294:return gy;case 36295:return vy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}var bu=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=sy(t.type)}},Su=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=My(t.type)}},Mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){let i=this.seq;for(let a=0,r=i.length;a!==r;++a){let l=i[a];l.setValue(e,t[l.id],s)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Hd(n,e){n.seq.push(e),n.map[e.id]=e}function wy(n,e,t){let s=n.name,i=s.length;for(yu.lastIndex=0;;){let a=yu.exec(s),r=yu.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===i){Hd(t,c===void 0?new bu(l,n,e):new Su(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new Mu(l),Hd(t,d)),t=d}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let l=e.getActiveUniform(t,r),o=e.getUniformLocation(t,l.name);wy(l,o,this)}let i=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,s,i){let a=this.map[t];a!==void 0&&a.setValue(e,s,i)}setOptional(e,t,s){let i=t[s];i!==void 0&&this.setValue(e,s,i)}static upload(e,t,s,i){for(let a=0,r=t.length;a!==r;++a){let l=t[a],o=s[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,i)}}static seqWithValue(e,t){let s=[];for(let i=0,a=e.length;i!==a;++i){let r=e[i];r.id in t&&s.push(r)}return s}};function Gd(n,e,t){let s=n.createShader(e);return n.shaderSource(s,t),n.compileShader(s),s}var Ty=37297,Ay=0;function Ey(n,e){let t=n.split(`
`),s=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){let l=r+1;s.push(`${l===e?">":" "} ${l}: ${t[r]}`)}return s.join(`
`)}var Wd=new Ze;function Cy(n){Ke._getMatrix(Wd,Ke.workingColorSpace,n);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case ka:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $d(n,e,t){let s=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(s&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let l=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Ey(n.getShaderSource(e),l)}else return a}function Ry(n,e){let t=Cy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Iy={[Qa]:"Linear",[er]:"Reinhard",[tr]:"Cineon",[vi]:"ACESFilmic",[sr]:"AgX",[ir]:"Neutral",[nr]:"Custom"};function Py(n,e){let t=Iy[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new V;function Ly(){Ke.getLuminanceCoefficients(Pl);let n=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Dy(n){let e=[];for(let t in n){let s=n[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function Uy(n,e){let t={},s=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<s;i++){let a=n.getActiveAttrib(e,i),r=a.name,l=1;a.type===n.FLOAT_MAT2&&(l=2),a.type===n.FLOAT_MAT3&&(l=3),a.type===n.FLOAT_MAT4&&(l=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:l}}return t}function mr(n){return n!==""}function qd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(ky,Oy)}var Fy=new Map;function Oy(n,e){let t=Je[e];if(t===void 0){let s=Fy.get(e);if(s!==void 0)t=Je[s],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return wu(t)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(n){return n.replace(By,zy)}function zy(n,e,t,s){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Yd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vy={[ja]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function Hy(n){return Vy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gy={[Xs]:"ENVMAP_TYPE_CUBE",[yi]:"ENVMAP_TYPE_CUBE",[ar]:"ENVMAP_TYPE_CUBE_UV"};function Wy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Gy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var $y={[yi]:"ENVMAP_MODE_REFRACTION"};function qy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$y[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zy={[qc]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function Xy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Zy[n.combine]||"ENVMAP_BLENDING_NONE"}function Yy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function Jy(n,e,t,s){let i=n.getContext(),a=t.defines,r=t.vertexShader,l=t.fragmentShader,o=Hy(t),c=Wy(t),h=qy(t),d=Xy(t),u=Yy(t),p=Ny(t),g=Dy(a),x=i.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mr).join(`
`),f.length>0&&(f+=`
`)):(m=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),f=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Zn?Py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),r=wu(r),r=qd(r,t),r=Zd(r,t),l=wu(l),l=qd(l,t),l=Zd(l,t),r=Xd(r),l=Xd(l),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let C=A+m+r,y=A+f+l,b=Gd(i,i.VERTEX_SHADER,C),M=Gd(i,i.FRAGMENT_SHADER,y);i.attachShader(x,b),i.attachShader(x,M),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(I){if(n.debug.checkShaderErrors){let P=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(b)||"",L=i.getShaderInfoLog(M)||"",z=P.trim(),j=O.trim(),K=L.trim(),N=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,x,b,M);else{let $=$d(i,b,"vertex"),G=$d(i,M,"fragment");$e("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+$+`
`+G)}else z!==""?Ge("WebGLProgram: Program Info Log:",z):(j===""||K==="")&&(k=!1);k&&(I.diagnostics={runnable:N,programLog:z,vertexShader:{log:j,prefix:m},fragmentShader:{log:K,prefix:f}})}i.deleteShader(b),i.deleteShader(M),v=new ca(i,x),w=Uy(i,x)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(x,Ty)),R},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ay++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var Ky=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(s)===!1&&(i.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){let t=this.shaderCache,s=t.get(e);return s===void 0&&(s=new Au(e),t.set(e,s)),s}},Au=class{constructor(e){this.id=Ky++,this.code=e,this.usedTimes=0}};function jy(n){return n===Ks||n===hr||n===dr}function Qy(n,e,t,s,i,a){let r=new za,l=new Tu,o=new Set,c=[],h=new Map,d=s.logarithmicDepthBuffer,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return o.add(v),v===0?"uv":`uv${v}`}function x(v,w,R,I,P,O){let L=I.fog,z=P.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=e.get(v.envMap||j,K),k=N&&N.mapping===ar?N.image.height:null,$=p[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ie=G!==void 0?G.length:0,le=0;z.morphAttributes.position!==void 0&&(le=1),z.morphAttributes.normal!==void 0&&(le=2),z.morphAttributes.color!==void 0&&(le=3);let Ee,Ae,We,W;if($){let nt=os[$];Ee=nt.vertexShader,Ae=nt.fragmentShader}else{Ee=v.vertexShader,Ae=v.fragmentShader;let nt=l.getVertexShaderStage(v),st=l.getFragmentShaderStage(v);l.update(v,nt,st),We=nt.id,W=st.id}let te=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,Me=P.isBatchedMesh===!0,Xe=!!v.map,Et=!!v.matcap,He=!!N,Qe=!!v.aoMap,rt=!!v.lightMap,qe=!!v.bumpMap&&v.wireframe===!1,mt=!!v.normalMap,Ct=!!v.displacementMap,Ie=!!v.emissiveMap,tt=!!v.metalnessMap,St=!!v.roughnessMap,F=v.anisotropy>0,Nt=v.clearcoat>0,lt=v.dispersion>0,E=v.retroreflectivity>0,_=v.iridescence>0,H=v.sheen>0,J=v.transmission>0,ee=F&&!!v.anisotropyMap,he=Nt&&!!v.clearcoatMap,ge=Nt&&!!v.clearcoatNormalMap,q=Nt&&!!v.clearcoatRoughnessMap,Y=_&&!!v.iridescenceMap,re=_&&!!v.iridescenceThicknessMap,be=H&&!!v.sheenColorMap,ue=H&&!!v.sheenRoughnessMap,oe=!!v.specularMap,Te=!!v.specularColorMap,Pe=!!v.specularIntensityMap,Be=J&&!!v.transmissionMap,D=J&&!!v.thicknessMap,de=!!v.gradientMap,ne=!!v.alphaMap,pe=v.alphaTest>0,ve=!!v.alphaHash,ae=!!v.extensions,ce=Zn;v.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ce=n.toneMapping);let _e={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Ee,fragmentShader:Ae,defines:v.defines,customVertexShaderID:We,customFragmentShaderID:W,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Me,batchingColor:Me&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xe,matcap:Et,envMap:He,envMapMode:He&&N.mapping,envMapCubeUVHeight:k,aoMap:Qe,lightMap:rt,bumpMap:qe,normalMap:mt,displacementMap:Ct,emissiveMap:Ie,normalMapObjectSpace:mt&&v.normalMapType===vd,normalMapTangentSpace:mt&&v.normalMapType===tu,packedNormalMap:mt&&v.normalMapType===tu&&jy(v.normalMap.format),metalnessMap:tt,roughnessMap:St,anisotropy:F,anisotropyMap:ee,clearcoat:Nt,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:q,dispersion:lt,retroreflection:E,iridescence:_,iridescenceMap:Y,iridescenceThicknessMap:re,sheen:H,sheenColorMap:be,sheenRoughnessMap:ue,specularMap:oe,specularColorMap:Te,specularIntensityMap:Pe,transmission:J,transmissionMap:Be,thicknessMap:D,gradientMap:de,opaque:v.transparent===!1&&v.blending===sa&&v.alphaToCoverage===!1,alphaMap:ne,alphaTest:pe,alphaHash:ve,combine:v.combine,mapUv:Xe&&g(v.map.channel),aoMapUv:Qe&&g(v.aoMap.channel),lightMapUv:rt&&g(v.lightMap.channel),bumpMapUv:qe&&g(v.bumpMap.channel),normalMapUv:mt&&g(v.normalMap.channel),displacementMapUv:Ct&&g(v.displacementMap.channel),emissiveMapUv:Ie&&g(v.emissiveMap.channel),metalnessMapUv:tt&&g(v.metalnessMap.channel),roughnessMapUv:St&&g(v.roughnessMap.channel),anisotropyMapUv:ee&&g(v.anisotropyMap.channel),clearcoatMapUv:he&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ge&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(v.sheenRoughnessMap.channel),specularMapUv:oe&&g(v.specularMap.channel),specularColorMapUv:Te&&g(v.specularColorMap.channel),specularIntensityMapUv:Pe&&g(v.specularIntensityMap.channel),transmissionMapUv:Be&&g(v.transmissionMap.channel),thicknessMapUv:D&&g(v.thicknessMap.channel),alphaMapUv:ne&&g(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(mt||F),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Xe||ne),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===ot,decodeVideoTextureEmissive:Ie&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===ot,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wn,flipSided:v.side===Xt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return _e.vertexUv1s=o.has(1),_e.vertexUv2s=o.has(2),_e.vertexUv3s=o.has(3),o.clear(),_e}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(f(w,v),A(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function f(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function A(v,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function C(v){let w=p[v.type],R;if(w){let I=os[w];R=Ms.clone(I.uniforms)}else R=v.uniforms;return R}function y(v,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Jy(n,w,v,i),c.push(R),h.set(w,R)),R}function b(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){l.remove(v)}function S(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:C,acquireProgram:y,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:S}}function e_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let l=n.get(r);return l===void 0&&(l={},n.set(r,l)),l}function s(r){n.delete(r)}function i(r,l,o){n.get(r)[l]=o}function a(){n=new WeakMap}return{has:e,get:t,remove:s,update:i,dispose:a}}function t_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Jd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kd(){let n=[],e=0,t=[],s=[],i=[];function a(){e=0,t.length=0,s.length=0,i.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,x,m,f){let A=n[e];return A===void 0?(A={id:u.id,object:u,geometry:p,material:g,materialVariant:r(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:f},n[e]=A):(A.id=u.id,A.object=u,A.geometry=p,A.material=g,A.materialVariant=r(u),A.groupOrder=x,A.renderOrder=u.renderOrder,A.z=m,A.group=f),e++,A}function o(u,p,g,x,m,f,A){A.reversedDepth===!0&&(m=-m);let C=l(u,p,g,x,m,f);g.transmission>0?s.push(C):g.transparent===!0?i.push(C):t.push(C)}function c(u,p,g,x,m,f){let A=l(u,p,g,x,m,f);g.transmission>0?s.unshift(A):g.transparent===!0?i.unshift(A):t.unshift(A)}function h(u,p){t.length>1&&t.sort(u||t_),s.length>1&&s.sort(p||Jd),i.length>1&&i.sort(p||Jd)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:s,transparent:i,init:a,push:o,unshift:c,finish:d,sort:h}}function n_(){let n=new WeakMap;function e(s,i){let a=n.get(s),r;return a===void 0?(r=new Kd,n.set(s,[r])):i>=a.length?(r=new Kd,a.push(r)):r=a[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function s_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ke};break;case"SpotLight":t={position:new V,direction:new V,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function i_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var a_=0;function r_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function o_(n){let e=new s_,t=i_(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new V);let i=new V,a=new wt,r=new wt;function l(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,A=0,C=0,y=0,b=0,M=0,S=0,v=0,w=0,R=0;c.sort(r_);for(let P=0,O=c.length;P<O;P++){let L=c[P],z=L.color,j=L.intensity,K=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ks?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*j,d+=z.g*j,u+=z.b*j;else if(L.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(L.sh.coefficients[k],j);R++}else if(L.isSunLight){let k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,G=t.get(L);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),s.sunShadow[g]=G,s.sunShadowMap[g]=N;let ie=$.getViewportCount();for(let le=0;le<ie;le++)s.sunShadowMatrix[x+le]=$.getMatrix(le),s.sunShadowCascade[x+le]=$._cascadeData[le];x+=ie,g++}s.sun[p]=k,p++}else if(L.isDirectionalLight){let k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,G=t.get(L);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,s.directionalShadow[m]=G,s.directionalShadowMap[m]=N,s.directionalShadowMatrix[m]=L.shadow.matrix,b++}s.directional[m]=k,m++}else if(L.isSpotLight){let k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(z).multiplyScalar(j),k.distance=K,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,s.spot[A]=k;let $=L.shadow;if(L.map&&(s.spotLightMap[v]=L.map,v++,$.updateMatrices(L),L.castShadow&&w++),s.spotLightMatrix[A]=$.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,s.spotShadow[A]=G,s.spotShadowMap[A]=N,S++}A++}else if(L.isRectAreaLight){let k=e.get(L);k.color.copy(z).multiplyScalar(j),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),s.rectArea[C]=k,C++}else if(L.isPointLight){let k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let $=L.shadow,G=t.get(L);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,s.pointShadow[f]=G,s.pointShadowMap[f]=N,s.pointShadowMatrix[f]=L.shadow.matrix,M++}s.point[f]=k,f++}else if(L.isHemisphereLight){let k=e.get(L);k.skyColor.copy(L.color).multiplyScalar(j),k.groundColor.copy(L.groundColor).multiplyScalar(j),s.hemi[y]=k,y++}}C>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=xe.LTC_FLOAT_1,s.rectAreaLTC2=xe.LTC_FLOAT_2):(s.rectAreaLTC1=xe.LTC_HALF_1,s.rectAreaLTC2=xe.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=d,s.ambient[2]=u;let I=s.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==f||I.spotLength!==A||I.rectAreaLength!==C||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==S||I.numSpotMaps!==v||I.numLightProbes!==R)&&(s.sun.length=p,s.directional.length=m,s.spot.length=A,s.rectArea.length=C,s.point.length=f,s.hemi.length=y,s.sunShadow.length=g,s.sunShadowMap.length=g,s.sunShadowMatrix.length=x,s.sunShadowCascade.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.directionalShadowMatrix.length=b,s.pointShadow.length=M,s.pointShadowMap.length=M,s.pointShadowMatrix.length=M,s.spotShadow.length=S,s.spotShadowMap.length=S,s.spotLightMatrix.length=S+v-w,s.spotLightMap.length=v,s.numSpotLightShadowsWithMaps=w,s.numLightProbes=R,I.sunLength=p,I.directionalLength=m,I.pointLength=f,I.spotLength=A,I.rectAreaLength=C,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=S,I.numSpotMaps=v,I.numLightProbes=R,s.version=a_++)}function o(c,h){let d=0,u=0,p=0,g=0,x=0,m=0,f=h.matrixWorldInverse;for(let A=0,C=c.length;A<C;A++){let y=c[A];if(y.isSunLight){let b=s.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let b=s.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),u++}else if(y.isSpotLight){let b=s.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),r.identity(),a.copy(y.matrixWorld),a.premultiply(f),r.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:l,setupView:o,state:s}}function jd(n){let e=new o_(n),t=[],s=[],i=[];function a(u){d.camera=u,t.length=0,s.length=0,i.length=0}function r(u){t.push(u)}function l(u){s.push(u)}function o(u){i.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:s,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:l,pushLightProbeGrid:o}}function l_(n){let e=new WeakMap;function t(i,a=0){let r=e.get(i),l;return r===void 0?(l=new jd(n),e.set(i,[l])):a>=r.length?(l=new jd(n),r.push(l)):l=r[a],l}function s(){e=new WeakMap}return{get:t,dispose:s}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],d_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Qd=new wt,fr=new V,_u=new V;function p_(n,e,t){let s=new Wa,i=new ze,a=new ze,r=new Mt,l=new Co,o=new Ro,c={},h=t.maxTextureSize,d={[Zs]:Xt,[Xt]:Zs,[wn]:wn},u=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:c_,fragmentShader:u_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let f=this.type;this.render=function(M,S,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Xh&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let w=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Nn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=f!==this.type;O&&S.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=M.length;L<z;L++){let j=M[L],K=j.shadow;if(K===void 0){Ge("WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let N=K.getFrameExtents();i.multiply(N),a.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/N.x),i.x=a.x*N.x,K.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/N.y),i.y=a.y*N.y,K.mapSize.y=a.y));let k=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=k,K.map===null||O===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===na){if(j.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Tt(i.x,i.y,{format:Ks,type:Bt,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),K.map.texture.name=j.name+".shadowMap",K.map.depthTexture=new Gs(i.x,i.y,Yn),K.map.depthTexture.name=j.name+".shadowMapDepth",K.map.depthTexture.format=ss,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=$t,K.map.depthTexture.magFilter=$t}else j.isPointLight?(K.map=new Nl(i.x),K.map.depthTexture=new Eo(i.x,Xn)):(K.map=new Tt(i.x,i.y),K.map.depthTexture=new Gs(i.x,i.y,Xn)),K.map.depthTexture.name=j.name+".shadowMap",K.map.depthTexture.format=ss,this.type===ja?(K.map.depthTexture.compareFunction=k?Rl:Cl,K.map.depthTexture.minFilter=Zt,K.map.depthTexture.magFilter=Zt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=$t,K.map.depthTexture.magFilter=$t);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==i.x||K.map.height!==i.y)&&K.map.setSize(i.x,i.y);let $=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();j.isPointLight!==!0&&K.updateMatrices(j,v);for(let G=0;G<$;G++){let ie=K.getCamera(G);if(j.isPointLight){let le=K.camera,Ee=K.matrix,Ae=j.distance||le.far;Ae!==le.far&&(le.far=Ae,le.updateProjectionMatrix()),fr.setFromMatrixPosition(j.matrixWorld),le.position.copy(fr),_u.copy(le.position),_u.add(h_[G]),le.up.copy(d_[G]),le.lookAt(_u),le.updateMatrixWorld(),Ee.makeTranslation(-fr.x,-fr.y,-fr.z),Qd.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Qd,le.coordinateSystem,le.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,G),n.clear();else{G===0&&(n.setRenderTarget(K.map),n.clear());let le=K.getViewport(G);r.set(a.x*le.x,a.y*le.y,a.x*le.z,a.y*le.w),P.viewport(r)}s=K.getFrustum(G),y(S,v,ie,j,this.type)}K.isPointLightShadow!==!0&&this.type===na&&A(K,v),K.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(w,R,I)};function A(M,S){let v=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Tt(i.x,i.y,{format:Ks,type:Bt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,v,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,v,p,x,null)}function C(M,S,v,w){let R=null,I=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=v.isPointLight===!0?o:l,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=R.uuid,O=S.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let z=L[O];z===void 0&&(z=R.clone(),L[O]=z,S.addEventListener("dispose",b)),R=z}if(R.visible=S.visible,R.wireframe=S.wireframe,w===na?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:d[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=n.properties.get(R);P.light=v}return R}function y(M,S,v,w,R){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===na)&&(!M.frustumCulled||M.intersectsFrustum(s))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let O=e.update(M),L=M.material;if(Array.isArray(L)){let z=O.groups;for(let j=0,K=z.length;j<K;j++){let N=z[j],k=L[N.materialIndex];if(k&&k.visible){let $=C(M,k,w,R);M.onBeforeShadow(n,M,S,v,O,$,N),n.renderBufferDirect(v,null,O,$,M,N),M.onAfterShadow(n,M,S,v,O,$,N)}}}else if(L.visible){let z=C(M,L,w,R);M.onBeforeShadow(n,M,S,v,O,z,null),n.renderBufferDirect(v,null,O,z,M,null),M.onAfterShadow(n,M,S,v,O,z,null)}}let P=M.children;for(let O=0,L=P.length;O<L;O++)y(P[O],S,v,w,R)}function b(M){M.target.removeEventListener("dispose",b);for(let v in c){let w=c[v],R=M.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function f_(n,e){function t(){let D=!1,de=new Mt,ne=null,pe=new Mt(0,0,0,0);return{setMask:function(ve){ne!==ve&&!D&&(n.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){D=ve},setClear:function(ve,ae,ce,_e,nt){nt===!0&&(ve*=_e,ae*=_e,ce*=_e),de.set(ve,ae,ce,_e),pe.equals(de)===!1&&(n.clearColor(ve,ae,ce,_e),pe.copy(de))},reset:function(){D=!1,ne=null,pe.set(-1,0,0,0)}}}function s(){let D=!1,de=!1,ne=null,pe=null,ve=null;return{setReversed:function(ae){if(de!==ae){let ce=e.get("EXT_clip_control");ae?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),de=ae;let _e=ve;ve=null,this.setClear(_e)}},getReversed:function(){return de},setTest:function(ae){ae?te(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(ae){ne!==ae&&!D&&(n.depthMask(ae),ne=ae)},setFunc:function(ae){if(de&&(ae=Rd[ae]),pe!==ae){switch(ae){case ho:n.depthFunc(n.NEVER);break;case po:n.depthFunc(n.ALWAYS);break;case fo:n.depthFunc(n.LESS);break;case Zi:n.depthFunc(n.LEQUAL);break;case mo:n.depthFunc(n.EQUAL);break;case go:n.depthFunc(n.GEQUAL);break;case vo:n.depthFunc(n.GREATER);break;case yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=ae}},setLocked:function(ae){D=ae},setClear:function(ae){ve!==ae&&(ve=ae,de&&(ae=1-ae),n.clearDepth(ae))},reset:function(){D=!1,ne=null,pe=null,ve=null,de=!1}}}function i(){let D=!1,de=null,ne=null,pe=null,ve=null,ae=null,ce=null,_e=null,nt=null;return{setTest:function(st){D||(st?te(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(st){de!==st&&!D&&(n.stencilMask(st),de=st)},setFunc:function(st,Bn,jn){(ne!==st||pe!==Bn||ve!==jn)&&(n.stencilFunc(st,Bn,jn),ne=st,pe=Bn,ve=jn)},setOp:function(st,Bn,jn){(ae!==st||ce!==Bn||_e!==jn)&&(n.stencilOp(st,Bn,jn),ae=st,ce=Bn,_e=jn)},setLocked:function(st){D=st},setClear:function(st){nt!==st&&(n.clearStencil(st),nt=st)},reset:function(){D=!1,de=null,ne=null,pe=null,ve=null,ae=null,ce=null,_e=null,nt=null}}}let a=new t,r=new s,l=new i,o=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],x=null,m=!1,f=null,A=null,C=null,y=null,b=null,M=null,S=null,v=new ke(0,0,0),w=0,R=!1,I=null,P=null,O=null,L=null,z=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,N=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(k)[1]),K=N>=1):k.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),K=N>=2);let $=null,G={},ie=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),Ee=new Mt().fromArray(ie),Ae=new Mt().fromArray(le);function We(D,de,ne,pe){let ve=new Uint8Array(4),ae=n.createTexture();n.bindTexture(D,ae),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<ne;ce++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(de+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ae}let W={};W[n.TEXTURE_2D]=We(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=We(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=We(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=We(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),te(n.DEPTH_TEST),r.setFunc(Zi),qe(!1),mt(Vc),te(n.CULL_FACE),Qe(Nn);function te(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function me(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Oe(D,de){return u[D]!==de?(n.bindFramebuffer(D,de),u[D]=de,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=de),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Me(D,de){let ne=g,pe=!1;if(D){ne=p.get(de),ne===void 0&&(ne=[],p.set(de,ne));let ve=D.textures;if(ne.length!==ve.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,ce=ve.length;ae<ce;ae++)ne[ae]=n.COLOR_ATTACHMENT0+ae;ne.length=ve.length,pe=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ne)}function Xe(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let Et={[gi]:n.FUNC_ADD,[Jh]:n.FUNC_SUBTRACT,[Kh]:n.FUNC_REVERSE_SUBTRACT};Et[jh]=n.MIN,Et[Qh]=n.MAX;let He={[ed]:n.ZERO,[td]:n.ONE,[nd]:n.SRC_COLOR,[Wc]:n.SRC_ALPHA,[ld]:n.SRC_ALPHA_SATURATE,[rd]:n.DST_COLOR,[id]:n.DST_ALPHA,[sd]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[od]:n.ONE_MINUS_DST_COLOR,[ad]:n.ONE_MINUS_DST_ALPHA,[cd]:n.CONSTANT_COLOR,[ud]:n.ONE_MINUS_CONSTANT_COLOR,[hd]:n.CONSTANT_ALPHA,[dd]:n.ONE_MINUS_CONSTANT_ALPHA};function Qe(D,de,ne,pe,ve,ae,ce,_e,nt,st){if(D===Nn){m===!0&&(me(n.BLEND),m=!1);return}if(m===!1&&(te(n.BLEND),m=!0),D!==Yh){if(D!==f||st!==R){if((A!==gi||b!==gi)&&(n.blendEquation(n.FUNC_ADD),A=gi,b=gi),st)switch(D){case sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFunc(n.ONE,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",D);break}else switch(D){case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",D);break}C=null,y=null,M=null,S=null,v.set(0,0,0),w=0,f=D,R=st}return}ve=ve||de,ae=ae||ne,ce=ce||pe,(de!==A||ve!==b)&&(n.blendEquationSeparate(Et[de],Et[ve]),A=de,b=ve),(ne!==C||pe!==y||ae!==M||ce!==S)&&(n.blendFuncSeparate(He[ne],He[pe],He[ae],He[ce]),C=ne,y=pe,M=ae,S=ce),(_e.equals(v)===!1||nt!==w)&&(n.blendColor(_e.r,_e.g,_e.b,nt),v.copy(_e),w=nt),f=D,R=!1}function rt(D,de){D.side===wn?me(n.CULL_FACE):te(n.CULL_FACE);let ne=D.side===Xt;de&&(ne=!ne),qe(ne),D.blending===sa&&D.transparent===!1?Qe(Nn):Qe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let pe=D.stencilWrite;l.setTest(pe),pe&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function mt(D){D!==qh?(te(n.CULL_FACE),D!==P&&(D===Vc?n.cullFace(n.BACK):D===Zh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),P=D}function Ct(D){D!==O&&(K&&n.lineWidth(D),O=D)}function Ie(D,de,ne){D?(te(n.POLYGON_OFFSET_FILL),(L!==de||z!==ne)&&(L=de,z=ne,r.getReversed()&&(de=-de),n.polygonOffset(de,ne))):me(n.POLYGON_OFFSET_FILL)}function tt(D){D?te(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function St(D){D===void 0&&(D=n.TEXTURE0+j-1),$!==D&&(n.activeTexture(D),$=D)}function F(D,de,ne){ne===void 0&&($===null?ne=n.TEXTURE0+j-1:ne=$);let pe=G[ne];pe===void 0&&(pe={type:void 0,texture:void 0},G[ne]=pe),(pe.type!==D||pe.texture!==de)&&($!==ne&&(n.activeTexture(ne),$=ne),n.bindTexture(D,de||W[D]),pe.type=D,pe.texture=de)}function Nt(){let D=G[$];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function E(){try{n.compressedTexImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function _(){try{n.texSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function H(){try{n.texSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function he(){try{n.texStorage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function ge(){try{n.texStorage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function q(){try{n.texImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function Y(){try{n.texImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function be(D,de){d[D]!==de&&(n.pixelStorei(D,de),d[D]=de)}function ue(D){Ee.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ee.copy(D))}function oe(D){Ae.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ae.copy(D))}function Te(D,de){let ne=c.get(de);ne===void 0&&(ne=new WeakMap,c.set(de,ne));let pe=ne.get(D);pe===void 0&&(pe=n.getUniformBlockIndex(de,D.name),ne.set(D,pe))}function Pe(D,de){let pe=c.get(de).get(D);o.get(de)!==pe&&(n.uniformBlockBinding(de,pe,D.__bindingPointIndex),o.set(de,pe))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,G={},u={},p=new WeakMap,g=[],x=null,m=!1,f=null,A=null,C=null,y=null,b=null,M=null,S=null,v=new ke(0,0,0),w=0,R=!1,I=null,P=null,O=null,L=null,z=null,Ee.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:te,disable:me,bindFramebuffer:Oe,drawBuffers:Me,useProgram:Xe,setBlending:Qe,setMaterial:rt,setFlipSided:qe,setCullFace:mt,setLineWidth:Ct,setPolygonOffset:Ie,setScissorTest:tt,activeTexture:St,bindTexture:F,unbindTexture:Nt,compressedTexImage2D:lt,compressedTexImage3D:E,texImage2D:q,texImage3D:Y,pixelStorei:be,getParameter:re,updateUBOMapping:Te,uniformBlockBinding:Pe,texStorage2D:he,texStorage3D:ge,texSubImage2D:_,texSubImage3D:H,compressedTexSubImage2D:J,compressedTexSubImage3D:ee,scissor:ue,viewport:oe,reset:Be}}function m_(n,e,t,s,i,a,r){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,d=new Set,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,_){return g?new OffscreenCanvas(E,_):Oa("canvas")}function m(E,_,H){let J=1,ee=lt(E);if((ee.width>H||ee.height>H)&&(J=H/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let he=Math.floor(J*ee.width),ge=Math.floor(J*ee.height);u===void 0&&(u=x(he,ge));let q=_?x(he,ge):u;return q.width=he,q.height=ge,q.getContext("2d").drawImage(E,0,0,he,ge),Ge("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+ge+")."),q}else return"data"in E&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function f(E){return E.generateMipmaps}function A(E){n.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,_,H,J,ee,he=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ge;J&&(ge=e.get("EXT_texture_norm16"),ge||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=_;if(_===n.RED&&(H===n.FLOAT&&(q=n.R32F),H===n.HALF_FLOAT&&(q=n.R16F),H===n.UNSIGNED_BYTE&&(q=n.R8),H===n.UNSIGNED_SHORT&&ge&&(q=ge.R16_EXT),H===n.SHORT&&ge&&(q=ge.R16_SNORM_EXT)),_===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.R8UI),H===n.UNSIGNED_SHORT&&(q=n.R16UI),H===n.UNSIGNED_INT&&(q=n.R32UI),H===n.BYTE&&(q=n.R8I),H===n.SHORT&&(q=n.R16I),H===n.INT&&(q=n.R32I)),_===n.RG&&(H===n.FLOAT&&(q=n.RG32F),H===n.HALF_FLOAT&&(q=n.RG16F),H===n.UNSIGNED_BYTE&&(q=n.RG8),H===n.UNSIGNED_SHORT&&ge&&(q=ge.RG16_EXT),H===n.SHORT&&ge&&(q=ge.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RG8UI),H===n.UNSIGNED_SHORT&&(q=n.RG16UI),H===n.UNSIGNED_INT&&(q=n.RG32UI),H===n.BYTE&&(q=n.RG8I),H===n.SHORT&&(q=n.RG16I),H===n.INT&&(q=n.RG32I)),_===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(q=n.RGB16UI),H===n.UNSIGNED_INT&&(q=n.RGB32UI),H===n.BYTE&&(q=n.RGB8I),H===n.SHORT&&(q=n.RGB16I),H===n.INT&&(q=n.RGB32I)),_===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),H===n.UNSIGNED_INT&&(q=n.RGBA32UI),H===n.BYTE&&(q=n.RGBA8I),H===n.SHORT&&(q=n.RGBA16I),H===n.INT&&(q=n.RGBA32I)),_===n.RGB&&(H===n.UNSIGNED_SHORT&&ge&&(q=ge.RGB16_EXT),H===n.SHORT&&ge&&(q=ge.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),_===n.RGBA){let Y=he?ka:Ke.getTransfer(ee);H===n.FLOAT&&(q=n.RGBA32F),H===n.HALF_FLOAT&&(q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(q=Y===ot?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ge&&(q=ge.RGBA16_EXT),H===n.SHORT&&ge&&(q=ge.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(E,_){let H;return E?_===null||_===Xn||_===aa?H=n.DEPTH24_STENCIL8:_===Yn?H=n.DEPTH32F_STENCIL8:_===ia&&(H=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xn||_===aa?H=n.DEPTH_COMPONENT24:_===Yn?H=n.DEPTH_COMPONENT32F:_===ia&&(H=n.DEPTH_COMPONENT16),H}function M(E,_){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==$t&&E.minFilter!==Zt?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function S(E){let _=E.target;_.removeEventListener("dispose",S),w(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&d.delete(_)}function v(E){let _=E.target;_.removeEventListener("dispose",v),I(_)}function w(E){let _=s.get(E);if(_.__webglInit===void 0)return;let H=E.source,J=p.get(H);if(J){let ee=J[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(E),Object.keys(J).length===0&&p.delete(H)}s.remove(E)}function R(E){let _=s.get(E);n.deleteTexture(_.__webglTexture);let H=E.source,J=p.get(H);delete J[_.__cacheKey],r.memory.textures--}function I(E){let _=s.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),s.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ee=0;ee<_.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(_.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)n.deleteFramebuffer(_.__webglFramebuffer[J]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let H=E.textures;for(let J=0,ee=H.length;J<ee;J++){let he=s.get(H[J]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),r.memory.textures--),s.remove(H[J])}s.remove(E)}let P=0;function O(){P=0}function L(){return P}function z(E){P=E}function j(){let E=P;return E>=i.maxTextures&&Ge("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),P+=1,E}function K(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function N(E,_){let H=s.get(E);if(E.isVideoTexture&&F(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let J=E.image;if(J===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{me(H,E,_);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+_)}function k(E,_){let H=s.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){me(H,E,_);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+_)}function $(E,_){let H=s.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){me(H,E,_);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+_)}function G(E,_){let H=s.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&H.__version!==E.version){Oe(H,E,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+_)}let ie={[_o]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[xo]:n.MIRRORED_REPEAT},le={[$t]:n.NEAREST,[md]:n.NEAREST_MIPMAP_NEAREST,[rr]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[$o]:n.LINEAR_MIPMAP_NEAREST,[Ys]:n.LINEAR_MIPMAP_LINEAR},Ee={[_d]:n.NEVER,[wd]:n.ALWAYS,[xd]:n.LESS,[Cl]:n.LEQUAL,[bd]:n.EQUAL,[Rl]:n.GEQUAL,[Sd]:n.GREATER,[Md]:n.NOTEQUAL};function Ae(E,_){if(_.type===Yn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Zt||_.magFilter===$o||_.magFilter===rr||_.magFilter===Ys||_.minFilter===Zt||_.minFilter===$o||_.minFilter===rr||_.minFilter===Ys)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ie[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ie[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ie[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,le[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,le[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===$t||_.minFilter!==rr&&_.minFilter!==Ys||_.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||s.get(_).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),s.get(_).__currentAnisotropy=_.anisotropy}}}function We(E,_){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",S));let J=_.source,ee=p.get(J);ee===void 0&&(ee={},p.set(J,ee));let he=K(_);if(he!==E.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ee[he].usedTimes++;let ge=ee[E.__cacheKey];ge!==void 0&&(ee[E.__cacheKey].usedTimes--,ge.usedTimes===0&&R(_)),E.__cacheKey=he,E.__webglTexture=ee[he].texture}return H}function W(E,_,H){return Math.floor(Math.floor(E/H)/_)}function te(E,_,H,J){let he=E.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,H,J,_.data);else{he.sort((be,ue)=>be.start-ue.start);let ge=0;for(let be=1;be<he.length;be++){let ue=he[ge],oe=he[be],Te=ue.start+ue.count,Pe=W(oe.start,_.width,4),Be=W(ue.start,_.width,4);oe.start<=Te+1&&Pe===Be&&W(oe.start+oe.count-1,_.width,4)===Pe?ue.count=Math.max(ue.count,oe.start+oe.count-ue.start):(++ge,he[ge]=oe)}he.length=ge+1;let q=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let be=0,ue=he.length;be<ue;be++){let oe=he[be],Te=Math.floor(oe.start/4),Pe=Math.ceil(oe.count/4),Be=Te%_.width,D=Math.floor(Te/_.width),de=Pe,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Be,D,de,ne,H,J,_.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function me(E,_,H){let J=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=n.TEXTURE_3D);let ee=We(E,_),he=_.source;t.bindTexture(J,E.__webglTexture,n.TEXTURE0+H);let ge=s.get(he);if(he.version!==ge.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ne=Ke.getPrimaries(Ke.workingColorSpace),pe=_.colorSpace===Ss?null:Ke.getPrimaries(_.colorSpace),ve=_.colorSpace===Ss||ne===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=m(_.image,!1,i.maxTextureSize);Y=Nt(_,Y);let re=a.convert(_.format,_.colorSpace),be=a.convert(_.type),ue=y(_.internalFormat,re,be,_.normalized,_.colorSpace,_.isVideoTexture);Ae(J,_);let oe,Te=_.mipmaps,Pe=_.isVideoTexture!==!0,Be=ge.__version===void 0||ee===!0,D=he.dataReady,de=M(_,Y);if(_.isDepthTexture)ue=b(_.format===Js,_.type),Be&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,ue,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,ue,Y.width,Y.height,0,re,be,null));else if(_.isDataTexture)if(Te.length>0){Pe&&Be&&t.texStorage2D(n.TEXTURE_2D,de,ue,Te[0].width,Te[0].height);for(let ne=0,pe=Te.length;ne<pe;ne++)oe=Te[ne],Pe?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,oe.width,oe.height,re,be,oe.data):t.texImage2D(n.TEXTURE_2D,ne,ue,oe.width,oe.height,0,re,be,oe.data);_.generateMipmaps=!1}else Pe?(Be&&t.texStorage2D(n.TEXTURE_2D,de,ue,Y.width,Y.height),D&&te(_,Y,re,be)):t.texImage2D(n.TEXTURE_2D,0,ue,Y.width,Y.height,0,re,be,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Pe&&Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ue,Te[0].width,Te[0].height,Y.depth);for(let ne=0,pe=Te.length;ne<pe;ne++)if(oe=Te[ne],_.format!==Dn)if(re!==null)if(Pe){if(D)if(_.layerUpdates.size>0){let ve=lu(oe.width,oe.height,_.format,_.type);for(let ae of _.layerUpdates){let ce=oe.data.subarray(ae*ve/oe.data.BYTES_PER_ELEMENT,(ae+1)*ve/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ae,oe.width,oe.height,1,re,ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,oe.width,oe.height,Y.depth,re,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,ue,oe.width,oe.height,Y.depth,0,oe.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,oe.width,oe.height,Y.depth,re,be,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,ue,oe.width,oe.height,Y.depth,0,re,be,oe.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Pe&&Be&&t.texStorage2D(n.TEXTURE_2D,de,ue,Te[0].width,Te[0].height);for(let ne=0,pe=Te.length;ne<pe;ne++)oe=Te[ne],_.format!==Dn?re!==null?Pe?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,oe.width,oe.height,re,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,ue,oe.width,oe.height,0,oe.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,oe.width,oe.height,re,be,oe.data):t.texImage2D(n.TEXTURE_2D,ne,ue,oe.width,oe.height,0,re,be,oe.data)}else if(_.isDataArrayTexture)if(Pe){if(Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ue,Y.width,Y.height,Y.depth),D)if(_.layerUpdates.size>0){let ne=lu(Y.width,Y.height,_.format,_.type);for(let pe of _.layerUpdates){let ve=Y.data.subarray(pe*ne/Y.data.BYTES_PER_ELEMENT,(pe+1)*ne/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,Y.width,Y.height,1,re,be,ve)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,re,be,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,Y.width,Y.height,Y.depth,0,re,be,Y.data);else if(_.isData3DTexture)Pe?(Be&&t.texStorage3D(n.TEXTURE_3D,de,ue,Y.width,Y.height,Y.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,re,be,Y.data)):t.texImage3D(n.TEXTURE_3D,0,ue,Y.width,Y.height,Y.depth,0,re,be,Y.data);else if(_.isFramebufferTexture){if(Be)if(Pe)t.texStorage2D(n.TEXTURE_2D,de,ue,Y.width,Y.height);else{let ne=Y.width,pe=Y.height;for(let ve=0;ve<de;ve++)t.texImage2D(n.TEXTURE_2D,ve,ue,ne,pe,0,re,be,null),ne>>=1,pe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let ne=n.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),Y.parentNode!==ne){ne.appendChild(Y),d.add(_),ne.onpaint=pe=>{let ve=pe.changedElements;for(let ae of d)ve.includes(ae.image)&&(ae.needsUpdate=!0)},ne.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{let ve=n.RGBA,ae=n.RGBA,ce=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ve,ae,ce,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Pe&&Be){let ne=lt(Te[0]);t.texStorage2D(n.TEXTURE_2D,de,ue,ne.width,ne.height)}for(let ne=0,pe=Te.length;ne<pe;ne++)oe=Te[ne],Pe?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re,be,oe):t.texImage2D(n.TEXTURE_2D,ne,ue,re,be,oe);_.generateMipmaps=!1}else if(Pe){if(Be){let ne=lt(Y);t.texStorage2D(n.TEXTURE_2D,de,ue,ne.width,ne.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,be,Y)}else t.texImage2D(n.TEXTURE_2D,0,ue,re,be,Y);f(_)&&A(J),ge.__version=he.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Oe(E,_,H){if(_.image.length!==6)return;let J=We(E,_),ee=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);let he=s.get(ee);if(ee.version!==he.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let ge=Ke.getPrimaries(Ke.workingColorSpace),q=_.colorSpace===Ss?null:Ke.getPrimaries(_.colorSpace),Y=_.colorSpace===Ss||ge===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let re=_.isCompressedTexture||_.image[0].isCompressedTexture,be=_.image[0]&&_.image[0].isDataTexture,ue=[];for(let ae=0;ae<6;ae++)!re&&!be?ue[ae]=m(_.image[ae],!0,i.maxCubemapSize):ue[ae]=be?_.image[ae].image:_.image[ae],ue[ae]=Nt(_,ue[ae]);let oe=ue[0],Te=a.convert(_.format,_.colorSpace),Pe=a.convert(_.type),Be=y(_.internalFormat,Te,Pe,_.normalized,_.colorSpace),D=_.isVideoTexture!==!0,de=he.__version===void 0||J===!0,ne=ee.dataReady,pe=M(_,oe);Ae(n.TEXTURE_CUBE_MAP,_);let ve;if(re){D&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Be,oe.width,oe.height);for(let ae=0;ae<6;ae++){ve=ue[ae].mipmaps;for(let ce=0;ce<ve.length;ce++){let _e=ve[ce];_.format!==Dn?Te!==null?D?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce,0,0,_e.width,_e.height,Te,_e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce,Be,_e.width,_e.height,0,_e.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce,0,0,_e.width,_e.height,Te,Pe,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce,Be,_e.width,_e.height,0,Te,Pe,_e.data)}}}else{if(ve=_.mipmaps,D&&de){ve.length>0&&pe++;let ae=lt(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Be,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(be){D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ue[ae].width,ue[ae].height,Te,Pe,ue[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,ue[ae].width,ue[ae].height,0,Te,Pe,ue[ae].data);for(let ce=0;ce<ve.length;ce++){let nt=ve[ce].image[ae].image;D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce+1,0,0,nt.width,nt.height,Te,Pe,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce+1,Be,nt.width,nt.height,0,Te,Pe,nt.data)}}else{D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Te,Pe,ue[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,Te,Pe,ue[ae]);for(let ce=0;ce<ve.length;ce++){let _e=ve[ce];D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce+1,0,0,Te,Pe,_e.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce+1,Be,Te,Pe,_e.image[ae])}}}f(_)&&A(n.TEXTURE_CUBE_MAP),he.__version=ee.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Me(E,_,H,J,ee,he){let ge=a.convert(H.format,H.colorSpace),q=a.convert(H.type),Y=y(H.internalFormat,ge,q,H.normalized,H.colorSpace),re=s.get(_),be=s.get(H);if(be.__renderTarget=_,!re.__hasExternalTextures){let ue=Math.max(1,_.width>>he),oe=Math.max(1,_.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,Y,ue,oe,_.depth,0,ge,q,null):t.texImage2D(ee,he,Y,ue,oe,0,ge,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ee,be.__webglTexture,0,tt(_)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ee,be.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(E,_,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){let J=_.depthTexture,ee=J&&J.isDepthTexture?J.type:null,he=b(_.stencilBuffer,ee),ge=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(_),he,_.width,_.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(_),he,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,he,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,E)}else{let J=_.textures;for(let ee=0;ee<J.length;ee++){let he=J[ee],ge=a.convert(he.format,he.colorSpace),q=a.convert(he.type),Y=y(he.internalFormat,ge,q,he.normalized,he.colorSpace);St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(_),Y,_.width,_.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(_),Y,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Y,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(E,_,H){let J=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=s.get(_.depthTexture);if(ee.__renderTarget=_,(!ee.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,_.depthTexture.addEventListener("dispose",S)),ee.__webglTexture===void 0){ee.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,_.depthTexture);let re=a.convert(_.depthTexture.format),be=a.convert(_.depthTexture.type),ue;_.depthTexture.format===ss?ue=n.DEPTH_COMPONENT24:_.depthTexture.format===Js&&(ue=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ue,_.width,_.height,0,re,be,null)}}else N(_.depthTexture,0);let he=ee.__webglTexture,ge=tt(_),q=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,Y=_.depthTexture.format===Js?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===ss)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,q,he,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,Y,q,he,0);else if(_.depthTexture.format===Js)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,q,he,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,Y,q,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(E){let _=s.get(E),H=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=J}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(H)for(let J=0;J<6;J++)Et(_.__webglFramebuffer[J],E,J);else{let J=E.texture.mipmaps;J&&J.length>0?Et(_.__webglFramebuffer[0],E,0):Et(_.__webglFramebuffer,E,0)}else if(H){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=n.createRenderbuffer(),Xe(_.__webglDepthbuffer[J],E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else{let J=E.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Xe(_.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(E,_,H){let J=s.get(E);_!==void 0&&Me(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&He(E)}function rt(E){let _=E.texture,H=s.get(E),J=s.get(_);E.addEventListener("dispose",v);let ee=E.textures,he=E.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=_.version,r.memory.textures++),he){H.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[q]=[];for(let Y=0;Y<_.mipmaps.length;Y++)H.__webglFramebuffer[q][Y]=n.createFramebuffer()}else H.__webglFramebuffer[q]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)H.__webglFramebuffer[q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ge)for(let q=0,Y=ee.length;q<Y;q++){let re=s.get(ee[q]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),r.memory.textures++)}if(E.samples>0&&St(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let q=0;q<ee.length;q++){let Y=ee[q];H.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[q]);let re=a.convert(Y.format,Y.colorSpace),be=a.convert(Y.type),ue=y(Y.internalFormat,re,be,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),oe=tt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ue,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,H.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps&&_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)Me(H.__webglFramebuffer[q][Y],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else Me(H.__webglFramebuffer[q],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);f(_)&&A(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let q=0,Y=ee.length;q<Y;q++){let re=ee[q],be=s.get(re),ue=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,be.__webglTexture),Ae(ue,re),Me(H.__webglFramebuffer,E,re,n.COLOR_ATTACHMENT0+q,ue,0),f(re)&&A(ue)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,J.__webglTexture),Ae(q,_),_.mipmaps&&_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)Me(H.__webglFramebuffer[Y],E,_,n.COLOR_ATTACHMENT0,q,Y);else Me(H.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,q,0);f(_)&&A(q),t.unbindTexture()}E.depthBuffer&&He(E)}function qe(E){let _=E.textures;for(let H=0,J=_.length;H<J;H++){let ee=_[H];if(f(ee)){let he=C(E),ge=s.get(ee).__webglTexture;t.bindTexture(he,ge),A(he),t.unbindTexture()}}}let mt=[],Ct=[];function Ie(E){if(E.samples>0){if(St(E)===!1){let _=E.textures,H=E.width,J=E.height,ee=n.COLOR_BUFFER_BIT,he=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=s.get(E),q=_.length>1;if(q)for(let re=0;re<_.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let Y=E.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let re=0;re<_.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[re]);let be=s.get(_[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,ee,n.NEAREST),o===!0&&(mt.length=0,Ct.length=0,mt.push(n.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(mt.push(he),Ct.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ct)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let re=0;re<_.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ge.__webglColorRenderbuffer[re]);let be=s.get(_[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function tt(E){return Math.min(i.maxSamples,E.samples)}function St(E){let _=s.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function F(E){let _=r.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Nt(E,_){let H=E.colorSpace,J=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Ua&&H!==Ss&&(Ke.getTransfer(H)===ot?(J!==Dn||ee!==Tn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",H)),_}function lt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=O,this.getTextureUnits=L,this.setTextureUnits=z,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Qe,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=St,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function g_(n,e){function t(s,i=Ss){let a,r=Ke.getTransfer(i);if(s===Tn)return n.UNSIGNED_BYTE;if(s===Zo)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Xo)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Jc)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===Kc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===Xc)return n.BYTE;if(s===Yc)return n.SHORT;if(s===ia)return n.UNSIGNED_SHORT;if(s===qo)return n.INT;if(s===Xn)return n.UNSIGNED_INT;if(s===Yn)return n.FLOAT;if(s===Bt)return n.HALF_FLOAT;if(s===jc)return n.ALPHA;if(s===Qc)return n.RGB;if(s===Dn)return n.RGBA;if(s===ss)return n.DEPTH_COMPONENT;if(s===Js)return n.DEPTH_STENCIL;if(s===eu)return n.RED;if(s===Yo)return n.RED_INTEGER;if(s===Ks)return n.RG;if(s===Jo)return n.RG_INTEGER;if(s===Ko)return n.RGBA_INTEGER;if(s===or||s===lr||s===cr||s===ur)if(r===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===or)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===or)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===lr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===cr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ur)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jo||s===Qo||s===el||s===tl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===jo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Qo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===el)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===tl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===nl||s===sl||s===il||s===al||s===rl||s===hr||s===ol)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===nl||s===sl)return r===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===il)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(s===al)return a.COMPRESSED_R11_EAC;if(s===rl)return a.COMPRESSED_SIGNED_R11_EAC;if(s===hr)return a.COMPRESSED_RG11_EAC;if(s===ol)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===ll||s===cl||s===ul||s===hl||s===dl||s===pl||s===fl||s===ml||s===gl||s===vl||s===yl||s===_l||s===xl||s===bl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===ll)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===cl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ul)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===hl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===dl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===pl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===fl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ml)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===gl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===vl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===yl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===_l)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===xl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===bl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Sl||s===Ml||s===wl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Sl)return r===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ml)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===wl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Tl||s===Al||s===dr||s===El)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Tl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Al)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===dr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===El)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===aa?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:t}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let s=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,s=new it({vertexShader:v_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new xs(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends is{constructor(e,t){super();let s=this,i=null,a=1,r=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Eu,f={},A=t.getContextAttributes(),C=null,y=null,b=[],M=[],S=new ze,v=null,w=null,R=new nn;R.viewport=new Mt;let I=new nn;I.viewport=new Mt;let P=[R,I],O=new Vo,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=b[W];return te===void 0&&(te=new Ki,b[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=b[W];return te===void 0&&(te=new Ki,b[W]=te),te.getGripSpace()},this.getHand=function(W){let te=b[W];return te===void 0&&(te=new Ki,b[W]=te),te.getHandSpace()};function j(W){let te=M.indexOf(W.inputSource);if(te===-1)return;let me=b[te];me!==void 0&&(me.update(W.inputSource,W.frame,c||r),me.dispatchEvent({type:W.type,data:W.inputSource}))}function K(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",N);for(let W=0;W<b.length;W++){let te=M[W];te!==null&&(M[W]=null,b[W].disconnect(te))}L=null,z=null,m.reset();for(let W in f)delete f[W];if(e.setRenderTarget(C),p=null,u=null,d=null,i=null,y=null,We.stop(),s.isPresenting=!1,e.setPixelRatio(v),e.setSize(S.width,S.height,!1),w!==null){let W=w.camera;W.fov=w.fov,W.zoom=w.zoom,W.updateProjectionMatrix(),w=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,s.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,s.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(C=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",K),i.addEventListener("inputsourceschange",N),A.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Oe=null,Me=null;A.depth&&(Me=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=A.stencil?Js:ss,Oe=A.stencil?aa:Xn);let Xe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Xe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Tt(u.textureWidth,u.textureHeight,{format:Dn,type:Tn,depthTexture:new Gs(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Tt(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(l),We.setContext(i),We.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(W){for(let te=0;te<W.removed.length;te++){let me=W.removed[te],Oe=M.indexOf(me);Oe>=0&&(M[Oe]=null,b[Oe].disconnect(me))}for(let te=0;te<W.added.length;te++){let me=W.added[te],Oe=M.indexOf(me);if(Oe===-1){for(let Xe=0;Xe<b.length;Xe++)if(Xe>=M.length){M.push(me),Oe=Xe;break}else if(M[Xe]===null){M[Xe]=me,Oe=Xe;break}if(Oe===-1)break}let Me=b[Oe];Me&&Me.connect(me)}}let k=new V,$=new V;function G(W,te,me){k.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(me.matrixWorld);let Oe=k.distanceTo($),Me=te.projectionMatrix.elements,Xe=me.projectionMatrix.elements,Et=Me[14]/(Me[10]-1),He=Me[14]/(Me[10]+1),Qe=(Me[9]+1)/Me[5],rt=(Me[9]-1)/Me[5],qe=(Me[8]-1)/Me[0],mt=(Xe[8]+1)/Xe[0],Ct=Et*qe,Ie=Et*mt,tt=Oe/(-qe+mt),St=tt*-qe;if(te.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(St),W.translateZ(tt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Me[10]===-1)W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let F=Et+tt,Nt=He+tt,lt=Ct-St,E=Ie+(Oe-St),_=Qe*He/Nt*F,H=rt*He/Nt*F;W.projectionMatrix.makePerspective(lt,E,_,H,F,Nt),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ie(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let te=W.near,me=W.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(me=m.depthFar)),O.near=I.near=R.near=te,O.far=I.far=R.far=me,(L!==O.near||z!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,z=O.far),O.layers.mask=W.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let Oe=W.parent,Me=O.cameras;ie(O,Oe);for(let Xe=0;Xe<Me.length;Xe++)ie(Me[Xe],Oe);Me.length===2?G(O,R,I):O.projectionMatrix.copy(R.projectionMatrix),w===null&&W.isPerspectiveCamera&&(w={camera:W,fov:W.fov,zoom:W.zoom}),le(W,O,Oe)};function le(W,te,me){me===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Yi*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(W){o=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(W){return f[W]};let Ee=null;function Ae(W,te){if(h=te.getViewerPose(c||r),g=te,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Oe=!1;me.length!==O.cameras.length&&(O.cameras.length=0,Oe=!0);for(let He=0;He<me.length;He++){let Qe=me[He],rt=null;if(p!==null)rt=p.getViewport(Qe);else{let mt=d.getViewSubImage(u,Qe);rt=mt.viewport,He===0&&(e.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(y))}let qe=P[He];qe===void 0&&(qe=new nn,qe.layers.enable(He),qe.viewport=new Mt,P[He]=qe),qe.matrix.fromArray(Qe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Qe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(rt.x,rt.y,rt.width,rt.height),He===0&&(O.matrix.copy(qe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Oe===!0&&O.cameras.push(qe)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=s.getBinding();let He=d.getDepthInformation(me[0]);He&&He.isValid&&He.texture&&m.init(He,i.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),d=s.getBinding();for(let He=0;He<me.length;He++){let Qe=me[He].camera;if(Qe){let rt=f[Qe];rt||(rt=new qa,f[Qe]=rt);let qe=d.getCameraImage(Qe);rt.sourceTexture=qe}}}}for(let me=0;me<b.length;me++){let Oe=M[me],Me=b[me];Oe!==null&&Me!==void 0&&Me.update(Oe,te,c||r)}Ee&&Ee(W,te),te.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:te}),g=null}let We=new ep;We.setAnimationLoop(Ae),this.setAnimationLoop=function(W){Ee=W},this.dispose=function(){}}},__=new wt,rp=new Ze;rp.set(-1,0,0,0,1,0,0,0,1);function x_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function s(m,f){f.color.getRGB(m.fogColor.value,au(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,A,C,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),d(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),x(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?o(m,f,A,C):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Xt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Xt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),C=A.envMap,y=A.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rp),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,A,C){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=C*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:i}}function b_(n,e,t,s){let i={},a={},r=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(y,b){let M=b.program;s.uniformBlockBinding(y,M)}function c(y,b){let M=i[y.id];M===void 0&&(m(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",A));let S=b.program;s.updateUBOMapping(y,S);let v=e.render.frame;a[y.id]!==v&&(u(y),a[y.id]=v)}function h(y){let b=d();y.__bindingPointIndex=b;let M=n.createBuffer(),S=y.__size,v=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function d(){for(let y=0;y<l;y++)if(r.indexOf(y)===-1)return r.push(y),y;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=i[y.id],M=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let v=0,w=M.length;v<w;v++){let R=M[v];if(Array.isArray(R))for(let I=0,P=R.length;I<P;I++)p(R[I],v,I,S);else p(R,v,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,b,M,S){if(x(y,b,M,S)===!0){let v=y.__offset,w=y.value;if(Array.isArray(w)){let R=0;for(let I=0;I<w.length;I++){let P=w[I],O=f(P);g(P,y.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function g(y,b,M){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,M)}function x(y,b,M,S){let v=y.value,w=b+"_"+M;if(S[w]===void 0)return typeof v=="number"||typeof v=="boolean"?S[w]=v:ArrayBuffer.isView(v)?S[w]=v.slice():S[w]=v.clone(),!0;{let R=S[w];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(y){let b=y.uniforms,M=0,S=16;for(let w=0,R=b.length;w<R;w++){let I=Array.isArray(b[w])?b[w]:[b[w]];for(let P=0,O=I.length;P<O;P++){let L=I[P],z=Array.isArray(L.value)?L.value:[L.value];for(let j=0,K=z.length;j<K;j++){let N=z[j],k=f(N),$=M%S,G=$%k.boundary,ie=$+G;M+=G,ie!==0&&S-ie<k.storage&&(M+=S-ie),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=k.storage}}}let v=M%S;return v>0&&(M+=S-v),y.__size=M,y.__cache={},this}function f(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),b}function A(y){let b=y.target;b.removeEventListener("dispose",A);let M=r.indexOf(b.__bindingPointIndex);r.splice(M,1),n.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function C(){for(let y in i)n.deleteBuffer(i[y]);r=[],i={},a={}}return{bind:o,update:c,dispose:C}}var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function M_(){return rs===null&&(rs=new To(S_,16,16,Ks,Bt),rs.name="DFG_LUT",rs.minFilter=Zt,rs.magFilter=Zt,rs.wrapS=ts,rs.wrapT=ts,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Dl=class{constructor(e={}){let{canvas:t=Ad(),context:s=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Tn}=e;this.isWebGLRenderer=!0;let g;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=s.getContextAttributes().alpha}else g=r;let x=p,m=new Set([Ko,Jo,Yo]),f=new Set([Tn,Xn,ia,aa,Zo,Xo]),A=new Uint32Array(4),C=new Int32Array(4),y=new V,b=null,M=null,S=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,P=null,O=null,L=null,z=null;this._outputColorSpace=hn;let j=0,K=0,N=null,k=-1,$=null,G=new Mt,ie=new Mt,le=null,Ee=new ke(0),Ae=0,We=t.width,W=t.height,te=1,me=null,Oe=null,Me=new Mt(0,0,We,W),Xe=new Mt(0,0,We,W),Et=!1,He=new Wa,Qe=!1,rt=!1,qe=new wt,mt=new V,Ct=new Mt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function St(){return N===null?te:1}let F=s;function Nt(T,U){return t.getContext(T,U)}let lt,E,_,H,J,ee,he,ge,q,Y,re,be,ue,oe,Te,Pe,Be,D,de,ne,pe,ve,ae;try{let T={alpha:!0,depth:i,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Bn,!1),F===null){let U="webgl2";if(F=Nt(U,T),F===null)throw Nt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Bn,!1),$e("WebGLRenderer: "+T.message),T}function ce(){lt=new Iv(F),lt.init(),pe=new g_(F,lt),E=new xv(F,lt,e,pe),_=new f_(F,lt),E.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),O=F.createFramebuffer(),L=F.createFramebuffer(),z=F.createFramebuffer(),H=new Nv(F),J=new e_,ee=new m_(F,lt,_,J,E,pe,H),he=new Rv(R),ge=new Um(F),ve=new yv(F,ge),q=new Pv(F,ge,H,ve),Y=new Uv(F,q,ge,ve,H),D=new Dv(F,E,ee),Te=new bv(J),re=new Qy(R,he,lt,E,ve,Te),be=new x_(R,J),ue=new n_,oe=new l_(lt),Be=new vv(R,he,_,Y,g,o),Pe=new p_(R,Y,E),ae=new b_(F,H,E,_),de=new _v(F,lt,H),ne=new Lv(F,lt,H),H.programs=re.programs,R.capabilities=E,R.extensions=lt,R.properties=J,R.renderLists=ue,R.shadowMap=Pe,R.state=_,R.info=H}x!==Tn&&(w=new Fv(x,t.width,t.height,l,i,a));let _e=new Cu(R,F);this.xr=_e,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(T){T!==void 0&&(te=T,this.setSize(We,W,!1))},this.getSize=function(T){return T.set(We,W)},this.setSize=function(T,U,Q=!0){if(_e.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}We=T,W=U,t.width=Math.floor(T*te),t.height=Math.floor(U*te),Q===!0&&(t.style.width=T+"px",t.style.height=U+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(We*te,W*te).floor()},this.setDrawingBufferSize=function(T,U,Q){We=T,W=U,te=Q,t.width=Math.floor(T*Q),t.height=Math.floor(U*Q),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===Tn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,U,Q,Z){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,U,Q,Z),_.viewport(G.copy(Me).multiplyScalar(te).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,U,Q,Z){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,U,Q,Z),_.scissor(ie.copy(Xe).multiplyScalar(te).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(T){_.setScissorTest(Et=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){Oe=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,Q=!0){let Z=0;if(T){let X=!1;if(N!==null){let we=N.texture.format;X=m.has(we)}if(X){let we=N.texture.type,Re=f.has(we),Se=Be.getClearColor(),Le=Be.getClearAlpha(),Ue=Se.r,Ye=Se.g,je=Se.b;Re?(A[0]=Ue,A[1]=Ye,A[2]=je,A[3]=Le,F.clearBufferuiv(F.COLOR,0,A)):(C[0]=Ue,C[1]=Ye,C[2]=je,C[3]=Le,F.clearBufferiv(F.COLOR,0,C))}else Z|=F.COLOR_BUFFER_BIT}U&&(Z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Bn,!1),Be.dispose(),ue.dispose(),oe.dispose(),J.dispose(),he.dispose(),Y.dispose(),ve.dispose(),ae.dispose(),re.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",mh),_e.removeEventListener("sessionend",gh),ci.stop()};function nt(T){T.preventDefault(),su("WebGLRenderer: Context Lost."),I=!0}function st(){su("WebGLRenderer: Context Restored."),I=!1;let T=H.autoReset,U=Pe.enabled,Q=Pe.autoUpdate,Z=Pe.needsUpdate,X=Pe.type;ce(),H.autoReset=T,Pe.enabled=U,Pe.autoUpdate=Q,Pe.needsUpdate=Z,Pe.type=X}function Bn(T){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function jn(T){let U=T.target;U.removeEventListener("dispose",jn),If(U)}function If(T){Pf(T),J.remove(T)}function Pf(T){let U=J.get(T).programs;U!==void 0&&(U.forEach(function(Q){re.releaseProgram(Q)}),T.isShaderMaterial&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,Q,Z,X,we){U===null&&(U=Ie);let Re=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=Df(T,U,Q,Z,X);_.setMaterial(Z,Re);let Le=Q.index,Ue=1;if(Z.wireframe===!0){if(Le=q.getWireframeAttribute(Q),Le===void 0)return;Ue=2}let Ye=Q.drawRange,je=Q.attributes.position,Ne=Ye.start*Ue,ct=(Ye.start+Ye.count)*Ue;we!==null&&(Ne=Math.max(Ne,we.start*Ue),ct=Math.min(ct,(we.start+we.count)*Ue)),Le!==null?(Ne=Math.max(Ne,0),ct=Math.min(ct,Le.count)):je!=null&&(Ne=Math.max(Ne,0),ct=Math.min(ct,je.count));let Dt=ct-Ne;if(Dt<0||Dt===1/0)return;ve.setup(X,Z,Se,Q,Le);let yt,dt=de;if(Le!==null&&(yt=ge.get(Le),dt=ne,dt.setIndex(yt)),X.isMesh)Z.wireframe===!0?(_.setLineWidth(Z.wireframeLinewidth*St()),dt.setMode(F.LINES)):dt.setMode(F.TRIANGLES);else if(X.isLine){let Qt=Z.linewidth;Qt===void 0&&(Qt=1),_.setLineWidth(Qt*St()),X.isLineSegments?dt.setMode(F.LINES):X.isLineLoop?dt.setMode(F.LINE_LOOP):dt.setMode(F.LINE_STRIP)}else X.isPoints?dt.setMode(F.POINTS):X.isSprite&&dt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Qt=X._multiDrawStarts,Ce=X._multiDrawCounts,cn=X._multiDrawCount,at=Le?ge.get(Le).bytesPerElement:1,Pn=J.get(Z).currentProgram.getUniforms();for(let Qn=0;Qn<cn;Qn++)Pn.setValue(F,"_gl_DrawID",Qn),dt.render(Qt[Qn]/at,Ce[Qn])}else if(X.isInstancedMesh)dt.renderInstances(Ne,Dt,X.count);else if(Q.isInstancedBufferGeometry){let Qt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ce=Math.min(Q.instanceCount,Qt);dt.renderInstances(Ne,Dt,Ce)}else dt.render(Ne,Dt)};function fh(T,U,Q,Z){P!==null&&T.isNodeMaterial&&P.setObject(Z,T),Qe===!0&&Te.setState(T,Q,!1),T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=Xt,T.needsUpdate=!0,Vr(T,U,Z),T.side=Zs,T.needsUpdate=!0,Vr(T,U,Z),T.side=wn):Vr(T,U,Z)}this.compile=function(T,U,Q=null){Q===null&&(Q=T),P!==null&&P.renderStart(T,U,Q),M=oe.get(Q),M.init(U),v.push(M),Q.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==Q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,Qe=Te.init(this.clippingPlanes,rt),Qe===!0&&Te.setGlobalState(this.clippingPlanes,U),P!==null&&Pe.render(M.state.shadowsArray,Q,U);let Z=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let we=X.material;if(we)if(Array.isArray(we))for(let Re=0;Re<we.length;Re++){let Se=we[Re];fh(Se,Q,U,X),Z.add(Se)}else fh(we,Q,U,X),Z.add(we)}),M=v.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(T,U,Q=null){let Z=this.compile(T,U,Q);return new Promise(X=>{function we(){if(Z.forEach(function(Re){let Le=J.get(Re).currentProgram;(Le===void 0||Le.isReady())&&Z.delete(Re)}),Z.size===0){X(T);return}setTimeout(we,10)}lt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let dc=null;function Lf(T){dc&&dc(T)}function mh(){ci.stop()}function gh(){ci.start()}let ci=new ep;ci.setAnimationLoop(Lf),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(T){dc=T,_e.setAnimationLoop(T),T===null?ci.stop():ci.start()},_e.addEventListener("sessionstart",mh),_e.addEventListener("sessionend",gh),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(T,U);let Q=_e.enabled===!0&&_e.isPresenting===!0,Z=w!==null&&(N===null||Q)&&w.begin(R,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(U),U=_e.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,N),M=oe.get(T,v.length),M.init(U),M.state.textureUnits=ee.getTextureUnits(),v.push(M),qe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),He.setFromProjectionMatrix(qe,Wn,U.reversedDepth),rt=this.localClippingEnabled,Qe=Te.init(this.clippingPlanes,rt),b=ue.get(T,S.length),b.init(),S.push(b),_e.enabled===!0&&_e.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&pc(Re,U,-1/0,R.sortObjects)}pc(T,U,0,R.sortObjects),b.finish(),P!==null&&P.updateLights(M.state.lightsArray),R.sortObjects===!0&&b.sort(me,Oe),tt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,tt&&Be.addToRenderList(b,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Qe===!0&&Te.beginShadows();let X=M.state.shadowsArray;if(Pe.render(X,T,U),Qe===!0&&Te.endShadows(),(Z&&w.hasRenderPass())===!1){let Re=b.opaque,Se=b.transmissive;if(M.setupLights(),U.isArrayCamera){let Le=U.cameras;if(Se.length>0)for(let Ue=0,Ye=Le.length;Ue<Ye;Ue++){let je=Le[Ue];yh(Re,Se,T,je)}tt&&Be.render(T);for(let Ue=0,Ye=Le.length;Ue<Ye;Ue++){let je=Le[Ue];vh(b,T,je,je.viewport)}}else Se.length>0&&yh(Re,Se,T,U),tt&&Be.render(T),vh(b,T,U)}N!==null&&K===0&&(ee.updateMultisampleRenderTarget(N),ee.updateRenderTargetMipmap(N)),Z&&w.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),ve.resetDefaultState(),k=-1,$=null,v.pop(),v.length>0?(M=v[v.length-1],ee.setTextureUnits(M.state.textureUnits),Qe===!0&&Te.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?b=S[S.length-1]:b=null,P!==null&&P.renderEnd()};function pc(T,U,Q,Z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLightProbeGrid)M.pushLightProbeGrid(T);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(He)){Z&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);let Re=Y.update(T),Se=T.material;Se.visible&&b.push(T,Re,Se,Q,Ct.z,null,U)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(He))){let Re=Y.update(T),Se=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ct.copy(Re.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(Se)){let Le=Re.groups;for(let Ue=0,Ye=Le.length;Ue<Ye;Ue++){let je=Le[Ue],Ne=Se[je.materialIndex];Ne&&Ne.visible&&b.push(T,Re,Ne,Q,Ct.z,je,U)}}else Se.visible&&b.push(T,Re,Se,Q,Ct.z,null,U)}}let we=T.children;for(let Re=0,Se=we.length;Re<Se;Re++)pc(we[Re],U,Q,Z)}function vh(T,U,Q,Z){let{opaque:X,transmissive:we,transparent:Re}=T;M.setupLightsView(Q),Qe===!0&&Te.setGlobalState(R.clippingPlanes,Q),Z&&_.viewport(G.copy(Z)),X.length>0&&zr(X,U,Q),we.length>0&&zr(we,U,Q),Re.length>0&&zr(Re,U,Q),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function yh(T,U,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ne=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new Tt(1,1,{generateMipmaps:!0,type:Ne?Bt:Tn,minFilter:Ys,samples:Math.max(4,E.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let we=M.state.transmissionRenderTarget[Z.id],Re=Z.viewport||G;we.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Le=R.getActiveCubeFace(),Ue=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(Ee),Ae=R.getClearAlpha(),Ae<1&&R.setClearColor(16777215,.5),R.clear(),tt&&Be.render(Q);let Ye=R.toneMapping;R.toneMapping=Zn;let je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),Qe===!0&&Te.setGlobalState(R.clippingPlanes,Z),zr(T,Q,Z),ee.updateMultisampleRenderTarget(we),ee.updateRenderTargetMipmap(we),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ct=0,Dt=U.length;ct<Dt;ct++){let yt=U[ct],{object:dt,geometry:Qt,material:Ce,group:cn}=yt;if(Ce.side===wn&&dt.layers.test(Z.layers)){let at=Ce.side;Ce.side=Xt,Ce.needsUpdate=!0,_h(dt,Q,Z,Qt,Ce,cn),Ce.side=at,Ce.needsUpdate=!0,Ne=!0}}Ne===!0&&(ee.updateMultisampleRenderTarget(we),ee.updateRenderTargetMipmap(we))}R.setRenderTarget(Se,Le,Ue),R.setClearColor(Ee,Ae),je!==void 0&&(Z.viewport=je),R.toneMapping=Ye}function zr(T,U,Q){let Z=U.isScene===!0?U.overrideMaterial:null;for(let X=0,we=T.length;X<we;X++){let Re=T[X],{object:Se,geometry:Le,group:Ue}=Re,Ye=Re.material;Ye.allowOverride===!0&&Z!==null&&(Ye=Z),Se.layers.test(Q.layers)&&_h(Se,U,Q,Le,Ye,Ue)}}function _h(T,U,Q,Z,X,we){P!==null&&X.isNodeMaterial&&P.setObject(T,X),T.onBeforeRender(R,U,Q,Z,X,we),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,U,Q,Z,T,we),X.transparent===!0&&X.side===wn&&X.forceSinglePass===!1?(X.side=Xt,X.needsUpdate=!0,R.renderBufferDirect(Q,U,Z,X,T,we),X.side=Zs,X.needsUpdate=!0,R.renderBufferDirect(Q,U,Z,X,T,we),X.side=wn):R.renderBufferDirect(Q,U,Z,X,T,we),T.onAfterRender(R,U,Q,Z,X,we)}function Vr(T,U,Q){U.isScene!==!0&&(U=Ie);let Z=J.get(T),X=M.state.lights,we=M.state.shadowsArray,Re=X.state.version,Se=re.getParameters(T,X.state,we,U,Q,M.state.lightProbeGridArray),Le=re.getProgramCacheKey(Se),Ue=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,Z.fog=U.fog;let Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=he.get(T.envMap||Z.environment,Ye),Z.envMapRotation=Z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ue===void 0&&(T.addEventListener("dispose",jn),Ue=new Map,Z.programs=Ue);let je=Ue.get(Le);if(je!==void 0){if(Z.currentProgram===je&&Z.lightsStateVersion===Re)return bh(T,Se),je}else Se.uniforms=re.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,Q,Se),T.onBeforeCompile(Se,R),je=re.acquireProgram(Se,Le),Ue.set(Le,je),Z.uniforms=Se.uniforms;let Ne=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=Te.uniform),bh(T,Se),Z.needsLights=kf(T),Z.lightsStateVersion=Re,Z.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.lightProbeGrid=M.state.lightProbeGridArray.length>0,Z.currentProgram=je,Z.uniformsList=null,je}function xh(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=ca.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function bh(T,U){let Q=J.get(T);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function Nf(T,U){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;y.setFromMatrixPosition(U.matrixWorld);for(let Q=0,Z=T.length;Q<Z;Q++){let X=T[Q];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function Df(T,U,Q,Z,X){U.isScene!==!0&&(U=Ie),ee.resetTextureUnits();let we=U.fog,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?U.environment:null,Se=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ke.workingColorSpace,Le=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ue=he.get(Z.envMap||Re,Le),Ye=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!Q.morphAttributes.position,ct=!!Q.morphAttributes.normal,Dt=!!Q.morphAttributes.color,yt=Zn;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(yt=R.toneMapping);let dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Qt=dt!==void 0?dt.length:0,Ce=J.get(Z),cn=M.state.lights;if(Qe===!0&&(rt===!0||T!==$)){let gt=T===$&&Z.id===k;Te.setState(Z,T,gt)}let at=!1;Z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==cn.state.version||Ce.outputColorSpace!==Se||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Ue||Z.fog===!0&&Ce.fog!==we||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Te.numPlanes||Ce.numIntersection!==Te.numIntersection)||Ce.vertexAlphas!==Ye||Ce.vertexTangents!==je||Ce.morphTargets!==Ne||Ce.morphNormals!==ct||Ce.morphColors!==Dt||Ce.toneMapping!==yt||Ce.morphTargetsCount!==Qt||!!Ce.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,Ce.__version=Z.version);let Pn=Ce.currentProgram;at===!0&&(Pn=Vr(Z,U,X),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,Pn,Ce));let Qn=!1,Ps=!1,Ii=!1,ut=Pn.getUniforms(),Rt=Ce.uniforms;if(_.useProgram(Pn.program)&&(Qn=!0,Ps=!0,Ii=!0),Z.id!==k&&(k=Z.id,Ps=!0),Ce.needsLights){let gt=Nf(M.state.lightProbeGridArray,X);Ce.lightProbeGrid!==gt&&(Ce.lightProbeGrid=gt,Ps=!0)}if(Qn||$!==T){_.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ut.setValue(F,"projectionMatrix",T.projectionMatrix),ut.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ns=ut.map.cameraPosition;Ns!==void 0&&Ns.setValue(F,mt.setFromMatrixPosition(T.matrixWorld)),E.logarithmicDepthBuffer&&ut.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ut.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Ps=!0,Ii=!0)}if(Ce.needsLights&&(cn.state.sunShadowMap.length>0&&ut.setValue(F,"sunShadowMap",cn.state.sunShadowMap,ee),cn.state.directionalShadowMap.length>0&&ut.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,ee),cn.state.spotShadowMap.length>0&&ut.setValue(F,"spotShadowMap",cn.state.spotShadowMap,ee),cn.state.pointShadowMap.length>0&&ut.setValue(F,"pointShadowMap",cn.state.pointShadowMap,ee)),X.isSkinnedMesh){ut.setOptional(F,X,"bindMatrix"),ut.setOptional(F,X,"bindMatrixInverse");let gt=X.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),ut.setValue(F,"boneTexture",gt.boneTexture,ee))}X.isBatchedMesh&&(ut.setOptional(F,X,"batchingTexture"),ut.setValue(F,"batchingTexture",X._matricesTexture,ee),ut.setOptional(F,X,"batchingIdTexture"),ut.setValue(F,"batchingIdTexture",X._indirectTexture,ee),ut.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(F,"batchingColorTexture",X._colorsTexture,ee));let Ls=Q.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&D.update(X,Q,Pn),(Ps||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,ut.setValue(F,"receiveShadow",X.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&U.environment!==null&&(Rt.envMapIntensity.value=U.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=M_()),Ps){if(ut.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Uf(Rt,Ii),we&&Z.fog===!0&&be.refreshFogUniforms(Rt,we),be.refreshMaterialUniforms(Rt,Z,te,W,M.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.lightProbeGrid){let gt=Ce.lightProbeGrid;Rt.probesSH.value=gt.texture,Rt.probesMin.value.copy(gt.boundingBox.min),Rt.probesMax.value.copy(gt.boundingBox.max),Rt.probesResolution.value.copy(gt.resolution)}ca.upload(F,xh(Ce),Rt,ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ca.upload(F,xh(Ce),Rt,ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ut.setValue(F,"center",X.center),ut.setValue(F,"modelViewMatrix",X.modelViewMatrix),ut.setValue(F,"normalMatrix",X.normalMatrix),ut.setValue(F,"modelMatrix",X.matrixWorld),Z.uniformsGroups!==void 0){let gt=Z.uniformsGroups;for(let Ns=0,Pi=gt.length;Ns<Pi;Ns++){let Mh=gt[Ns];ae.update(Mh,Pn),ae.bind(Mh,Pn)}}return Pn}function Uf(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function kf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,U,Q){let Z=J.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),J.get(T.texture).__webglTexture=U,J.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let Q=J.get(T);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Q=0){N=T,j=U,K=Q;let Z=null,X=!1,we=!1;if(T){let Se=J.get(T);if(Se.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),G.copy(T.viewport),ie.copy(T.scissor),le=T.scissorTest,_.viewport(G),_.scissor(ie),_.setScissorTest(le),k=-1;return}else if(Se.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(Se.__hasExternalTextures)ee.rebindTextures(T,J.get(T.texture).__webglTexture,J.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(Se.__boundDepthTexture!==Ye){if(Ye!==null&&J.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let Ue=J.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?Z=Ue[U][Q]:Z=Ue[U],X=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?Z=J.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?Z=Ue[Q]:Z=Ue,G.copy(T.viewport),ie.copy(T.scissor),le=T.scissorTest}else G.copy(Me).multiplyScalar(te).floor(),ie.copy(Xe).multiplyScalar(te).floor(),le=Et;if(Q!==0&&(Z=O),_.bindFramebuffer(F.FRAMEBUFFER,Z)&&_.drawBuffers(T,Z),_.viewport(G),_.scissor(ie),_.setScissorTest(le),X){let Se=J.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,Q)}else if(we){let Se=U;for(let Le=0;Le<T.textures.length;Le++){let Ue=J.get(T.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,Ue.__webglTexture,Q,Se)}}else if(T!==null&&Q!==0){let Se=J.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,Q)}k=-1};function Sh(T){let U=J.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=E.textureFormatReadable(T.format),U.__typeReadable=E.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,Q,Z,X,we,Re,Se=0){if(!(T&&T.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le){_.bindFramebuffer(F.FRAMEBUFFER,Le);try{let Ue=T.textures[Se],Ye=Ue.format,je=Ue.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let Ne=Sh(Ue);if(Ne.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Z&&Q>=0&&Q<=T.height-X&&F.readPixels(U,Q,Z,X,pe.convert(Ye),pe.convert(je),we)}finally{let Ue=N!==null?J.get(N).__webglFramebuffer:null;_.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,U,Q,Z,X,we,Re,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le)if(U>=0&&U<=T.width-Z&&Q>=0&&Q<=T.height-X){_.bindFramebuffer(F.FRAMEBUFFER,Le);let Ue=T.textures[Se],Ye=Ue.format,je=Ue.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let Ne=Sh(Ue);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.bufferData(F.PIXEL_PACK_BUFFER,we.byteLength,F.STREAM_READ),F.readPixels(U,Q,Z,X,pe.convert(Ye),pe.convert(je),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Dt=N!==null?J.get(N).__webglFramebuffer:null;_.bindFramebuffer(F.FRAMEBUFFER,Dt);let yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cd(F,yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,we),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ct),F.deleteSync(yt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,Q=0){let Z=Math.pow(2,-Q),X=Math.floor(T.image.width*Z),we=Math.floor(T.image.height*Z),Re=U!==null?U.x:0,Se=U!==null?U.y:0;ee.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Re,Se,X,we),_.unbindTexture()},this.copyTextureToTexture=function(T,U,Q=null,Z=null,X=0,we=0){let Re,Se,Le,Ue,Ye,je,Ne,ct,Dt,yt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(Q!==null)Re=Q.max.x-Q.min.x,Se=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,Ue=Q.min.x,Ye=Q.min.y,je=Q.isBox3?Q.min.z:0;else{let Rt=Math.pow(2,-X);Re=Math.floor(yt.width*Rt),Se=Math.floor(yt.height*Rt),T.isDataArrayTexture?Le=yt.depth:T.isData3DTexture?Le=Math.floor(yt.depth*Rt):Le=1,Ue=0,Ye=0,je=0}Z!==null?(Ne=Z.x,ct=Z.y,Dt=Z.z):(Ne=0,ct=0,Dt=0);let dt=pe.convert(U.format),Qt=pe.convert(U.type),Ce;U.isData3DTexture?(ee.setTexture3D(U,0),Ce=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ee.setTexture2DArray(U,0),Ce=F.TEXTURE_2D_ARRAY):(ee.setTexture2D(U,0),Ce=F.TEXTURE_2D),_.activeTexture(F.TEXTURE0),_.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),_.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let cn=_.getParameter(F.UNPACK_ROW_LENGTH),at=_.getParameter(F.UNPACK_IMAGE_HEIGHT),Pn=_.getParameter(F.UNPACK_SKIP_PIXELS),Qn=_.getParameter(F.UNPACK_SKIP_ROWS),Ps=_.getParameter(F.UNPACK_SKIP_IMAGES);_.pixelStorei(F.UNPACK_ROW_LENGTH,yt.width),_.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt.height),_.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),_.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),_.pixelStorei(F.UNPACK_SKIP_IMAGES,je);let Ii=T.isDataArrayTexture||T.isData3DTexture,ut=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Rt=J.get(T),Ls=J.get(U),gt=J.get(Rt.__renderTarget),Ns=J.get(Ls.__renderTarget);_.bindFramebuffer(F.READ_FRAMEBUFFER,gt.__webglFramebuffer),_.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let Pi=0;Pi<Le;Pi++)Ii&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,J.get(T).__webglTexture,X,je+Pi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,J.get(U).__webglTexture,we,Dt+Pi)),F.blitFramebuffer(Ue,Ye,Re,Se,Ne,ct,Re,Se,F.DEPTH_BUFFER_BIT,F.NEAREST);_.bindFramebuffer(F.READ_FRAMEBUFFER,null),_.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||J.has(T)){let Rt=J.get(T),Ls=J.get(U);_.bindFramebuffer(F.READ_FRAMEBUFFER,L),_.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let gt=0;gt<Le;gt++)Ii?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,X,je+gt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,X),ut?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ls.__webglTexture,we,Dt+gt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ls.__webglTexture,we),X!==0?F.blitFramebuffer(Ue,Ye,Re,Se,Ne,ct,Re,Se,F.COLOR_BUFFER_BIT,F.NEAREST):ut?F.copyTexSubImage3D(Ce,we,Ne,ct,Dt+gt,Ue,Ye,Re,Se):F.copyTexSubImage2D(Ce,we,Ne,ct,Ue,Ye,Re,Se);_.bindFramebuffer(F.READ_FRAMEBUFFER,null),_.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ut?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ce,we,Ne,ct,Dt,Re,Se,Le,dt,Qt,yt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,we,Ne,ct,Dt,Re,Se,Le,dt,yt.data):F.texSubImage3D(Ce,we,Ne,ct,Dt,Re,Se,Le,dt,Qt,yt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,we,Ne,ct,Re,Se,dt,Qt,yt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,we,Ne,ct,yt.width,yt.height,dt,yt.data):F.texSubImage2D(F.TEXTURE_2D,we,Ne,ct,Re,Se,dt,Qt,yt);_.pixelStorei(F.UNPACK_ROW_LENGTH,cn),_.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at),_.pixelStorei(F.UNPACK_SKIP_PIXELS,Pn),_.pixelStorei(F.UNPACK_SKIP_ROWS,Qn),_.pixelStorei(F.UNPACK_SKIP_IMAGES,Ps),we===0&&U.generateMipmaps&&F.generateMipmap(Ce),_.unbindTexture()},this.initRenderTarget=function(T){J.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),_.unbindTexture()},this.resetState=function(){j=0,K=0,N=null,_.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var an={high:{label:"High",scale:1,minScale:.75,maxDpr:2,surface:5,spots:!0,particles:9e3,glow:2,rays:!0,lens:{res:1,taps:4},stars:7e3,bloom:{strength:.42,radius:.32,threshold:.9,res:1},cells:!0},medium:{label:"Medium",scale:.85,minScale:.7,maxDpr:1.5,surface:3,spots:!0,particles:4e3,glow:1,rays:!1,lens:{res:.75,taps:1},stars:4e3,bloom:{strength:.35,radius:.3,threshold:.92,res:.5},cells:!1},low:{label:"Low",scale:.65,minScale:.5,maxDpr:1,surface:1,spots:!1,particles:1500,glow:1,rays:!1,lens:{res:.5,taps:1},stars:1600,bloom:null,cells:!1}},Fl=["low","medium","high"],js={frames:90,fast:18.5,keepHigh:19.5,slow:34,timeout:6e3},gr={fps:30,seconds:4,step:.1};function op(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}function lp(n){let e=new Dl({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});return e.toneMapping=vi,e.toneMappingExposure=1,e.outputColorSpace=hn,e.setClearColor(66055,1),e}var ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var An=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},w_=new bs(-1,1,1,-1,0,1),Iu=class extends Ot{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},T_=new Iu,Qs=class{constructor(e){this._mesh=new ht(T_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,w_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var da=class extends An{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof it?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ms.clone(e.uniforms),this.material=new it({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qs(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vr=class extends An{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},Ol=class extends An{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Bl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let s=e.getSize(new ze);this._width=s.width,this._height=s.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new da(ha),this.copyPass.material.blending=Nn,this.timer=new Ka}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),s=!1;for(let i=0,a=this.passes.length;i<a;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),r.needsSwap){if(s){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}vr!==void 0&&(r instanceof vr?s=!0:r instanceof Ol&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zl=class extends An{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ke}render(e,t,s){let i=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var cp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var pa=class n extends An{constructor(e,t=1,s,i){super(),this.strength=t,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(a,r,{type:Bt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Tt(a,r,{type:Bt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Tt(a,r,{type:Bt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}let l=cp;this.highPassUniforms=Ms.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new it({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ze(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ms.clone(ha.uniforms),this.blendMaterial=new it({uniforms:this.copyUniforms,vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,premultipliedAlpha:!0,blending:qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new _s,this._fsQuad=new Qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new ze(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],s=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(s*s))/s);let i=[],a=[];for(let r=1;r<e;r+=2){let l=t[r],o=r+1<e?t[r+1]:0,c=l+o;i.push((r*l+(r+1)*o)/c),a.push(c)}return new it({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new it({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};pa.BlurDirectionX=new ze(1,0);pa.BlurDirectionY=new ze(0,1);var yr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Vl=class extends An{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ms.clone(yr.uniforms),this.material=new ta({name:yr.name,uniforms:this.uniforms,vertexShader:yr.vertexShader,fragmentShader:yr.fragmentShader}),this._fsQuad=new Qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===er?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ir?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _r=`
  float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0, n = 0.0; for (int i = 0; i < OCTAVES; i++){ s += a * noise3(p); n += a; p = p * 2.03 + 19.1; a *= 0.5; } return s / n; }
`;function A_(n){let e=new Float32Array(n*3),t=new Float32Array(n),s=new Float32Array(n*3),i=12345,a=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let c=0;c<n;c++){let h=a()*2-1,d=a()*Math.PI*2,u=Math.sqrt(1-h*h);e[c*3]=u*Math.cos(d)*9e3,e[c*3+1]=h*9e3,e[c*3+2]=u*Math.sin(d)*9e3;let p=a();t[c]=.9+2.6*p*p*p+(a()<.006?2.2:0);let g=a(),x=g<.12?[.7,.8,1]:g<.3?[1,.78,.55]:g<.55?[1,.93,.82]:[.93,.95,1],m=.85+.15*a();s[c*3]=x[0]*m,s[c*3+1]=x[1]*m,s[c*3+2]=x[2]*m}let r=new Ot;r.setAttribute("position",new It(e,3)),r.setAttribute("aSize",new It(t,1)),r.setAttribute("aTint",new It(s,3));let l=new it({uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a, a); }`,blending:qn,depthWrite:!1,transparent:!0}),o=new Qi(r,l);return o.frustumCulled=!1,o.renderOrder=-3,o}var E_=`
  uniform vec3 uBand; uniform float uGain; varying vec3 vDir;
  ${_r}
  void main(){
    vec3 d = normalize(vDir);
    float b = dot(d, uBand);
    float band = exp(-b * b * 9.0);
    #ifdef SKY_PLAIN
      // Low: a smooth band, no noise, so the sky costs almost nothing
      float n = 0.5, dust = 0.0;
    #else
      float n = fbm(d * 4.0 + 3.1);
      #if OCTAVES > 2
        n = mix(n, fbm(d * 14.0), 0.4);
      #endif
      float dust = smoothstep(0.42, 0.6, fbm(d * 7.0 + 11.0)) * exp(-b * b * 60.0);
    #endif
    vec3 col = uGain * vec3(0.009, 0.008, 0.012) * band * (0.4 + 1.2 * n) * (1.0 - 0.8 * dust) + vec3(0.0006, 0.0008, 0.0016);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }`,Pu=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,C_=`
  float worley(vec3 p){ vec3 i = floor(p), f = fract(p); float d = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 g = vec3(float(x), float(y), float(z));
      vec3 o = vec3(hash3(i + g), hash3(i + g + 17.13), hash3(i + g + 31.71));
      vec3 r = g + o - f; d = min(d, dot(r, r));
    }
    return sqrt(d); }
`,Lu=`
  uniform vec3 uColor; uniform float uTime; uniform float uCut; uniform float uBright; uniform float uSpots; uniform float uCells; uniform float uConv;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${_r}
  #ifdef CELLS
  ${C_}
  #endif
  void main(){
    if (uCut > 0.5 && vObj.x > 0.0 && vObj.z > 0.0) discard;
    vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW);
    float mu = max(dot(N, V), 0.0);
    float limb = 0.32 + 0.68 * pow(mu, 0.6);
    float a = uTime * 0.025; float ca = cos(a), sa = sin(a);
    vec3 q = vec3(ca * vObj.x - sa * vObj.z, vObj.y, sa * vObj.x + ca * vObj.z);
    float n = fbm(q * 5.0 + vec3(0.0, uTime * 0.04, 0.0));
    #if OCTAVES > 2
      n = mix(n, fbm(q * 26.0 + uTime * 0.12), 0.55 * (0.35 + 0.65 * uConv));
    #endif
    #ifdef CELLS
      // convection cells: bright rising centres, dark falling lanes; a few huge cells on a supergiant
      vec3 wq = q * uCells + 0.5 * vec3(fbm(q * 2.5 + uTime * 0.02));
      float w = worley(wq + vec3(0.0, uTime * 0.012, uTime * 0.007));
      float gran = 1.0 - smoothstep(0.1, 1.0, w);
      n = mix(n, gran, 0.6 * uConv);
    #endif
    float contrast = mix(0.28, 0.56, uConv);
    vec3 col = pow(uColor, vec3(2.1)) * (1.0 - contrast * 0.5 + contrast * n);
    // the limb is cooler as well as darker
    col *= mix(vec3(1.0, 0.7, 0.48), vec3(1.0), pow(mu, 0.35));
    #ifdef SPOTS
      float s = smoothstep(0.7, 0.78, fbm(q * 5.0 + 31.0)) * uSpots;
      col *= 1.0 - 0.45 * s;
    #endif
    col *= limb * uBright;
    col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.25);
    gl_FragColor = vec4(max(col, 0.0), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,ws=8,R_=`
  uniform float uOuter[${ws}]; uniform vec3 uCol[${ws}]; uniform float uBurn[${ws}]; uniform int uN; uniform float uTime; uniform float uBright;
  varying vec3 vP;
  ${_r}
  void main(){
    float r = length(vP.xy);
    if (r > 1.0) discard;
    vec3 col = vec3(0.0); float edge = 1.0, outer = 1.0, inner = 0.0, burn = 0.0; int k = -1;
    for (int i = 0; i < ${ws}; i++) {
      if (i >= uN) break;
      if (r <= uOuter[i]) { k = i; col = uCol[i]; outer = uOuter[i]; burn = uBurn[i]; }
    }
    for (int i = 0; i < ${ws}; i++) { if (i == k + 1 && i < uN) inner = uOuter[i]; }
    edge = min(abs(r - outer), k >= 0 && inner > 0.0 ? abs(r - inner) : 1.0);
    // inside each layer: hotter toward the centre, with slow convection
    float t = (outer - r) / max(outer - inner, 1e-3);
    float n = fbm(vec3(vP.xy * 9.0, uTime * 0.15));
    float heat = 0.75 + 0.3 * (1.0 - r) + 0.12 * t;
    col *= heat * (0.82 + 0.36 * n);
    // a fusing layer glows: a shell at its base, the core all through, brightest at the centre
    float glow = 0.0;
    if (burn > 0.5) {
      if (inner <= 0.0) glow = 0.9 * exp(-r / max(outer, 1e-3) * 2.2);
      else glow = 0.85 * exp(-(r - inner) / max(0.18 * (outer - inner), 1e-3));
      glow *= 0.85 + 0.3 * fbm(vec3(vP.xy * 18.0, uTime * 0.6));
    }
    col += col * glow * 1.6;
    col *= mix(0.3, 1.0, smoothstep(0.0, 0.01, edge));
    gl_FragColor = vec4(col * uBright, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,up="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",hp=`
  uniform vec3 uColor; uniform float uStrength; uniform float uFall; uniform float uTime; uniform float uRays;
  varying vec2 vUv;
  void main(){
    vec2 p = (vUv - 0.5) * 2.0; float d = length(p);
    float a = exp(-max(d - 0.18, 0.0) * uFall) * smoothstep(1.0, 0.7, d);
    float ang = atan(p.y, p.x);
    a *= 1.0 + uRays * (0.35 * sin(ang * 7.0 + uTime * 0.2) * sin(ang * 3.0 - uTime * 0.13));
    gl_FragColor = vec4(uColor * a * uStrength, 1.0);
  }`,I_=`
  attribute vec3 aDir; attribute float aR; attribute vec3 aCol; attribute float aSize;
  uniform float uRadius; uniform float uPx; varying vec3 vCol;
  void main(){
    vec3 p = aDir * uRadius * aR;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vCol = aCol;
    gl_PointSize = clamp(aSize * uRadius * 0.2 * uPx / max(-mv.z, 0.1), 1.5, 14.0);
    gl_Position = projectionMatrix * mv;
  }`,P_=`
  uniform float uAlpha; varying vec3 vCol;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * uAlpha * 0.7; gl_FragColor = vec4(vCol * a, a); }`;function dp(n,e){let t=e==="nebula"?777:4242,s=()=>(t=t*16807%2147483647)/2147483647,i=new Float32Array(n*3),a=new Float32Array(n),r=new Float32Array(n*3),l=new Float32Array(n),o=new V;for(let u=0;u<n;u++){let p=s()*2-1,g=s()*Math.PI*2,x=Math.sqrt(1-p*p);o.set(x*Math.cos(g),p,x*Math.sin(g));let m;if(e==="nebula"){m=(.75+.55*o.y*o.y)*(.92+.16*s()),s()<.35&&(m*=.55+.35*s());let A=Math.min(1,Math.max(0,(m-.4)/.9));r[u*3]=.35+.65*A,r[u*3+1]=.85-.55*A,r[u*3+2]=.8-.45*A,l[u]=.05+.08*s()}else{m=(.9+.12*(Math.sin(o.x*9+1.3)*Math.sin(o.y*7+.4)*Math.sin(o.z*8+2.1)))*(.94+.12*s());let A=s();r[u*3]=1,r[u*3+1]=.55+.4*A,r[u*3+2]=.3+.5*A*A,l[u]=.05+.1*s()}i[u*3]=o.x,i[u*3+1]=o.y,i[u*3+2]=o.z,a[u]=m}let c=new Ot;c.setAttribute("position",new It(new Float32Array(n*3),3)),c.setAttribute("aDir",new It(i,3)),c.setAttribute("aR",new It(a,1)),c.setAttribute("aCol",new It(r,3)),c.setAttribute("aSize",new It(l,1));let h=new it({uniforms:{uRadius:{value:1},uAlpha:{value:0},uPx:{value:400}},vertexShader:I_,fragmentShader:P_,blending:qn,depthWrite:!1,transparent:!0}),d=new Qi(c,h);return d.frustumCulled=!1,d.visible=!1,d}var L_=`
  uniform float uStretch; varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vec3 p = position * vec3(1.0, uStretch, 1.0); vObj = position; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * (normal * vec3(1.0, 1.0 / uStretch, 1.0))); gl_Position = projectionMatrix * viewMatrix * w; }`,N_=`
  uniform vec3 uIn; uniform vec3 uOut; uniform float uAlpha; uniform float uTime; uniform float uSeed; uniform float uRing;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${_r}
  void main(){
    vec3 V = normalize(cameraPosition - vW);
    float mu = abs(dot(normalize(vN), V));
    float rim = pow(1.0 - mu, 1.6);
    float n = fbm(vObj * 3.2 + uSeed + vec3(0.0, uTime * 0.02, 0.0));
    // ridged noise: thin bright filaments
    #ifdef NO_RIDGE
      float fil = smoothstep(0.35, 0.75, n);
    #else
      float ridge = 1.0 - abs(2.0 * fbm(vObj * 8.0 + uSeed * 1.7) - 1.0);
      float fil = mix(smoothstep(0.35, 0.75, n), pow(ridge, 4.0), 0.3);
    #endif
    // a planetary nebula's brighter waist: a ring around its equator
    float ring = uRing * exp(-pow(vObj.y / 0.22, 2.0)) * 0.9;
    float a = (0.08 + rim * 1.2 + ring) * (0.3 + 0.95 * fil) * uAlpha;
    vec3 col = mix(uIn, uOut, smoothstep(0.15, 0.8, rim + 0.3 * ring));
    gl_FragColor = vec4(col * a, a);
  }`,D_=`
  uniform vec3 uColor; uniform float uBright; uniform float uTime; varying vec3 vN; varying vec3 vW; varying vec3 vObj;
  ${_r}
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    float n = fbm(vObj * 6.0 + vec3(uTime * 0.05, 0.0, 0.0));
    vec3 c = uColor * (0.5 + 0.5 * pow(mu, 0.5)) * (0.85 + 0.3 * n) * uBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,U_=`
  varying vec3 vN; varying vec3 vW;
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    vec3 c = mix(vec3(0.05, 0.10, 0.22), vec3(0.16, 0.32, 0.6), mu);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`,pp="varying vec3 vN; varying vec3 vW; varying vec3 vObj; void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",k_=`
  uniform sampler2D tScene; uniform vec2 uRes; uniform vec2 uCenter; uniform float uDisc; uniform float uThetaE; uniform int uTaps;
  varying vec2 vUv;
  vec3 lensAt(vec2 px){
    vec2 d = px - uCenter; float r = length(d);
    if (r < uDisc) return vec3(0.0);
    vec2 src = uCenter + d * (1.0 - (uThetaE * uThetaE) / (r * r));
    vec3 c = texture2D(tScene, clamp(src / uRes, vec2(0.001), vec2(0.999))).rgb;
    return c * smoothstep(uDisc, uDisc * 1.02, r);
  }
  void main(){
    vec2 px = vUv * uRes;
    vec3 c = lensAt(px);
    if (uTaps > 1) { c += lensAt(px + vec2(0.35, 0.15)); c += lensAt(px + vec2(-0.15, 0.35)); c += lensAt(px + vec2(-0.3, -0.25)); c *= 0.25; }
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,F_={uniforms:{tDiffuse:{value:null},uRes:{value:new ze(1,1)},uCenter:{value:new ze},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform vec2 uCenter; uniform float uDisc; uniform float uThetaE; uniform int uTaps;
    varying vec2 vUv;
    vec3 lensAt(vec2 px){
      vec2 d = px - uCenter; float r = length(d);
      if (r < uDisc) return vec3(0.0);
      vec2 src = uCenter + d * (1.0 - (uThetaE * uThetaE) / (r * r));
      return texture2D(tDiffuse, clamp(src / uRes, vec2(0.001), vec2(0.999))).rgb * smoothstep(uDisc, uDisc * 1.02, r);
    }
    void main(){
      vec2 px = vUv * uRes;
      vec3 c = lensAt(px);
      if (uTaps > 1) { c += lensAt(px + vec2(0.35, 0.15)); c += lensAt(px + vec2(-0.15, 0.35)); c += lensAt(px + vec2(-0.3, -0.25)); c *= 0.25; }
      gl_FragColor = vec4(c, 1.0);
    }`};function fp(n){let e=new ji,t=new nn(40,16/10,.01,4e4),s=null,i=null,a=new V(-Math.SQRT1_2,-.3,-Math.SQRT1_2).normalize(),r=new V().crossVectors(a,new V(.25,1,0)).normalize(),l=new it({uniforms:{uBand:{value:r},uGain:{value:1}},defines:{OCTAVES:3},side:Xt,depthWrite:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:E_}),o=new ht(new $n(12e3,48,24),l);o.renderOrder=-4,o.frustumCulled=!1,e.add(o);let c=new ns;e.add(c);let h={uColor:{value:new ke(1,1,1)},uTime:{value:0},uCut:{value:0},uBright:{value:1.15},uSpots:{value:1},uCells:{value:12},uConv:{value:1}},d=new it({uniforms:h,vertexShader:Pu,fragmentShader:Lu,defines:{OCTAVES:3}}),u=new ht(new $n(1,96,64),d);c.add(u);let p={uOuter:{value:new Array(ws).fill(0)},uCol:{value:Array.from({length:ws},()=>new ke)},uBurn:{value:new Array(ws).fill(0)},uN:{value:0},uTime:{value:0},uBright:{value:1}},g=new it({uniforms:p,side:wn,defines:{OCTAVES:2},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:R_}),x=new Za(1,96,-Math.PI/2,Math.PI),m=new ht(x,g);m.rotation.y=-Math.PI/2;let f=new ht(x,g),A=new ns;A.add(m,f),A.visible=!1,c.add(A);let C=q=>{let Y=new it({uniforms:{uColor:{value:new ke},uStrength:{value:0},uFall:{value:q},uTime:{value:0},uRays:{value:0}},vertexShader:up,fragmentShader:hp,blending:qn,transparent:!0,depthWrite:!1}),re=new ht(new xs(1,1),Y);return re.renderOrder=2,re.visible=!1,e.add(re),re},y=[C(5.5),C(2.2)],b=new it({uniforms:{...h,uCut:{value:0}},vertexShader:Pu,fragmentShader:Lu,defines:{OCTAVES:3}}),M=new ht(new $n(1,64,40),b);M.visible=!1,e.add(M);let S=C(5.5),v={uColor:{value:new ke(1,1,1)},uTime:h.uTime,uCut:{value:0},uBright:{value:1.1},uSpots:{value:.5},uCells:{value:12},uConv:{value:1}},w=new it({uniforms:v,vertexShader:Pu,fragmentShader:Lu,defines:{OCTAVES:2}}),R=new ht(new $n(1,32,20),w);R.visible=!1,e.add(R);let I=C(5.5),P=new V,O=new V,L=null;function z(q,Y,re,be){O.copy(Y).sub(t.position);let ue=O.length(),oe=Math.min(re,ue*.5);O.normalize().multiplyScalar(oe).add(Y),Nt(q,re*be*((ue+oe)/ue),O)}let j=null,K=null,N=(q,Y,re,be,ue)=>{let oe=new it({uniforms:{uIn:{value:new ke(...q)},uOut:{value:new ke(...Y)},uAlpha:{value:0},uTime:{value:0},uSeed:{value:be},uStretch:{value:re},uRing:{value:ue}},vertexShader:L_,fragmentShader:N_,defines:{OCTAVES:3},blending:qn,transparent:!0,depthWrite:!1,side:wn}),Te=new ht(new $n(1,64,48),oe);return Te.visible=!1,Te.renderOrder=3,e.add(Te),Te},k=N([.2,.75,.7],[.95,.25,.3],1.3,3,1),$=N([1,.85,.55],[1,.35,.12],1,11,0),G=[new ke(.85,.92,1),new ke(1,.75,.45)],ie=[new ke(1,.55,.25),new ke(.85,.18,.1)],le={uColor:{value:new ke(.85,.9,1)},uBright:{value:2.2},uTime:{value:0}},Ee=new it({uniforms:le,vertexShader:pp,fragmentShader:D_,defines:{OCTAVES:2}}),Ae=new ht(new $n(1,48,32),Ee);Ae.visible=!1,e.add(Ae);let We=new ht(new xs(1,1),new it({uniforms:{uColor:{value:new ke(.7,.8,1)},uStrength:{value:.8},uFall:{value:4.5},uTime:{value:0},uRays:{value:0}},vertexShader:up,fragmentShader:hp,blending:qn,transparent:!0,depthWrite:!1}));We.visible=!1,We.renderOrder=2,e.add(We);let W=new ht(new $n(1,48,32),new it({vertexShader:pp,fragmentShader:U_}));W.visible=!1,e.add(W);let te=new ht(new Xa(1,1.03,96),new _s({color:9416920,transparent:!0,depthWrite:!1,toneMapped:!1}));te.visible=!1,e.add(te);let me=null,Oe=new it({uniforms:{tScene:{value:null},uRes:{value:new ze(1,1)},uCenter:{value:new ze},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:k_,depthTest:!1,depthWrite:!1}),Me=new ji,Xe=new ht(new xs(2,2),Oe);Xe.frustumCulled=!1,Me.add(Xe);let Et=new bs(-1,1,1,-1,0,1),He=null,Qe=null,rt=null,qe={w:1,h:1,pr:1};function mt(){He&&(He.dispose(),He=null),s.bloom&&(He=new Bl(n),He.addPass(new zl(e,t)),rt=new da(F_),rt.enabled=!1,He.addPass(rt),Qe=new pa(new ze(qe.w*s.bloom.res,qe.h*s.bloom.res),s.bloom.strength,s.bloom.radius,s.bloom.threshold),He.addPass(Qe),He.addPass(new Vl),Ct(qe.w,qe.h,qe.pr))}function Ct(q,Y,re){qe={w:q,h:Y,pr:re},He&&(He.setPixelRatio(re),He.setSize(q,Y),Qe.resolution.set(q*re*s.bloom.res,Y*re*s.bloom.res))}let Ie={kmPerUnit:1,starRadius:1,starVisible:!0,cut:0,layers:[],temp:5772,bright:1,glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0},tt=new V,St=new V;function F(q){s=q,i&&(e.remove(i),i.geometry.dispose(),i.material.dispose()),i=A_(s.stars),e.add(i),l.defines={OCTAVES:Math.min(4,s.surface)},s.surface<=1&&(l.defines.SKY_PLAIN=1),l.needsUpdate=!0,g.defines={OCTAVES:s.surface<=1?1:2},g.needsUpdate=!0,d.defines={OCTAVES:s.surface},s.spots&&(d.defines.SPOTS=1),s.cells&&(d.defines.CELLS=1),d.needsUpdate=!0,b.defines={...d.defines},b.needsUpdate=!0,w.defines={OCTAVES:Math.min(2,s.surface)},s.spots&&(w.defines.SPOTS=1),w.needsUpdate=!0;for(let Y of[j,K])Y&&(e.remove(Y),Y.geometry.dispose(),Y.material.dispose());j=dp(s.particles,"nebula"),e.add(j);for(let Y of[k,$,Ae])Y.material.defines={OCTAVES:Math.max(2,Math.min(4,s.surface-1))},s.surface<=1&&(Y.material.defines.NO_RIDGE=1),Y.material.needsUpdate=!0;K=dp(s.particles,"sn"),e.add(K),me&&(me.dispose(),me=null),mt()}function Nt(q,Y,re){re?q.position.copy(re):q.position.set(0,0,0),q.quaternion.copy(t.quaternion),q.scale.set(Y,Y,Y)}function lt(q,Y,re){Object.assign(Ie,re);let be=Ie.kmPerUnit,ue=Ie.starRadius/be,oe=re.layout||null;L=oe,P.set(1,0,0).applyQuaternion(t.quaternion),c.position.copy(P).multiplyScalar(oe?oe.main:0),c.visible=Ie.starVisible&&ue>1e-4,c.scale.setScalar(Math.max(ue,1e-4)),h.uTime.value=Y,h.uCut.value=Ie.cut>.5?1:0,h.uBright.value=(s.bloom?1:1.12)*Ie.bright,h.uSpots.value=Math.max(0,Math.min(1,(6500-(Ie.temp||6e3))/1500)),h.uConv.value=Math.max(.15,Math.min(1,(12e3-(Ie.temp||6e3))/6e3)),h.uCells.value=Ie.cellScale||12,A.visible=Ie.cut>.5&&c.visible,p.uTime.value=Y,p.uBright.value=Math.max(.4,Ie.bright);let Te=Ie.layers.slice(0,ws);p.uN.value=Te.length,Te.forEach((ce,_e)=>{p.uOuter.value[_e]=ce.outer,p.uCol.value[_e].setRGB(ce.color[0],ce.color[1],ce.color[2]),p.uBurn.value[_e]=ce.role==="core"||ce.role==="shell"?1:0});let Pe=Ie.rgb||[1,1,1];h.uColor.value.setRGB(Pe[0],Pe[1],Pe[2]);let Be=Ie.glow*(c.visible?1:0);if(y.forEach((ce,_e)=>{let nt=Be>.01&&_e<s.glow;if(ce.visible=nt,!nt)return;z(ce,c.position,ue,_e?5.2:2.7);let st=ce.material.uniforms;st.uColor.value.setRGB(Pe[0],Pe[1],Pe[2]),st.uStrength.value=Be*(s.bloom?_e?.07:.45:_e?.3:.8)*Ie.bright,st.uTime.value=Y,st.uRays.value=s.rays?.55:0}),M.visible=!!(oe&&oe.twin!==null)&&c.visible,S.visible=M.visible&&s.glow>1,M.visible){M.position.copy(P).multiplyScalar(oe.twin),M.scale.setScalar(Math.max(ue,1e-4)),M.quaternion.copy(c.quaternion),z(S,M.position,ue,2.7);let ce=S.material.uniforms;ce.uColor.value.setRGB(Pe[0],Pe[1],Pe[2]),ce.uStrength.value=Be*(s.bloom?.45:.8)*Ie.bright,ce.uTime.value=Y,ce.uRays.value=s.rays?.55:0}let D=oe&&oe.sun!==null?oe.sunR:0;if(R.visible=!!(oe&&oe.sun!==null&&oe.sunDraw)&&c.visible,I.visible=R.visible&&s.glow>1,R.visible){R.position.copy(P).multiplyScalar(oe.sun),R.scale.setScalar(Math.max(D,1e-5)),v.uColor.value.setRGB(oe.sunRgb[0],oe.sunRgb[1],oe.sunRgb[2]),v.uBright.value=s.bloom?1:1.12,z(I,R.position,D,2.7);let ce=I.material.uniforms;ce.uColor.value.setRGB(oe.sunRgb[0],oe.sunRgb[1],oe.sunRgb[2]),ce.uStrength.value=s.bloom?.45:.8,ce.uTime.value=Y,ce.uRays.value=0}let de=n.domElement.height/(2*Math.tan(Jn.degToRad(t.fov/2))),ne=Math.max(0,Math.min(1,Ie.snHeat===void 0?.5:Ie.snHeat));$.material.uniforms.uIn.value.copy(ie[0]).lerp(G[0],ne),$.material.uniforms.uOut.value.copy(ie[1]).lerp(G[1],ne);for(let[ce,_e,nt]of[[k,Ie.nebula,Ie.nebulaAlpha],[$,Ie.sn,Ie.snAlpha]])ce.visible=nt>.005,ce.scale.setScalar(Math.max(_e,1e-4)*.97),ce.material.uniforms.uAlpha.value=nt*(ce===k?s.bloom?.42:.75:s.bloom?.55:.7),ce.material.uniforms.uTime.value=Y;for(let[ce,_e,nt]of[[j,Ie.nebula,Ie.nebulaAlpha],[K,Ie.sn,Ie.snAlpha]])ce.visible=nt>.005,ce.material.uniforms.uRadius.value=_e,ce.material.uniforms.uAlpha.value=nt*(ce===j?.45:.8),ce.material.uniforms.uPx.value=de;let pe=Ie.remnantRadius/be;Ae.visible=!!Ie.remnant&&Ie.remnantAlpha>.01,Ae.scale.setScalar(Math.max(pe,1e-5)),le.uBright.value=(Ie.remnant==="ns"?1.5:1.35)*Ie.remnantAlpha,Ie.remnant==="ns"?le.uColor.value.setRGB(.5,.66,1):le.uColor.value.setRGB(.88,.93,1),le.uTime.value=Y;let ve=7/(n.domElement.height/(2*Math.tan(Jn.degToRad(t.fov/2))*t.position.length())),ae=!!Ie.remnant&&Ie.remnantPoint;if(We.visible=Ae.visible||ae,We.visible&&(Nt(We,Math.max(pe*4,ve*n.getPixelRatio()*6)),We.material.uniforms.uStrength.value=.8*Math.max(Ie.remnantAlpha,ae?1:0)),W.visible=Ie.earth,te.visible=Ie.earth,Ie.earth){let ce=Ie.earthRadius/be,_e=Ie.earthOffset/be;W.scale.setScalar(ce),W.position.set(0,0,0),St.set(1,0,0).applyQuaternion(t.quaternion),W.position.copy(St).multiplyScalar(_e),Nt(te,ce*1.04,W.position)}i&&(i.material.uniforms.uScale.value=n.getPixelRatio()),l.uniforms.uGain.value+=((Ie.bh?4:1)-l.uniforms.uGain.value)*Math.min(1,q*2)}function E(q){let Y=t.position.length();return q/2/(Math.tan(Jn.degToRad(t.fov/2))*Y)}function _(q,Y,re){return tt.copy(q).project(t),tt.z>-1&&tt.z<1?{x:(tt.x*.5+.5)*Y,y:(-tt.y*.5+.5)*re}:null}function H(q,Y,re,be=new V){let ue=Ie.starRadius/Ie.kmPerUnit,oe=(Y+re)/2*ue,Te=Jn.degToRad(62-q*19);return be.set(oe*Math.cos(Te),oe*Math.sin(Te),0).add(c.position)}let J=(q=new V)=>q.copy(c.position),ee=(q=new V)=>q.copy(M.position),he=(q=new V)=>q.copy(P).multiplyScalar(L&&L.sun!==null?L.sun:0);function ge(){if(He){if(rt.enabled=!!Ie.bh,Ie.bh){let D=qe.w*qe.pr,de=qe.h*qe.pr;tt.set(0,0,0).project(t);let ne=de/2/(Math.tan(Jn.degToRad(t.fov/2))*t.position.length()),pe=Ie.bhRadius/Ie.kmPerUnit*ne,ve=rt.uniforms;ve.uRes.value.set(D,de),ve.uCenter.value.set((tt.x*.5+.5)*D,(tt.y*.5+.5)*de),ve.uDisc.value=pe,ve.uThetaE.value=pe*1.7,ve.uTaps.value=s.lens.taps}He.render();return}if(!Ie.bh){n.setRenderTarget(null),n.render(e,t);return}let q=n.getDrawingBufferSize(new ze),Y=s.lens.res,re=Math.max(2,Math.round(q.x*Y)),be=Math.max(2,Math.round(q.y*Y));(!me||me.width!==re||me.height!==be)&&(me&&me.dispose(),me=new Tt(re,be,{type:Bt,depthBuffer:!0})),n.setRenderTarget(me),n.render(e,t),n.setRenderTarget(null),tt.set(0,0,0).project(t);let ue=(tt.x*.5+.5)*re,oe=(tt.y*.5+.5)*be,Te=be/2/(Math.tan(Jn.degToRad(t.fov/2))*t.position.length()),Pe=Ie.bhRadius/Ie.kmPerUnit*Te,Be=Oe.uniforms;Be.tScene.value=me.texture,Be.uRes.value.set(re,be),Be.uCenter.value.set(ue,oe),Be.uDisc.value=Pe,Be.uThetaE.value=Pe*1.7,Be.uTaps.value=s.lens.taps,n.render(Me,Et)}return{scene:e,camera:t,setTier:F,update:lt,render:ge,resize:Ct,pixelsPerUnit:E,project:_,layerAnchor:H,starCenter:J,twinCenter:ee,sunCenter:he,get tier(){return s}}}var mp={_about:{what:"The stars of the tool. Every duration and temperature carries its own source and status. The first build had three stars (1, 15 and 25 solar masses); the 5 solar mass star was added later, and on 30 November 2026 a 60 solar mass star took over the black-hole ending, so the 25 solar mass star now ends as a neutron star, as OpenStax Astronomy 2e gives for 10 to 40 solar masses. The 5 and 25 solar mass stars are optional: the completion code needs the 1, 15 and 60 solar mass stars.",added:"radius and surface_temperature of each stage were added during the first build (status to-verify); see REVIEW.md.",optional:'A star with "optional": true can be run like any other but is not needed for the completion code. Remove the flag to make it required.',checked:"Source check of 2026-11-30: a value marked sourced or calculated was checked against the source named in its own source field; a value still marked to-verify carries a note where a search found something but not enough. REVIEW.md, section 1, lists them."},stars:[{id:"m1",label:"1 solar mass",mass_solar:1,like:"a star like the Sun",origin_category:"lowmass",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["pp1","pp2","pp3","ppnet"],core_temperature:{value:15e6,unit:"K",source:"NASA, Sun facts (science.nasa.gov/sun/facts): the core is about 15 million degrees Celsius; OpenStax Astronomy 2e, Table 22.2: core temperature 15,000,000 K; checked 2026-11-30",status:"sourced"},duration:{value:1e10,unit:"years",source:"OpenStax Astronomy 2e, section 22.1: a star of 1 solar mass remains on the main sequence for roughly 10 billion years; NASA, Sun facts: formed 4.6 billion years ago, a little less than halfway through its life; checked 2026-11-30",status:"sourced"},radius:{value:1,unit:"solar radii",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674): radius 6.957 \xD7 10^8 m, effective temperature 5772 K; checked 2026-11-30",status:"sourced"},surface_temperature:{value:5772,unit:"K",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674): radius 6.957 \xD7 10^8 m, effective temperature 5772 K; checked 2026-11-30",status:"sourced"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:1e8,unit:"K",source:"OpenStax Astronomy 2e, section 22.4: helium fusion begins once the core reaches a temperature of 100 million K; checked 2026-11-30",status:"sourced"},duration:{value:1e8,unit:"years",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30",status:"sourced"},note:"The star never gets hot enough to burn carbon.",radius:{value:10,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30",status:"sourced"},surface_temperature:{value:4800,unit:"K",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30. The earlier figure was 4700 K.",status:"sourced"}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.6,unit:"solar masses",source:"typical textbook figure, unchecked",status:"to-verify",note:"Checked 2026-11-30: no source giving 0.6 solar masses was found among the sources consulted."},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m5",label:"5 solar masses",mass_solar:5,like:"a blue-white star",origin_category:"lowmass",optional:!0,stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:27e6,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},duration:{value:1e8,unit:"years",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},radius:{value:3,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},surface_temperature:{value:16e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:13e7,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},duration:{value:2e7,unit:"years",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},note:"Like the Sun, this star never gets hot enough to burn carbon.",radius:{value:40,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},surface_temperature:{value:5e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.9,unit:"solar masses",source:"typical value for the white dwarf left by a star of about 5 solar masses, as remembered during the build; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source found yet for the white dwarf mass left by a star of 5 solar masses."},remnant_radius:{value:6e3,unit:"km",source:"estimated during the build from the Nauenberg (1972) approximation to the white dwarf mass-radius relation, as remembered; to be checked against a table of white dwarf radii",status:"to-verify",note:"Checked 2026-11-30: OpenStax Astronomy 2e (section 23.1) confirms that a heavier white dwarf is smaller, but gives radii only in a graph."},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m15",label:"15 solar masses",mass_solar:15,like:"a blue giant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:35e6,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:11e6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:6,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 4.6 solar radii and a surface temperature of 32,600 K for this stage."},surface_temperature:{value:3e4,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: OpenStax Astronomy 2e, Table 22.1 gives 29,200 K for a B0 main-sequence star of 16 solar masses. Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 4.6 solar radii and a surface temperature of 32,600 K for this stage."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:18e7,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:2e6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:500,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 32 solar radii and a surface temperature of 15,900 K for this stage."},surface_temperature:{value:4e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 32 solar radii and a surface temperature of 15,900 K for this stage."}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:81e7,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30. The earlier figure was 830 million K.",status:"sourced"},duration:{value:2e3,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:16e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:.7,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:19e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:2.6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:33e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:18,unit:"days",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261): acceptable remnant neutron-star masses are about 1.4 solar masses; NICER measured 1.34 and 1.44 solar masses for PSR J0030+0451 (arXiv:1912.05702, 1912.05705); checked 2026-11-30",status:"sourced"},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses end in a supernova explosion that leaves a neutron star; checked 2026-11-30"}},{id:"m25",label:"25 solar masses",mass_solar:25,like:"a blue supergiant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (5 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:7e6,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:8,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage."},surface_temperature:{value:37e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (20 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:5e5,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage."},surface_temperature:{value:3800,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage."}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (80 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:600,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (150 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:1,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (200 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:6,unit:"months",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (350 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:1,unit:"days",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"the typical neutron star mass: Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261), about 1.4 solar masses; checked 2026-11-30",status:"to-verify",note:"A typical figure, as for the 15 solar mass star; a 25 solar mass star may leave a somewhat heavier neutron star."},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses end in a supernova explosion that leaves a neutron star; checked 2026-11-30",note:"Changed on 30 November 2026 from a black hole (a placeholder of 5 solar masses), so the tool agrees with the textbook; the black hole now comes from the 60 solar mass star."},optional:!0},{id:"m60",label:"60 solar masses",mass_solar:60,like:"a very massive blue star",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:382e4,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:9.7,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 4.69, log L/L_sun = 5.69 at the start of hydrogen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:49e3,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 4.69 at the start of hydrogen burning; checked 2026-11-30",status:"sourced"},note:"Near the end of this stage the star swells to about 450 solar radii and cools to about 8,100 K, and strong winds carry off much of its mass.",note_source:"Calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 3.91 and log L/L_sun = 5.90 at the end of hydrogen burning, mass 41.5 solar masses left of 60."},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:352e3,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:.86,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.23, log L/L_sun = 5.74 at the end of helium burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:17e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.23 at the end of helium burning; checked 2026-11-30",status:"sourced"},envelope:"He",remark:"The winds have now blown away all of the star's hydrogen. What is left is a Wolf-Rayet star: a small, very hot star made mostly of helium.",remark_source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: at the end of helium burning the hydrogen-rich envelope is gone (bare helium core, 17.0 solar masses left)."},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:180,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:.61,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.33, log L/L_sun = 5.84 at the end of carbon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:21e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.33 at the end of carbon burning; checked 2026-11-30",status:"sourced"},envelope:"He",note:"The star is now smaller than the Sun, yet it shines about 700,000 times as brightly.",note_source:"Calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log L/L_sun = 5.84 at the end of carbon burning."},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:39,unit:"days",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 0.106 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of neon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of neon burning; checked 2026-11-30",status:"sourced"},envelope:"He"},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:35,unit:"days",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 0.095 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of oxygen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of oxygen burning; checked 2026-11-30",status:"sourced"},envelope:"He"},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:6.4,unit:"hours",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 7.32 \xD7 10^-4 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of silicon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of silicon burning; checked 2026-11-30",status:"sourced"},envelope:"He"}],ending:{event:"core-collapse supernova",remnant:"black hole",remnant_mass:{value:17,unit:"solar masses",source:"the star's whole final mass, 17.0 solar masses, in Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"to-verify",note:"An upper limit: Limongi and Chieffi assume stars above 25 solar masses collapse whole into a black hole. If the star explodes, as the tool shows, the black hole is lighter. The reviewer sets this."},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of more than 40 solar masses end in a supernova explosion that leaves a black hole; checked 2026-11-30",note:"Models differ: Limongi and Chieffi 2018 (arXiv:1805.09640) assume that stars above 25 solar masses collapse whole into a black hole, without a supernova."}}]};var Hl={_about:{what:"Every nuclear equation the tool shows. Terms with 's' are nuclides (symbol, mass number A, atomic number Z, coefficient n); terms with 'p' are particles. 'blank' names the term and the part hidden for the student in the nuclear-equation modes.",particles:{positron:{A:0,Z:1},electron:{A:0,Z:-1},neutrino:{A:0,Z:0},antineutrino:{A:0,Z:0},gamma:{A:0,Z:0}}},reactions:[{id:"pp1",stage:"hydrogen-pp",kind:"fusion",label:"Two protons fuse; one becomes a neutron by positron emission",lhs:[{s:"H",A:1,Z:1,n:2}],rhs:[{s:"H",A:2,Z:1,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:1.442,q_kJ_per_mol:1392e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"pp2",stage:"hydrogen-pp",kind:"fusion",label:"Deuterium captures a proton",lhs:[{s:"H",A:2,Z:1,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"He",A:3,Z:2,n:1},{p:"gamma",n:1}],q_MeV:5.493,q_kJ_per_mol:53e7,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"pp3",stage:"hydrogen-pp",kind:"fusion",label:"Two helium-3 nuclei make helium-4 and return two protons",lhs:[{s:"He",A:3,Z:2,n:2}],rhs:[{s:"He",A:4,Z:2,n:1},{s:"H",A:1,Z:1,n:2}],q_MeV:12.86,q_kJ_per_mol:1241e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"ppnet",stage:"hydrogen-pp",kind:"net",label:"Net result of hydrogen burning",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to 2 x pp1 + 2 x pp2 + pp3. The check script confirms the sum."},{id:"cno1",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-12 captures a proton",lhs:[{s:"C",A:12,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:13,Z:7,n:1},{p:"gamma",n:1}],q_MeV:1.943,q_kJ_per_mol:1875e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno2",stage:"hydrogen-cno",kind:"decay",label:"Nitrogen-13 decays by positron emission",lhs:[{s:"N",A:13,Z:7,n:1}],rhs:[{s:"C",A:13,Z:6,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.22,q_kJ_per_mol:2142e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno3",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-13 captures a proton",lhs:[{s:"C",A:13,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:14,Z:7,n:1},{p:"gamma",n:1}],q_MeV:7.551,q_kJ_per_mol:7285e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"cno4",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-14 captures a proton (the slowest step)",lhs:[{s:"N",A:14,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"O",A:15,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.297,q_kJ_per_mol:704e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno5",stage:"hydrogen-cno",kind:"decay",label:"Oxygen-15 decays by positron emission",lhs:[{s:"O",A:15,Z:8,n:1}],rhs:[{s:"N",A:15,Z:7,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.754,q_kJ_per_mol:2657e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno6",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-15 captures a proton and releases helium-4; carbon-12 is returned",lhs:[{s:"N",A:15,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.965,q_kJ_per_mol:4791e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:1,hide:"symbol"}},{id:"cnonet",stage:"hydrogen-cno",kind:"net",label:"Net result of the CNO cycle: carbon is a catalyst",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to the sum of cno1 to cno6. The check script confirms the sum."},{id:"he1",stage:"helium",kind:"fusion",label:"Two helium-4 nuclei form beryllium-8, which is unstable",lhs:[{s:"He",A:4,Z:2,n:2}],rhs:[{s:"Be",A:8,Z:4,n:1}],q_MeV:-.092,q_kJ_per_mol:-8861e3,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Slightly endothermic: beryllium-8 falls apart again unless a third helium-4 arrives first."},{id:"he2",stage:"helium",kind:"fusion",label:"Beryllium-8 captures a third helium-4",lhs:[{s:"Be",A:8,Z:4,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.367,q_kJ_per_mol:7108e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"henet",stage:"helium",kind:"net",label:"Net result: the triple-alpha process",lhs:[{s:"He",A:4,Z:2,n:3}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.275,q_kJ_per_mol:7019e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to he1 + he2."},{id:"he3",stage:"helium",kind:"fusion",label:"Carbon-12 captures helium-4",lhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.162,q_kJ_per_mol:691e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c1",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make neon-20 and helium-4",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.617,q_kJ_per_mol:4455e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c2",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make sodium-23 and a proton",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Na",A:23,Z:11,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:2.241,q_kJ_per_mol:2162e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"c3",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make magnesium-23 and a neutron",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Mg",A:23,Z:12,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:-2.598,q_kJ_per_mol:-2506e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic branch; optional in the tool."},{id:"ne1",stage:"neon",kind:"photodisintegration",label:"A gamma ray breaks neon-20 into oxygen-16 and helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{p:"gamma",n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:-4.73,q_kJ_per_mol:-4564e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Endothermic. The helium-4 released is captured by another neon-20 (ne2), and the pair together release energy."},{id:"ne2",stage:"neon",kind:"fusion",label:"Neon-20 captures helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Mg",A:24,Z:12,n:1},{p:"gamma",n:1}],q_MeV:9.317,q_kJ_per_mol:8989e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o1",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make silicon-28 and helium-4",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:9.594,q_kJ_per_mol:9257e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"o2",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make phosphorus-31 and a proton",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"P",A:31,Z:15,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:7.678,q_kJ_per_mol:7408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o3",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make sulfur-31 and a neutron",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"S",A:31,Z:16,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:1.497,q_kJ_per_mol:1445e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si1",stage:"silicon",kind:"fusion",label:"Silicon-28 captures helium-4",lhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"S",A:32,Z:16,n:1},{p:"gamma",n:1}],q_MeV:6.948,q_kJ_per_mol:6703e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Simplification: real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The ladder shows the net climb to nickel-56."},{id:"si2",stage:"silicon",kind:"fusion",label:"Sulfur-32 captures helium-4",lhs:[{s:"S",A:32,Z:16,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ar",A:36,Z:18,n:1},{p:"gamma",n:1}],q_MeV:6.641,q_kJ_per_mol:6408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si3",stage:"silicon",kind:"fusion",label:"Argon-36 captures helium-4",lhs:[{s:"Ar",A:36,Z:18,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ca",A:40,Z:20,n:1},{p:"gamma",n:1}],q_MeV:7.04,q_kJ_per_mol:6792e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si4",stage:"silicon",kind:"fusion",label:"Calcium-40 captures helium-4",lhs:[{s:"Ca",A:40,Z:20,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ti",A:44,Z:22,n:1},{p:"gamma",n:1}],q_MeV:5.127,q_kJ_per_mol:4947e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"si5",stage:"silicon",kind:"fusion",label:"Titanium-44 captures helium-4",lhs:[{s:"Ti",A:44,Z:22,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Cr",A:48,Z:24,n:1},{p:"gamma",n:1}],q_MeV:7.698,q_kJ_per_mol:7427e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si6",stage:"silicon",kind:"fusion",label:"Chromium-48 captures helium-4",lhs:[{s:"Cr",A:48,Z:24,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Fe",A:52,Z:26,n:1},{p:"gamma",n:1}],q_MeV:7.935,q_kJ_per_mol:7656e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si7",stage:"silicon",kind:"fusion",label:"Iron-52 captures helium-4",lhs:[{s:"Fe",A:52,Z:26,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ni",A:56,Z:28,n:1},{p:"gamma",n:1}],q_MeV:8,q_kJ_per_mol:7719e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"ec1",stage:"collapse",kind:"electron-capture",label:"Electrons are forced into protons, making neutrons",lhs:[{s:"H",A:1,Z:1,n:1},{p:"electron",n:1}],rhs:[{s:"n",A:1,Z:0,n:1},{p:"neutrino",n:1}],q_MeV:-.782,q_kJ_per_mol:-7549e4,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic for free protons; in the collapsing core the electrons have the energy to do it."},{id:"d1",stage:"supernova",kind:"decay",label:"Nickel-56 decays to cobalt-56 by electron capture",lhs:[{s:"Ni",A:56,Z:28,n:1},{p:"electron",n:1}],rhs:[{s:"Co",A:56,Z:27,n:1},{p:"neutrino",n:1}],q_MeV:2.133,q_kJ_per_mol:2058e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Electron capture is the main channel. The atomic-number bookkeeping is the same as for positron emission. Reviewer to decide which form the tool shows."},{id:"d2",stage:"supernova",kind:"decay",label:"Cobalt-56 decays to iron-56",lhs:[{s:"Co",A:56,Z:27,n:1},{p:"electron",n:1}],rhs:[{s:"Fe",A:56,Z:26,n:1},{p:"neutrino",n:1}],q_MeV:4.567,q_kJ_per_mol:4406e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Mostly electron capture, with a positron-emission branch."},{id:"n1",stage:"beyond-iron",kind:"neutron-capture",label:"Iron-58 captures a neutron",lhs:[{s:"Fe",A:58,Z:26,n:1},{s:"n",A:1,Z:0,n:1}],rhs:[{s:"Fe",A:59,Z:26,n:1},{p:"gamma",n:1}],q_MeV:6.581,q_kJ_per_mol:635e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"n2",stage:"beyond-iron",kind:"decay",label:"Iron-59 decays by beta emission to cobalt-59",lhs:[{s:"Fe",A:59,Z:26,n:1}],rhs:[{s:"Co",A:59,Z:27,n:1},{p:"electron",n:1},{p:"antineutrino",n:1}],q_MeV:1.565,q_kJ_per_mol:151e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}}]};var gp={_about:{what:"Atomic masses in unified atomic mass units (u). Atomic, not nuclear: electrons are included.",source:"periodictable Python package v2.1.0 (NIST isotope mass data)",status:"sourced",u_to_MeV:931.49410372,u_to_MeV_note:"CODATA 2022 (NIST), checked 2026-11-30; was 931.49410242 (CODATA 2018)."},"H-1":{symbol:"H",A:1,Z:1,mass_u:1.0078250319},"H-2":{symbol:"H",A:2,Z:1,mass_u:2.01410177784},"He-3":{symbol:"He",A:3,Z:2,mass_u:3.01602932197},"He-4":{symbol:"He",A:4,Z:2,mass_u:4.00260325413},"Be-8":{symbol:"Be",A:8,Z:4,mass_u:8.0053051},"C-12":{symbol:"C",A:12,Z:6,mass_u:12},"C-13":{symbol:"C",A:13,Z:6,mass_u:13.00335483534},"N-13":{symbol:"N",A:13,Z:7,mass_u:13.00573861},"N-14":{symbol:"N",A:14,Z:7,mass_u:14.00307400425},"N-15":{symbol:"N",A:15,Z:7,mass_u:15.0001088983},"O-15":{symbol:"O",A:15,Z:8,mass_u:15.0030656},"O-16":{symbol:"O",A:16,Z:8,mass_u:15.9949146193},"Ne-20":{symbol:"Ne",A:20,Z:10,mass_u:19.9924401753},"Na-23":{symbol:"Na",A:23,Z:11,mass_u:22.989769282},"Mg-23":{symbol:"Mg",A:23,Z:12,mass_u:22.99412377},"Mg-24":{symbol:"Mg",A:24,Z:12,mass_u:23.985041689},"Si-28":{symbol:"Si",A:28,Z:14,mass_u:27.9769265344},"P-31":{symbol:"P",A:31,Z:15,mass_u:30.9737619977},"S-31":{symbol:"S",A:31,Z:16,mass_u:30.979557},"S-32":{symbol:"S",A:32,Z:16,mass_u:31.9720711735},"Ar-36":{symbol:"Ar",A:36,Z:18,mass_u:35.967545106},"Ca-40":{symbol:"Ca",A:40,Z:20,mass_u:39.962590851},"Ti-44":{symbol:"Ti",A:44,Z:22,mass_u:43.9596899},"Cr-48":{symbol:"Cr",A:48,Z:24,mass_u:47.954029},"Fe-52":{symbol:"Fe",A:52,Z:26,mass_u:51.94811336},"Ni-56":{symbol:"Ni",A:56,Z:28,mass_u:55.9421278},"Co-56":{symbol:"Co",A:56,Z:27,mass_u:55.939838},"Fe-56":{symbol:"Fe",A:56,Z:26,mass_u:55.93493554},"Fe-58":{symbol:"Fe",A:58,Z:26,mass_u:57.9332736},"Fe-59":{symbol:"Fe",A:59,Z:26,mass_u:58.9348735},"Co-59":{symbol:"Co",A:59,Z:27,mass_u:58.9331935},n:{symbol:"n",A:1,Z:0,mass_u:1.00866491606}};var Nu={constants:{speed_of_light:{value:299792458,unit:"m/s",source:"SI definition (exact)",status:"sourced"},gravitational_constant:{value:66743e-15,unit:"m^3 kg^-1 s^-2",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (unchanged from CODATA 2018)",status:"sourced"},solar_mass:{value:198841e25,unit:"kg",source:"IAU 2015 Resolution B3 nominal (GM)_sun = 1.3271244 \xD7 10^20 m^3 s^-2 (arXiv:1510.07674) divided by CODATA 2022 G = 6.67430 \xD7 10^-11 m^3 kg^-1 s^-2, checked 2026-11-30. The earlier value, 1.98847 \xD7 10^30 kg, used the older CODATA 2014 G.",status:"calculated"},solar_radius:{value:695700,unit:"km",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674), checked 2026-11-30: 6.957 \xD7 10^8 m",status:"sourced"},sun_surface_temperature:{value:5772,unit:"K",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674), checked 2026-11-30: effective temperature 5772 K; added during the build",status:"sourced"},earth_radius:{value:6371,unit:"km",source:"NASA Earth Fact Sheet, volumetric mean radius 6371.000 km (nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html), checked 2026-11-30",status:"sourced"},avogadro:{value:602214076e15,unit:"1/mol",source:"SI definition (exact)",status:"sourced"},MeV_to_J:{value:1602176634e-22,unit:"J/MeV",source:"SI definition (exact)",status:"sourced"},u_to_MeV:{value:931.49410372,unit:"MeV/u",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (atomic mass constant energy equivalent in MeV; CODATA 2018 gave 931.49410242)",status:"sourced"},keV_to_K:{value:116e5,unit:"K/keV",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},wien_constant:{value:.002897771955,unit:"m K",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact)",status:"sourced"},hydrogen_fusion_energy:{value:26.73,unit:"MeV per helium-4 nucleus formed",source:"University of Maryland ASTR 406 lecture 6; the check script recomputes it from masses",status:"sourced"},hydrogen_fusion_per_mol_he:{value:2579e6,unit:"kJ/mol of helium-4 formed",source:"calculated from 26.73 MeV",status:"calculated"},hydrogen_fusion_per_g_h:{value:6397e5,unit:"kJ/g of hydrogen fused",source:"calculated from 26.73 MeV and 1.00794 g/mol",status:"calculated"},h2_combustion_molar:{value:285.8,unit:"kJ/mol of H2 burned to liquid water",source:"NIST Chemistry WebBook, water: standard enthalpy of formation of the liquid, -285.830 \xB1 0.040 kJ/mol (CODATA review, Cox, Wagman et al. 1984), checked 2026-11-30",status:"sourced"},h2_combustion_per_g:{value:141.8,unit:"kJ/g of hydrogen burned",source:"calculated from 285.8 kJ/mol",status:"calculated"},fusion_to_combustion_ratio:{value:451e4,unit:"times (per gram of hydrogen)",source:"calculated",status:"calculated"},ni56_half_life:{value:6.1,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},co56_half_life:{value:77,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},low_high_mass_boundary:{value:8,unit:"solar masses (starting mass)",source:"NASA, The Lives, Times, and Deaths of Stars",status:"sourced"},chandrasekhar_limit:{value:1.44,unit:"solar masses",source:"Britannica, Chandrasekhar limit",status:"sourced"},neutron_star_max_core:{value:[2,3],unit:"solar masses (range)",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"The page says a remnant core below two to three solar masses stays a neutron star."},horizon_radius_per_solar_mass:{value:2.953,unit:"km per solar mass",source:"calculated from r_s = 2GM/c^2",status:"calculated"},white_dwarf_radius:{value:7e3,unit:"km",source:"about Earth-size (NASA describes it as roughly Earth-sized); the number itself is unchecked",status:"to-verify",note:"Checked 2026-11-30: OpenStax Astronomy 2e (section 23.1) confirms that a heavier white dwarf is smaller, but gives the radius only in a graph. No numeric source found yet for a white dwarf of 0.6 solar masses."},neutron_star_radius:{value:13,unit:"km",source:"NICER radii of PSR J0030+0451, a neutron star of about 1.4 solar masses: 12.71 km (Riley et al. 2019, ApJL 887, L21; arXiv:1912.05702) and 13.02 km (Miller et al. 2019, ApJL 887, L24; arXiv:1912.05705), each about \xB11.2 km; rounded to 13 km, checked 2026-11-30. The earlier figure was 12 km.",status:"sourced"},tidal_example:{value:[2061e5,2061e-9],unit:"m/s^2 across a 2 m object at the horizon, for 10 and 1e8 solar masses",source:"Newtonian estimate 2GML/r^3, calculated",status:"calculated"},planck_constant:{value:662607015e-42,unit:"J s",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact by the SI definition); added during the build",status:"sourced"},boltzmann_constant:{value:1380649e-29,unit:"J/K",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact by the SI definition); added during the build",status:"sourced"},hydrogen_molar_mass:{value:1.00794,unit:"g/mol",source:"standard atomic weight of hydrogen as printed in general chemistry textbooks (the value tools/check.py uses); added during the build",status:"to-verify",note:"Checked 2026-11-30: 1.00794 lies inside the CIAAW standard atomic weight interval for hydrogen, [1.00784, 1.00811], in force since 2009 (ciaaw.org/hydrogen.htm). Most current textbooks print the conventional value 1.008; the owner may prefer it (DECISIONS.md)."},h2_molar_mass:{value:2.01588,unit:"g/mol",source:"calculated as 2 \xD7 hydrogen_molar_mass; added during the build",status:"calculated"},days_per_year:{value:365.25,unit:"days per year",source:"Julian year (IAU definition); added during the build",status:"to-verify",note:"The Julian year is defined as 365.25 days. The IAU page on units could not be fetched on 2026-11-30 (404), so the definition is not yet cited from a page."},days_per_month:{value:30.4375,unit:"days per month",source:"calculated as days_per_year / 12; added during the build",status:"calculated"},visible_range:{value:[380,750],unit:"nm (range)",source:"range of visible light as printed in general chemistry textbooks; added during the build",status:"to-verify",note:"Checked 2026-11-30: OpenStax Chemistry 2e (section 6.1) shows the visible range only in a figure, not in the text. Still to be checked."},display_rgb_wavelengths:{value:[610,550,465],unit:"nm (red, green, blue)",source:"rendering choice made during the build: the star's on-screen color is its blackbody brightness at these three wavelengths. Not a measurement.",status:"draft"}},spectral_lines:{_about:{value:null,unit:"nm",source:"NIST Atomic Spectra Database, observed air wavelengths, checked 2026-11-30: H I 656.279, 486.135, 434.047 and 410.173 nm; Na I 588.995 and 589.592 nm; Ca II 393.366 and 396.847 nm; Mg I 518.360 nm (b1). Each value here rounds to these at 0.1 nm.",status:"sourced"},lines:[{element:"H",name:"H-alpha",nm:656.3},{element:"H",name:"H-beta",nm:486.1},{element:"H",name:"H-gamma",nm:434},{element:"H",name:"H-delta",nm:410.2},{element:"Na",name:"Na D2",nm:589},{element:"Na",name:"Na D1",nm:589.6},{element:"Ca",name:"Ca II K",nm:393.4},{element:"Ca",name:"Ca II H",nm:396.8},{element:"Mg",name:"Mg b",nm:518.4}]}};var vp={elements:[{Z:1,symbol:"H",name:"Hydrogen"},{Z:2,symbol:"He",name:"Helium"},{Z:3,symbol:"Li",name:"Lithium"},{Z:4,symbol:"Be",name:"Beryllium"},{Z:5,symbol:"B",name:"Boron"},{Z:6,symbol:"C",name:"Carbon"},{Z:7,symbol:"N",name:"Nitrogen"},{Z:8,symbol:"O",name:"Oxygen"},{Z:9,symbol:"F",name:"Fluorine"},{Z:10,symbol:"Ne",name:"Neon"},{Z:11,symbol:"Na",name:"Sodium"},{Z:12,symbol:"Mg",name:"Magnesium"},{Z:13,symbol:"Al",name:"Aluminum"},{Z:14,symbol:"Si",name:"Silicon"},{Z:15,symbol:"P",name:"Phosphorus"},{Z:16,symbol:"S",name:"Sulfur"},{Z:17,symbol:"Cl",name:"Chlorine"},{Z:18,symbol:"Ar",name:"Argon"},{Z:19,symbol:"K",name:"Potassium"},{Z:20,symbol:"Ca",name:"Calcium"},{Z:21,symbol:"Sc",name:"Scandium"},{Z:22,symbol:"Ti",name:"Titanium"},{Z:23,symbol:"V",name:"Vanadium"},{Z:24,symbol:"Cr",name:"Chromium"},{Z:25,symbol:"Mn",name:"Manganese"},{Z:26,symbol:"Fe",name:"Iron"},{Z:27,symbol:"Co",name:"Cobalt"},{Z:28,symbol:"Ni",name:"Nickel"},{Z:29,symbol:"Cu",name:"Copper"},{Z:30,symbol:"Zn",name:"Zinc"},{Z:31,symbol:"Ga",name:"Gallium"},{Z:32,symbol:"Ge",name:"Germanium"},{Z:33,symbol:"As",name:"Arsenic"},{Z:34,symbol:"Se",name:"Selenium"},{Z:35,symbol:"Br",name:"Bromine"},{Z:36,symbol:"Kr",name:"Krypton"},{Z:37,symbol:"Rb",name:"Rubidium"},{Z:38,symbol:"Sr",name:"Strontium"},{Z:39,symbol:"Y",name:"Yttrium"},{Z:40,symbol:"Zr",name:"Zirconium"},{Z:41,symbol:"Nb",name:"Niobium"},{Z:42,symbol:"Mo",name:"Molybdenum"},{Z:43,symbol:"Tc",name:"Technetium"},{Z:44,symbol:"Ru",name:"Ruthenium"},{Z:45,symbol:"Rh",name:"Rhodium"},{Z:46,symbol:"Pd",name:"Palladium"},{Z:47,symbol:"Ag",name:"Silver"},{Z:48,symbol:"Cd",name:"Cadmium"},{Z:49,symbol:"In",name:"Indium"},{Z:50,symbol:"Sn",name:"Tin"},{Z:51,symbol:"Sb",name:"Antimony"},{Z:52,symbol:"Te",name:"Tellurium"},{Z:53,symbol:"I",name:"Iodine"},{Z:54,symbol:"Xe",name:"Xenon"},{Z:55,symbol:"Cs",name:"Cesium"},{Z:56,symbol:"Ba",name:"Barium"},{Z:57,symbol:"La",name:"Lanthanum"},{Z:58,symbol:"Ce",name:"Cerium"},{Z:59,symbol:"Pr",name:"Praseodymium"},{Z:60,symbol:"Nd",name:"Neodymium"},{Z:61,symbol:"Pm",name:"Promethium"},{Z:62,symbol:"Sm",name:"Samarium"},{Z:63,symbol:"Eu",name:"Europium"},{Z:64,symbol:"Gd",name:"Gadolinium"},{Z:65,symbol:"Tb",name:"Terbium"},{Z:66,symbol:"Dy",name:"Dysprosium"},{Z:67,symbol:"Ho",name:"Holmium"},{Z:68,symbol:"Er",name:"Erbium"},{Z:69,symbol:"Tm",name:"Thulium"},{Z:70,symbol:"Yb",name:"Ytterbium"},{Z:71,symbol:"Lu",name:"Lutetium"},{Z:72,symbol:"Hf",name:"Hafnium"},{Z:73,symbol:"Ta",name:"Tantalum"},{Z:74,symbol:"W",name:"Tungsten"},{Z:75,symbol:"Re",name:"Rhenium"},{Z:76,symbol:"Os",name:"Osmium"},{Z:77,symbol:"Ir",name:"Iridium"},{Z:78,symbol:"Pt",name:"Platinum"},{Z:79,symbol:"Au",name:"Gold"},{Z:80,symbol:"Hg",name:"Mercury"},{Z:81,symbol:"Tl",name:"Thallium"},{Z:82,symbol:"Pb",name:"Lead"},{Z:83,symbol:"Bi",name:"Bismuth"},{Z:84,symbol:"Po",name:"Polonium"},{Z:85,symbol:"At",name:"Astatine"},{Z:86,symbol:"Rn",name:"Radon"},{Z:87,symbol:"Fr",name:"Francium"},{Z:88,symbol:"Ra",name:"Radium"},{Z:89,symbol:"Ac",name:"Actinium"},{Z:90,symbol:"Th",name:"Thorium"},{Z:91,symbol:"Pa",name:"Protactinium"},{Z:92,symbol:"U",name:"Uranium"},{Z:93,symbol:"Np",name:"Neptunium"},{Z:94,symbol:"Pu",name:"Plutonium"},{Z:95,symbol:"Am",name:"Americium"},{Z:96,symbol:"Cm",name:"Curium"},{Z:97,symbol:"Bk",name:"Berkelium"},{Z:98,symbol:"Cf",name:"Californium"},{Z:99,symbol:"Es",name:"Einsteinium"},{Z:100,symbol:"Fm",name:"Fermium"},{Z:101,symbol:"Md",name:"Mendelevium"},{Z:102,symbol:"No",name:"Nobelium"},{Z:103,symbol:"Lr",name:"Lawrencium"},{Z:104,symbol:"Rf",name:"Rutherfordium"},{Z:105,symbol:"Db",name:"Dubnium"},{Z:106,symbol:"Sg",name:"Seaborgium"},{Z:107,symbol:"Bh",name:"Bohrium"},{Z:108,symbol:"Hs",name:"Hassium"},{Z:109,symbol:"Mt",name:"Meitnerium"},{Z:110,symbol:"Ds",name:"Darmstadtium"},{Z:111,symbol:"Rg",name:"Roentgenium"},{Z:112,symbol:"Cn",name:"Copernicium"},{Z:113,symbol:"Nh",name:"Nihonium"},{Z:114,symbol:"Fl",name:"Flerovium"},{Z:115,symbol:"Mc",name:"Moscovium"},{Z:116,symbol:"Lv",name:"Livermorium"},{Z:117,symbol:"Ts",name:"Tennessine"},{Z:118,symbol:"Og",name:"Oganesson"}]};var yp={_about:{status:"sourced",what:"Cosmic source or sources of each element, the largest share first, with the share of each as measured from the chart.",source:"Transcribed on 30 November 2026 from Jennifer Johnson's chart The Origin of the Solar System Elements, in her post Origin of the Elements in the Solar System, SDSS blog, 9 January 2017 (blog.sdss.org/2017/01/09/origin-of-the-elements-in-the-solar-system/), full-size image of 3000 x 2100 pixels. The chart shows each source's approximate share as the area of its color in the element's cell; each share here is that measured area (tools/measure-origin-chart.py). Elements 93 to 118 are not on the chart.",license:"CC BY-SA 4.0 (this folder only); see LICENSE and CREDITS.md here.",accept_share:.25,accept_note:"In the Elements mode's closing questions, the main source is always right, and so is any other source with at least this share of the element. A source with a smaller share is listed but not accepted as the answer.",label_note:"In the comments on the post, Johnson writes that the color for merging neutron stars would most correctly be labeled r-process, since the site of the r-process is still debated; the chart labels it merging neutron stars, and so does the tool.",letter_share:.05,letter_note:"In the periodic table, a cell's letters mark each source with at least this share of the element; the element's card lists every source with its approximate share."},categories:{bigbang:"Big Bang fusion",cosmicray:"Cosmic ray fission",lowmass:"Dying low-mass stars",massive:"Exploding massive stars",whitedwarf:"Exploding white dwarfs",merger:"Merging neutron stars",none:"No stable isotopes (made by radioactive decay or in the laboratory)"},elements:[{Z:1,symbol:"H",sources:["bigbang"],shares:{bigbang:1}},{Z:2,symbol:"He",sources:["bigbang","lowmass","massive"],shares:{bigbang:.902,lowmass:.049,massive:.048}},{Z:3,symbol:"Li",sources:["lowmass","cosmicray","bigbang"],shares:{lowmass:.755,cosmicray:.148,bigbang:.097}},{Z:4,symbol:"Be",sources:["cosmicray"],shares:{cosmicray:1}},{Z:5,symbol:"B",sources:["cosmicray"],shares:{cosmicray:1}},{Z:6,symbol:"C",sources:["lowmass","massive"],shares:{lowmass:.769,massive:.231}},{Z:7,symbol:"N",sources:["lowmass","massive"],shares:{lowmass:.735,massive:.265}},{Z:8,symbol:"O",sources:["massive"],shares:{massive:1}},{Z:9,symbol:"F",sources:["massive"],shares:{massive:1}},{Z:10,symbol:"Ne",sources:["massive"],shares:{massive:1}},{Z:11,symbol:"Na",sources:["massive"],shares:{massive:1}},{Z:12,symbol:"Mg",sources:["massive","whitedwarf"],shares:{massive:.995,whitedwarf:.005}},{Z:13,symbol:"Al",sources:["massive","whitedwarf"],shares:{massive:.997,whitedwarf:.003}},{Z:14,symbol:"Si",sources:["massive","whitedwarf"],shares:{massive:.708,whitedwarf:.292}},{Z:15,symbol:"P",sources:["massive","whitedwarf"],shares:{massive:.975,whitedwarf:.025}},{Z:16,symbol:"S",sources:["massive","whitedwarf"],shares:{massive:.576,whitedwarf:.424}},{Z:17,symbol:"Cl",sources:["massive","whitedwarf"],shares:{massive:.843,whitedwarf:.157}},{Z:18,symbol:"Ar",sources:["massive","whitedwarf"],shares:{massive:.562,whitedwarf:.438}},{Z:19,symbol:"K",sources:["massive","whitedwarf"],shares:{massive:.824,whitedwarf:.176}},{Z:20,symbol:"Ca",sources:["massive","whitedwarf"],shares:{massive:.509,whitedwarf:.491},note:"About equal shares on the chart (exploding massive stars 51%, exploding white dwarfs 49% by area), so the order of the first two is uncertain."},{Z:21,symbol:"Sc",sources:["massive","whitedwarf"],shares:{massive:.813,whitedwarf:.187}},{Z:22,symbol:"Ti",sources:["whitedwarf","massive"],shares:{whitedwarf:.67,massive:.33}},{Z:23,symbol:"V",sources:["whitedwarf","massive"],shares:{whitedwarf:.76,massive:.24}},{Z:24,symbol:"Cr",sources:["whitedwarf","massive"],shares:{whitedwarf:.788,massive:.212}},{Z:25,symbol:"Mn",sources:["whitedwarf","massive"],shares:{whitedwarf:.831,massive:.169}},{Z:26,symbol:"Fe",sources:["whitedwarf","massive"],shares:{whitedwarf:.673,massive:.327}},{Z:27,symbol:"Co",sources:["whitedwarf","massive"],shares:{whitedwarf:.698,massive:.302}},{Z:28,symbol:"Ni",sources:["whitedwarf","massive"],shares:{whitedwarf:.719,massive:.281}},{Z:29,symbol:"Cu",sources:["whitedwarf","massive"],shares:{whitedwarf:.561,massive:.439}},{Z:30,symbol:"Zn",sources:["whitedwarf","massive"],shares:{whitedwarf:.55,massive:.45}},{Z:31,symbol:"Ga",sources:["massive"],shares:{massive:1}},{Z:32,symbol:"Ge",sources:["massive"],shares:{massive:1}},{Z:33,symbol:"As",sources:["massive"],shares:{massive:1}},{Z:34,symbol:"Se",sources:["massive"],shares:{massive:1}},{Z:35,symbol:"Br",sources:["massive"],shares:{massive:1}},{Z:36,symbol:"Kr",sources:["massive"],shares:{massive:1}},{Z:37,symbol:"Rb",sources:["massive"],shares:{massive:1}},{Z:38,symbol:"Sr",sources:["lowmass","massive"],shares:{lowmass:.909,massive:.091}},{Z:39,symbol:"Y",sources:["lowmass","massive"],shares:{lowmass:.935,massive:.065}},{Z:40,symbol:"Zr",sources:["lowmass","massive"],shares:{lowmass:.821,massive:.179}},{Z:41,symbol:"Nb",sources:["lowmass","merger"],shares:{lowmass:.881,merger:.119}},{Z:42,symbol:"Mo",sources:["lowmass","merger"],shares:{lowmass:.646,merger:.354}},{Z:43,symbol:"Tc",sources:["none"],shares:{none:1}},{Z:44,symbol:"Ru",sources:["merger","lowmass"],shares:{merger:.669,lowmass:.331}},{Z:45,symbol:"Rh",sources:["merger","lowmass"],shares:{merger:.86,lowmass:.14}},{Z:46,symbol:"Pd",sources:["merger","lowmass"],shares:{merger:.562,lowmass:.438}},{Z:47,symbol:"Ag",sources:["merger","lowmass"],shares:{merger:.811,lowmass:.189}},{Z:48,symbol:"Cd",sources:["lowmass","merger"],shares:{lowmass:.522,merger:.478},note:"About equal shares on the chart (dying low-mass stars 52%, merging neutron stars 48% by area), so the order of the first two is uncertain."},{Z:49,symbol:"In",sources:["merger","lowmass"],shares:{merger:.642,lowmass:.358}},{Z:50,symbol:"Sn",sources:["lowmass","merger"],shares:{lowmass:.728,merger:.272}},{Z:51,symbol:"Sb",sources:["merger","lowmass"],shares:{merger:.739,lowmass:.261}},{Z:52,symbol:"Te",sources:["lowmass","merger"],shares:{lowmass:.58,merger:.42}},{Z:53,symbol:"I",sources:["merger","lowmass"],shares:{merger:.964,lowmass:.036}},{Z:54,symbol:"Xe",sources:["merger","lowmass"],shares:{merger:.837,lowmass:.163}},{Z:55,symbol:"Cs",sources:["merger","lowmass"],shares:{merger:.84,lowmass:.16}},{Z:56,symbol:"Ba",sources:["lowmass","merger"],shares:{lowmass:.843,merger:.157}},{Z:57,symbol:"La",sources:["lowmass","merger"],shares:{lowmass:.606,merger:.394}},{Z:58,symbol:"Ce",sources:["lowmass","merger"],shares:{lowmass:.77,merger:.23}},{Z:59,symbol:"Pr",sources:["merger","lowmass"],shares:{merger:.507,lowmass:.493},note:"About equal shares on the chart (merging neutron stars 51%, dying low-mass stars 49% by area), so the order of the first two is uncertain."},{Z:60,symbol:"Nd",sources:["lowmass","merger"],shares:{lowmass:.601,merger:.399}},{Z:61,symbol:"Pm",sources:["none"],shares:{none:1}},{Z:62,symbol:"Sm",sources:["merger","lowmass"],shares:{merger:.714,lowmass:.286}},{Z:63,symbol:"Eu",sources:["merger","lowmass"],shares:{merger:.944,lowmass:.056}},{Z:64,symbol:"Gd",sources:["merger","lowmass"],shares:{merger:.838,lowmass:.162}},{Z:65,symbol:"Tb",sources:["merger","lowmass"],shares:{merger:.926,lowmass:.074}},{Z:66,symbol:"Dy",sources:["merger","lowmass"],shares:{merger:.847,lowmass:.153}},{Z:67,symbol:"Ho",sources:["merger","lowmass"],shares:{merger:.921,lowmass:.079}},{Z:68,symbol:"Er",sources:["merger","lowmass"],shares:{merger:.827,lowmass:.173}},{Z:69,symbol:"Tm",sources:["merger","lowmass"],shares:{merger:.862,lowmass:.138}},{Z:70,symbol:"Yb",sources:["merger","lowmass"],shares:{merger:.7,lowmass:.3}},{Z:71,symbol:"Lu",sources:["merger","lowmass"],shares:{merger:.804,lowmass:.196}},{Z:72,symbol:"Hf",sources:["lowmass","merger"],shares:{lowmass:.558,merger:.442}},{Z:73,symbol:"Ta",sources:["merger","lowmass"],shares:{merger:.575,lowmass:.425}},{Z:74,symbol:"W",sources:["lowmass","merger"],shares:{lowmass:.549,merger:.451},note:"About equal shares on the chart (dying low-mass stars 55%, merging neutron stars 45% by area), so the order of the first two is uncertain."},{Z:75,symbol:"Re",sources:["merger","lowmass"],shares:{merger:.9,lowmass:.1}},{Z:76,symbol:"Os",sources:["merger","lowmass"],shares:{merger:.913,lowmass:.087}},{Z:77,symbol:"Ir",sources:["merger","lowmass"],shares:{merger:.992,lowmass:.008}},{Z:78,symbol:"Pt",sources:["merger","lowmass"],shares:{merger:.957,lowmass:.043}},{Z:79,symbol:"Au",sources:["merger","lowmass"],shares:{merger:.931,lowmass:.069}},{Z:80,symbol:"Hg",sources:["lowmass","merger"],shares:{lowmass:.636,merger:.364}},{Z:81,symbol:"Tl",sources:["lowmass","merger"],shares:{lowmass:.78,merger:.22}},{Z:82,symbol:"Pb",sources:["lowmass","merger"],shares:{lowmass:.493,merger:.507},note:"The chart splits the cell about evenly (merging neutron stars 51%, dying low-mass stars 49% by area); the post's text says dying low-mass stars make most of the lead in the solar system, so they are listed first."},{Z:83,symbol:"Bi",sources:["merger","lowmass"],shares:{merger:.998,lowmass:.002}},{Z:84,symbol:"Po",sources:["merger"],shares:{merger:1}},{Z:85,symbol:"At",sources:["merger"],shares:{merger:1}},{Z:86,symbol:"Rn",sources:["merger"],shares:{merger:1}},{Z:87,symbol:"Fr",sources:["merger"],shares:{merger:1}},{Z:88,symbol:"Ra",sources:["merger"],shares:{merger:1}},{Z:89,symbol:"Ac",sources:["merger"],shares:{merger:1}},{Z:90,symbol:"Th",sources:["merger"],shares:{merger:1}},{Z:91,symbol:"Pa",sources:["merger"],shares:{merger:1}},{Z:92,symbol:"U",sources:["merger"],shares:{merger:1}},{Z:93,symbol:"Np",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:94,symbol:"Pu",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:95,symbol:"Am",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:96,symbol:"Cm",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:97,symbol:"Bk",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:98,symbol:"Cf",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:99,symbol:"Es",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:100,symbol:"Fm",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:101,symbol:"Md",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:102,symbol:"No",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:103,symbol:"Lr",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:104,symbol:"Rf",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:105,symbol:"Db",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:106,symbol:"Sg",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:107,symbol:"Bh",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:108,symbol:"Hs",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:109,symbol:"Mt",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:110,symbol:"Ds",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:111,symbol:"Rg",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:112,symbol:"Cn",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:113,symbol:"Nh",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:114,symbol:"Fl",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:115,symbol:"Mc",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:116,symbol:"Lv",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:117,symbol:"Ts",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:118,symbol:"Og",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."}]};var _p={title:"Star to Black Hole",title_note:"Working title. Change it here only; nothing else in the repository spells it out.",modes:{elements:{label:"Elements",for:"Introductory chemistry: the periodic table",extra_credit_points:3,code_prefix:"BE",code_secret:"K1oE8E3vCARzFefNm9m9SadY"},nuclear:{label:"Nuclear equations",for:"Introductory chemistry: nuclear chemistry",extra_credit_points:3,code_prefix:"BN",code_secret:"A9davwtRhmTABaUvkrBLymnv"},genchem:{label:"Energy and light",for:"General Chemistry I",extra_credit_points:6,code_prefix:"BG",code_secret:"uSFXXxprJBqUgf4wgTZ7tEMj"}},extra_credit_note:"Owner's first figure is 6 points for the whole tool, possibly more later. Split here as 3 + 3 for the two introductory visits and 6 for General Chemistry I. The owner confirms or changes these numbers.",features:{completion_code:!0,code_registered:!1,code_note:"Same scheme as the owner's other games. The three prefixes and secrets are new and are not yet in the instructor's private checker; set code_registered to true once they are."},prelab_minutes:15,minutes_per_star:15,minutes_note:"minutes_per_star is an estimate written during the build for the pre-lab's 'Before you start' (about 30 equations and questions per massive star). The owner adjusts it."};var xp={_about:{status:"draft",source:"Written during the first build from the ideas in HANDOFF.md and the other data files. Not yet read by the owner or the physics reviewer.",what:"Every sentence of science text the tool shows: captions, cards, feedback, questions, the 3D-view description and the About box. Words in braces are filled in by the tool from the other data files (a value and its unit, or a name). Formulas are TeX for KaTeX and take no tokens."},stages:{hydrogen:{name:"Hydrogen burning",short:"Hydrogen",remark:"This is by far the longest stage of the star's life."},helium:{name:"Helium burning",short:"Helium",remark:"With no hydrogen left in the core, the core shrinks and heats until helium can fuse. The outer layers swell and cool: the star becomes a giant."},carbon:{name:"Carbon burning",short:"Carbon",remark:"From here on each stage is shorter than the one before, by a wide margin."},neon:{name:"Neon burning",short:"Neon",remark:"Neon burning begins when gamma rays in the hot core break neon nuclei apart."},oxygen:{name:"Oxygen burning",short:"Oxygen",remark:"Each new fuel needs a hotter core than the one before."},silicon:{name:"Silicon burning",short:"Silicon",remark:"This is the last fusion stage. It builds the iron group, and then the core has no fuel left."}},stage_caption:"{stage}. The core, at about {core_temperature}, fuses {fuel} into {products}.",stage_duration:"This stage lasts {duration}.",endings:{nebula:{name:"The outer layers drift away",short:"Nebula",captions:[[0,"The core has run out of helium and never gets hot enough to burn carbon. The star's outer layers drift away into space as a glowing shell, a planetary nebula."],[.55,"What is left behind is the star's small, hot core."]]},whitedwarf:{name:"White dwarf",short:"White dwarf",captions:[[0,"The core that remains is a white dwarf: {remnant_mass} packed into a ball about {white_dwarf_radius} in radius."],[.5,"That is about the size of Earth, whose radius is {earth_radius}. The white dwarf no longer fuses anything; it cools slowly."]]},collapse:{name:"The core collapses",short:"Collapse",captions:[[0,"The core is now iron-group nuclei. Fusing them would absorb energy, so nothing is left to hold the core up against gravity."],[.4,"The core collapses. Electrons are forced into protons, turning them into neutrons and releasing neutrinos."]]},supernova:{name:"Supernova",short:"Supernova",captions:[[0,"The infalling layers rebound off the collapsed core and the star explodes as a supernova."],[.4,"Nickel-56 made in the explosion decays to cobalt-56 and then to iron-56. That decay keeps the expanding cloud glowing for months."]]},neutronstar:{name:"Neutron star",short:"Neutron star",captions:[[0,"Left behind is a neutron star: {remnant_mass} packed into a ball about {neutron_star_radius} in radius."],[.5,"It is made almost entirely of neutrons, the products of the electron capture in the collapsing core."]]},blackhole:{name:"Black hole",short:"Black hole",captions:[[0,"The collapsed core keeps collapsing. It becomes a black hole of {remnant_mass}: a region whose gravity is so strong that light cannot leave it."],[.5,"For a black hole that does not spin, the horizon radius is set by the mass. The black disc is an illustration: it bends the light of the stars behind it."]]},beyond:{name:"Beyond iron",short:"Beyond iron",captions:[[0,"Fusion stops at the iron group. Heavier elements are built another way: by neutron capture followed by beta decay."]]},summary:{name:"What your star made",short:"Summary",captions:[[0,"The run is over. The periodic table now shows what this star made, and what it could not."]]}},cards:{iron_limit:{title:"The iron-group limit",text:"Fusing nuclei heavier than the iron group absorbs energy instead of releasing it. The core is now made of iron-group nuclei, so it has no fuel left that releases energy, and nothing to hold it up against gravity."},iron_chart:{title:"Reaction energies by stage",text:"Each bar is one equation from this star's stages, in the order they appear. Bars above the line release energy; bars below it absorb energy. Energies are per reaction, in MeV. Energies come from atomic masses, so they include the energy released when positrons meet electrons."},pressure:{title:"Pressure against gravity",text:"Gravity pulls every layer of the star inward. The hot gas pushes outward. The ideal gas law, PV = nRT, says that for a fixed amount of gas in a fixed volume the pressure rises with the temperature: the hotter the core, the harder its gas pushes. While fusion keeps the core hot, the two balance.",after:"When a fuel runs out, the core cannot replace the energy it loses. Gravity squeezes it smaller, the squeezing heats it, and the hotter core can fuse the next fuel."},pauli:{title:"What holds up a white dwarf",text:"A white dwarf no longer fuses anything, so hot gas does not hold it up. Electrons do. The Pauli exclusion principle says no two electrons can be in the same state, so they cannot all crowd into the lowest energy states. Squeezed this close together, they resist being pushed any closer.",after:"This electron pressure can hold up a core of at most {chandrasekhar_limit}. A heavier core collapses further."},horizon:{title:"The horizon radius",text:"Nothing that crosses the horizon can come back out, not even light. For a black hole that does not spin, the horizon's radius depends only on the mass."},clock:{title:"Clocks near a black hole",text:"Seen by a distant observer, a clock close to a black hole runs slow. The plot shows the rate of such a clock against its distance, in horizon radii. Nothing in this tool is placed near the horizon; the plot is for thinking about it."},neutronstar:{title:"A neutron star",text:"The core that survives the explosion is made almost entirely of neutrons."},lightcurve:{title:"Why the supernova keeps glowing",text:"Nickel-56 decays with a half-life of {ni56_half_life} to cobalt-56, which decays with a half-life of {co56_half_life} to stable iron-56. The energy of these decays heats the expanding cloud. The curve shows the heating from both decays together, on a log scale."},beyond:{title:"How heavier elements are built",text:"A nucleus captures a neutron and becomes a heavier isotope of the same element. If that isotope is unstable, one of its neutrons can turn into a proton by beta decay: the mass number stays the same and the atomic number goes up by one, one place along the periodic table. Repeated many times, this builds elements such as gold."},endothermic:"This step absorbs energy: the products have more mass than the nuclei that went in. The heat of the core drives it.",net:"A net equation adds up the steps above it. It has no blank: read it and check that it balances.",no_item:"Nothing to answer at this point of the run. Every item of the run is listed below."},particles:{positron:{name:"positron",plural:"positrons",symbol:"e"},electron:{name:"electron",plural:"electrons",symbol:"e",emitted_name:"beta particle",emitted_plural:"beta particles"},neutrino:{name:"neutrino",plural:"neutrinos",symbol:"\u03BD"},antineutrino:{name:"antineutrino",plural:"antineutrinos",symbol:"\u03BD\u0304"},gamma:{name:"gamma ray",plural:"gamma rays",symbol:"\u03B3"},neutron:{name:"neutron",plural:"neutrons",symbol:"n"}},conversions:{positron:"Each positron given off means a proton turned into a neutron.",electron_emitted:"The beta particle given off means a neutron turned into a proton.",electron_captured:"Each electron captured turns a proton into a neutron."},nuclear:{prompt_A:"Fill in the mass number of the missing nucleus.",prompt_Z:"Fill in the atomic number of the missing nucleus.",prompt_symbol:"Fill in the symbol of the missing nucleus.",wrong_A:"With {guess}, the mass numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal.",wrong_Z:"With {guess}, the atomic numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal. A positron counts as +1 and a beta particle as \u22121.",wrong_symbol:"{guess} is {name}, atomic number {z}. The missing nucleus has atomic number {needed}. Which element is that?",unknown_symbol:"\u201C{guess}\u201D is not an element symbol. Use the atomic number of the missing nucleus and the periodic table.",worked_A:"Mass numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing mass number is {left} \u2212 {others} = {answer}.",worked_Z:"Atomic numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing atomic number is {left} \u2212 {others} = {answer}.",worked_symbol:"The missing nucleus has atomic number {answer_z}. Element {answer_z} is {name}, symbol {answer}.",check_A:"Mass numbers",check_Z:"Atomic numbers",balanced:"balanced",not_balanced:"not balanced yet"},elements:{question_protons:"How many protons does the new {nuclide} nucleus have?",question_neutrons:"How many neutrons does the new {nuclide} nucleus have?",hint_protons:"Count the protons on the left, then take away the protons in the other products. {conversion}",hint_neutrons:"The mass number is protons plus neutrons. Subtract the protons from the mass number.",worked_protons:"Protons on the left: {left}. Protons in the other products: {others}. {conversion} So the new nucleus has {answer} protons: it is {name}, atomic number {answer}.",worked_neutrons:"{nuclide} has mass number {a} and atomic number {z}, so it has {a} \u2212 {z} = {answer} neutrons.",right_protons:"Right: {answer} protons. That is the atomic number of {name}.",right_neutrons:"Right: {a} \u2212 {z} = {answer} neutrons.",question_free_neutron:"The proton has become a neutron. How many protons does a neutron have?",worked_free_neutron:"A neutron has no charge and is not a proton: its atomic number is 0, so it has 0 protons. The captured electron's charge cancelled the proton's.",right_free_neutron:"Right: a neutron has 0 protons.",before:"Before",after:"After"},halflife:{intro:"Two questions about the decays that keep the supernova glowing.",questions:[{id:"hl1",half_life:"ni56_half_life",nuclide:"nickel-56",half_lives:2,ask:"fraction",text:"Nickel-56 has a half-life of {half_life}. What fraction of the nickel-56 made in the explosion is left after {time}?",why:"{time} is {n} half-lives. Half is left after each one, so the fraction left is (1/2) raised to the power {n}: {answer}."},{id:"hl2",half_life:"co56_half_life",nuclide:"cobalt-56",half_lives:3,ask:"time",text:"Cobalt-56 has a half-life of {half_life}. How long does it take until one eighth of the cobalt-56 is left?",why:"One eighth is (1/2) \xD7 (1/2) \xD7 (1/2): three half-lives. 3 \xD7 {half_life} = {answer}."}]},origin_prompts:{intro:"Three questions to close. Answer each from the origin coloring of the periodic table.",questions:[{id:"o1",element:"Ca",text:"Where did the calcium in your bones come from?"},{id:"o2",element:"Fe",text:"Where did the iron in your blood come from?"},{id:"o3",element:"Au",text:"Where did the gold in a ring come from?"}],right:"Right. The origin data lists these sources for {name}, main source first: {sources}.",wrong:"Not this one. Turn on the origin coloring in the periodic table and find {name}."},summary:{made:"Your star made these elements by fusion:",released:"Released or made when this star dies (the origin data lists \u201C{category}\u201D as one of their sources):",cannot:"It could not make these, which need a different source:",none_category:"Elements with no stable isotopes are left out of the lists above."},periodic:{made_at:"Made by this star in {stage}.",released_at_end:"Released or made when this star dies.",not_made:"Not made by this star.",fuel_note:"This star starts with it as fuel."},view:{star:"{stage}: the star of {mass} appears {color} and its radius is about {radius}.",cutaway:"The cutaway shows the layers inside, from the outside in: {layers}. The thickness of the layers is not to scale.",nebula:"The outer layers drift away from the star as a glowing shell. The shell is an illustration, not to scale. In the middle is the star's small, hot core.",whitedwarf:"A small white dwarf, about {white_dwarf_radius} in radius, beside an outline of Earth for size.",collapse:"The star's core is collapsing.",supernova:"A bright flash and an expanding shell of gas: the supernova. The shell is an illustration, not to scale.",neutronstar:"A tiny, very hot neutron star, about {neutron_star_radius} in radius.",blackhole:"Illustration of a black hole: a black disc whose horizon radius is about {horizon_radius}. The stars behind it appear bent around it.",summary:"The star's remnant: {remnant}.",start:"A star like the Sun, shown for decoration while the graphics are checked.",zoom_out:"Zoomed out {factor}",zoom_in:"Zoomed in {factor}",not_to_scale:"Shell thickness not to scale",illustration:"Illustration",earth_label:"Earth, for size",layer_envelope:"Outer layers, mostly hydrogen",layer_envelope_he:"Outer layers, mostly helium",layer_core:"{fuel} fusing in the core",layer_shell:"{fuel} shell",layer_iron:"Iron-group core: no fuel left",shell_label:"Glowing shell",sound_note:"Sound is added for effect: space carries no sound.",whole_label:"The whole star",cut_label:"Cut open",sun_label:"The Sun, same scale",sun_tiny_label:"The Sun, same scale: here smaller than a dot",pair:"On the left is the whole star; on the right, the same star cut open.",sun:"The Sun is drawn to the left at the same scale: this star is about {ratio} times as wide.",sun_tiny:"At this scale the Sun would be smaller than a dot, so a small ring marks where it would be: this star is about {ratio} times as wide.",sun_bigger:"The Sun is drawn to the left at the same scale: this star is now smaller than the Sun."},colors:{_note:"Words for the star's color by surface temperature, used in the text description of the view. Lower bound of each band in kelvin.",bands:[[0,"red"],[3700,"orange-red"],[4500,"orange"],[5300,"yellow"],[6e3,"yellow-white"],[7500,"white"],[1e4,"blue-white"],[25e3,"blue"]]},energy:{intro:"Fusing hydrogen into helium against burning hydrogen with oxygen, gram for gram.",fusion_step1:"Making helium from hydrogen releases {hydrogen_fusion_energy}.",fusion_step2:"Per mole of helium-4: multiply by the joules in one MeV and by Avogadro's number, then divide by 1000 J per kJ.",fusion_step3:"Per gram of hydrogen: one mole of helium-4 is made from {n} moles of hydrogen atoms.",burn_step1:"Burning hydrogen releases {h2_combustion_molar}.",burn_step2:"Per gram of hydrogen: one mole of H\u2082 has a mass of {h2_molar_mass}.",ratio:"Divide the two energies per gram.",note:"The fusion energy comes from atomic masses, so it includes the energy from positron annihilation; the energy carried off by neutrinos is not subtracted.",fusion_title:"Fusing hydrogen",burn_title:"Burning hydrogen",ratio_title:"Fusion against burning",equation_line:"Net equation",data_says:"The data file gives"},equation_energy:{title:"Energy of this step",mass_line:"Mass before \u2212 mass after",release:"This step releases energy.",absorb:"This step absorbs energy (the value is negative)."},light:{intro:"A star's color tells its surface temperature, and its dark lines tell what it is made of.",wien:"Wien's law gives the wavelength at which a glowing body is brightest. A hotter surface is brightest at a shorter wavelength, toward the blue; a cooler one toward the red.",outside_visible:"That wavelength is outside the visible range ({visible_range}). The visible light is still brightest toward the end of the spectrum nearer the peak, which tints the star's color that way.",spectrum:"Each element in the star's outer layers absorbs light at its own wavelengths, leaving dark lines. Match each line to the element that made it, using the laboratory wavelengths in the table.",spectrum_note:"The lines drawn are the ones in the data, all at the same strength. A real spectrum of this star would show them at different strengths.",right:"Right: {element} absorbs at {nm}.",wrong:"Not {element}. Compare the wavelength of the line with the table.",spectrum_colors_note:"Colors used to draw the visible spectrum, by wavelength in nm. Drawn for effect, not a color standard.",spectrum_colors:[[380,"#3a0a5e"],[420,"#4a1dd6"],[460,"#1d5cff"],[490,"#13c6e8"],[520,"#2fd84a"],[565,"#d6e81a"],[590,"#ffb21a"],[620,"#ff5a1a"],[680,"#d31010"],[750,"#4a0606"]],planck_title:"Brightness against wavelength",planck_description:"The glow of a body at {temp}, by wavelength from {from} to {to}. It is brightest at {peak}. The shaded band is visible light.",match_title:"Which element made this line?",table_title:"Laboratory wavelengths",line_prompt:"Line {n} is at {nm}. Which element made it?"},lightcurve:{x:"Days after the explosion",y:"Heating by radioactive decay (relative, log scale)",description:"Heating of the supernova cloud by the decay of nickel-56 and cobalt-56 over the first {days}. It falls quickly at first, while nickel-56 decays, then more slowly as cobalt-56 decays."},clockplot:{x:"Distance from the black hole, in horizon radii (log scale)",y:"Clock rate seen from far away",description:"Clock rate against distance. The rate is zero at the horizon, rises steeply to about 0.71 at two horizon radii and is close to 1 far away."},formulas:{q:"Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}",molar:"E_{\\text{per mol}} = Q \\times N_{A}",horizon:"r_{s} = \\dfrac{2GM}{c^{2}}",wien:"\\lambda_{\\max} = \\dfrac{b}{T}",ideal_gas:"PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}",halflife:"\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}",clock:"\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}",luminosity:"\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^{2}\\left(\\frac{T}{T_\\odot}\\right)^{4}"},about:["The stars, their stages, core temperatures and durations come from the data files. Many of these values are still marked \u201Cto verify\u201D: they are typical textbook figures waiting for a check.","The 3D view is an illustration. The star's size and color follow the radius and surface temperature in the data; the thickness of the layers in the cutaway is not to scale, and the glowing shells at the end are drawn for effect.","Reaction energies are calculated from atomic masses. Atomic masses include the electrons, so the energies include the energy released when positrons meet electrons. The energy carried off by neutrinos is not subtracted.","Real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The tool shows the net climb to nickel-56 as a ladder of helium-4 captures.","Which stars leave black holes depends on the model. The tool follows OpenStax Astronomy 2e: stars of 10 to 40 solar masses leave neutron stars, and heavier ones leave black holes. Some models (Limongi and Chieffi 2018) have stars above 25 solar masses collapse whole into a black hole, without a supernova.","The black hole is an illustration. The bending of starlight around it is drawn simply, and nothing is placed near its horizon.","The origin of each element is transcribed from Jennifer Johnson's chart \u201CThe Origin of the Solar System Elements\u201D (SDSS blog, 2017; CC BY-SA 4.0). The chart shows each source's approximate share as an area; the tool measured those areas."],tries:{right:"Right.",try_again:"Try again.",tries_left:"{n} of 3 tries used.",revealed:"Here is the worked answer. You can go on.",first:"Answer this one to go on. After three tries the worked answer is shown.",empty:"Type an answer first.",whole_number:"Type a whole number."},hr:{tab:"HR diagram",title:"The star on an HR diagram",intro:"An HR diagram, named after Hertzsprung and Russell, places a star by its surface temperature and its brightness. Hot stars are to the left and bright stars at the top. The line shows where this star goes as it ages; the dot shows where it is now.",how:"The brightness is worked out from the star's radius and surface temperature, in units of the Sun's:",x:"Surface temperature (K), hotter to the left",y:"Brightness, in Suns (log scale)",main_sequence:"Hydrogen burning (main sequence)",radius_line:"{r} solar radii",radius_line_one:"1 solar radius",sun:"Sun",others:"The other stars in the tool are drawn faintly for comparison. The dashed lines join stars of the same size.",gone:"The star has ended its life. What it leaves behind is far fainter and is not drawn here.",table_caption:"This star's stages on the diagram",col_stage:"Stage",col_temp:"Surface temperature",col_lum:"Brightness",col_radius:"Radius",times_sun:"{n} \xD7 the Sun",description:"HR diagram for the star of {mass}. It starts hydrogen burning at {t0}, {l0} times as bright as the Sun; its last stage, {last}, is at {t1}, {l1} times as bright as the Sun.",description_now:"Now: {stage}, at {t}, {l} times as bright as the Sun."}};var dn=mp.stars,Jt=Object.fromEntries(Hl.reactions.map(n=>[n.id,n])),Ew=Hl.reactions,br=gp,ye=Nu.constants,Sr=Nu.spectral_lines,bi=vp.elements,vt=yp,Cn=_p,B=xp,Sp=Hl._about.particles,qt=Object.fromEntries(bi.map(n=>[n.symbol,n])),Cw=Object.fromEntries(bi.map(n=>[n.Z,n])),Si=Object.fromEntries(vt.elements.map(n=>[n.Z,n]));var Ts=dn.filter(n=>!n.optional),Mi=n=>n.ending&&n.ending.remnant_radius||ye.white_dwarf_radius,ls=new Set(["to-verify","draft"]),xr=!1,Mp=n=>{xr=!!n},ei=()=>xr,wp="\u2212",q_={"-":"\u207B",0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079"},Wl=n=>String(n).split("").map(e=>q_[e]||e).join(""),Yt=n=>String(n).replace(/-/g,wp),Du=n=>n.indexOf(".")>=0?n.replace(/0+$/,"").replace(/\.$/,""):n;function Fe(n,e=4){if(n===0)return"0";let t=Math.abs(n),s=Math.max(0,e-1-Math.floor(Math.log10(t))),i=Du(t.toFixed(Math.min(s,10))),[a,r]=i.split(".");return i=a.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(r?"."+r:""),(n<0?wp:"")+i}function Tp(n,e=3){let t=Math.floor(Math.log10(Math.abs(n))),s=n/Math.pow(10,t),i=Du(s.toFixed(Math.max(0,e-1)));return Math.abs(parseFloat(i))>=10?{mant:Du((s/10).toFixed(Math.max(0,e-1))),exp:t+1}:{mant:i,exp:t}}function Pt(n,e=3){let{mant:t,exp:s}=Tp(n,e);return`${Yt(t)} \xD7 10<sup>${Yt(s)}</sup>`}function Z_(n,e=3){let{mant:t,exp:s}=Tp(n,e);return`${Yt(t)} \xD7 10${Wl(s)}`}function En(n,{sig:e=3,html:t=!1}={}){let s=Math.abs(n);return s!==0&&(s<.01||s>=1e12)?t?Pt(n,e):Z_(n,e):s>=1e9?`${Fe(n/1e9,e)} billion`:s>=1e6?`${Fe(n/1e6,e)} million`:Fe(n,Math.max(e,Math.ceil(Math.log10(s+1e-9))))}function X_(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>`<sup>${Yt(t)}</sup>`).replace(/\bH2\b/g,"H<sub>2</sub>")}function Y_(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>Wl(t)).replace(/\bH2\b/g,"H\u2082")}function Gl(n){if(!n)return 1;let e=Math.abs(n).toExponential(12).split("e")[0].replace(".","").replace(/0+$/,"");return Math.max(1,Math.min(12,e.length))}var bp={"solar radii":"solar radius","solar masses":"solar mass",years:"year",months:"month",days:"day",hours:"hour"},Ap=n=>n.value===1&&bp[n.unit]?bp[n.unit]:n.unit||"";function wi(n,e={}){if(!n)return"";let t=Y_(Ap(n));if(Array.isArray(n.value)){let s=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(i=>En(i,{sig:Gl(i),...e})).join(" to ")} ${s}`.trim()}return`${En(n.value,{sig:Gl(n.value),...e})} ${t}`.trim()}function Ep(n,e={}){if(!n)return"";let t=X_(Ap(n));if(Array.isArray(n.value)){let s=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(i=>En(i,{sig:Gl(i),...e,html:!0})).join(" to ")} ${s}`.trim()}return`${En(n.value,{sig:Gl(n.value),...e,html:!0})} ${t}`.trim()}var Uu=[];function J_(n){return Uu.push(n),Uu.length-1}var Cp=n=>Uu[n];function pt(n,e={}){if(!n)return"";let t=J_(n),s=ls.has(n.status),i=s&&xr?'<span class="rv-mark" aria-hidden="true">\u2691</span>':"",a=s&&xr?` <span class="rv">${n.status}: ${se(n.source||"")}</span>`:"";return`<button type="button" class="val" data-vref="${t}" aria-haspopup="dialog" title="About this value">${i}${Ep(n,e)}</button>${a}`}var se=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function De(n,e={},{html:t=!1}={}){return String(n).replace(/\{([A-Za-z0-9_]+)\}/g,(s,i)=>{let a=i in e?e[i]:ye[i];return a===void 0?s:a&&typeof a=="object"&&"value"in a?(ls.has(a.status)&&xr?"\u2691":"")+(t?Ep(a):wi(a)):String(a)})}var As=n=>n.charAt(0).toUpperCase()+n.slice(1),Un=n=>qt[n]?qt[n].name.toLowerCase():n;function Mr(n,{side:e="rhs"}={}){if("p"in n){let t=B.particles[n.p];return n.p==="electron"&&e==="rhs"?n.n>1?t.emitted_plural:t.emitted_name:n.n>1?t.plural:t.name}return n.s==="n"?n.n>1?B.particles.neutron.plural:B.particles.neutron.name:`${Un(n.s)}-${n.A}`}var fa=n=>"p"in n?Sp[n.p].A:n.A,ma=n=>"p"in n?Sp[n.p].Z:n.Z,K_=n=>"s"in n&&n.s!=="n";function wr(n,e){let t=n.map(s=>{let i=Mr(s,{side:e});return K_(s)?`${s.n} ${i} ${s.n>1?"nuclei":"nucleus"}`:`${s.n} ${i}`});return t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`}function ku(n){let e=0,t=0;for(let s of n)e+=fa(s)*s.n,t+=ma(s)*s.n;return{a:e,z:t}}function Fu(n){if("p"in n)return 0;let e=n.s==="n"?"n":`${n.s}-${n.A}`;return br[e].mass_u*n.n}function Ou(n,e){let t=ye.planck_constant.value,s=ye.speed_of_light.value,i=ye.boltzmann_constant.value,a=n*1e-9;return 1/(Math.pow(a,5)*(Math.exp(t*s/(a*i*e))-1))}function Ti(n){let e=ye.display_rgb_wavelengths.value.map(s=>Ou(s,n)),t=Math.max(...e);return e.map(s=>s/t)}function Rp(n){let e=B.colors.bands[0][1];for(let[t,s]of B.colors.bands)n>=t&&(e=s);return e}function Ip(n){let e=n.unit;return/^year/.test(e)?n.value*ye.days_per_year.value:/^month/.test(e)?n.value*ye.days_per_month.value:/^day/.test(e)?n.value:/^hour/.test(e)?n.value/24:n.value}var Vu=n=>Math.min(1,Math.max(0,n)),Ht=n=>(n=Vu(n),n*n*(3-2*n)),Lt=(n,e,t)=>Vu((n-e)/(t-e)),ql=(n,e,t)=>n+(e-n)*t,$l=(n,e,t)=>Math.exp(ql(Math.log(n),Math.log(e),t)),Tr=[1,.56,.43,.34,.27,.21,.15,.085],zu={H:[.9,.42,.12],He:[.95,.72,.18],C:[.3,.7,.3],Ne:[.85,.25,.45],O:[.25,.5,.95],Si:[.6,.38,.9],Fe:[.45,.45,.48]},j_=[.42,.2,.08],Q_=[.92,.95,1],ga=n=>({kind:"reaction",id:n,needs:!!Jt[n].blank});function Hu(n,e){let t=dn.find(h=>h.id===n),s=[],i=ye.solar_radius.value;t.stages.forEach((h,d)=>{let u=h.reactions.map(ga);e==="genchem"&&d===0&&u.unshift({kind:"card",id:"pressure"}),h.id==="silicon"&&u.push({kind:"card",id:"iron_limit"}),s.push({id:h.id,kind:"stage",stageIndex:d,stage:h,items:u,radiusKm:h.radius.value*i,temp:h.surface_temperature.value,name:B.stages[h.id].name,short:B.stages[h.id].short})});let a=t.ending.remnant,r=(h,d)=>({id:h,kind:h,items:d,name:B.endings[h].name,short:B.endings[h].short,ending:!0});if(a==="white dwarf")s.push(r("nebula",[])),s.push(r("whitedwarf",e==="genchem"?[{kind:"card",id:"pauli"}]:[]));else{s.push(r("collapse",[ga("ec1")]));let h=[ga("d1"),ga("d2"),{kind:"card",id:"lightcurve"}];if(e!=="elements")for(let d of B.halflife.questions)h.push({kind:"halflife",id:d.id,needs:!0});s.push(r("supernova",h)),a==="neutron star"?s.push(r("neutronstar",[{kind:"card",id:"neutronstar"}])):s.push(r("blackhole",[{kind:"card",id:"horizon"},...e==="genchem"?[{kind:"card",id:"clock"}]:[]]))}s.push(r("beyond",[{kind:"card",id:"beyond"},ga("n1"),ga("n2")]));let l=[{kind:"card",id:"summary"}];if(e==="elements")for(let h of B.origin_prompts.questions)l.push({kind:"origin",id:h.id,needs:!0});s.push(r("summary",l));for(let h of s){h.dur=h.kind==="stage"?12+1.6*h.items.length:{nebula:16,whitedwarf:13,collapse:11,supernova:16,neutronstar:13,blackhole:14,beyond:9,summary:6}[h.kind];let d=h.items.length,u=h.kind==="stage"?h.stageIndex===0?.12:.34:h.kind==="supernova"?.42:h.kind==="collapse"?.45:.3;h.items.forEach((p,g)=>{p.at=d===1?u:ql(u,.94,g/(d-1)),p.beat=h,p.key=`${h.id}:${g}`})}let o=s.filter(h=>h.kind==="stage").pop(),c=s[0].radiusKm/1.1;for(let h of s){if(h.K0=c,h.kind==="stage"){let d=h.radiusKm/c;(d<.6||d>1.5)&&(c=h.radiusKm/1.1)}else h.kind==="whitedwarf"?c=Mi(t).value/.5:h.kind==="neutronstar"?c=ye.neutron_star_radius.value/.5:h.kind==="blackhole"&&(c=ti(t)/.42);h.K=c}return{star:t,mode:e,beats:s,lastStage:o}}function ti(n){let e=n.ending.remnant_mass.value*ye.solar_mass.value;return 2*ye.gravitational_constant.value*e/ye.speed_of_light.value**2/1e3}function Pp(n,e,t){let s=n.star.stages,i=s[e].envelope||"H",a=s.slice(0,e+1).map(l=>l.fuel).filter((l,o)=>!(i!=="H"&&l==="H"&&o<e)),r=[{fuel:i,role:"envelope",outer:1,inner:Tr[1],color:i==="H"?j_:(zu[i]||[.8,.8,.8]).map(l=>l*.55)}];return a.forEach((l,o)=>{let c=o===a.length-1,h=Tr[o+1];c&&(h*=t);let d=c?0:Tr[o+2],u=zu[l]||[.8,.8,.8];r.push({fuel:l,role:c?"core":"shell",outer:h,inner:d,color:c?u.map(p=>Math.min(1,p*1.35)):u.map(p=>p*.75)})}),r}var Bu=1e-6,Ar=class{constructor(e){this.run=e,this.beat=0,this.p=0,this.playing=!1,this.speed=1,this.held=!1,this.pauseAtEquations=!0,this.cutaway=!0,this.reduceMotion=!1,this.look={yaw:0,pitch:0,zoom:1},this.onHold=null,this.onBeatChange=null,this.onEnd=null,this.out={}}get beats(){return this.run.beats}get current(){return this.run.beats[this.beat]}goto(e,t=0){e=Math.max(0,Math.min(this.beats.length-1,e));let s=e!==this.beat;this.beat=e,this.p=Vu(t),this.held=!1,s&&(this.look.yaw=0,this.look.pitch=0,this.look.zoom=1),s&&this.onBeatChange&&this.onBeatChange(this.beat)}gotoItem(e){let t=this.beats.indexOf(e.beat);this.goto(t,e.at),this.playing=!1,this.held=!0}next(){return this.beat<this.beats.length-1?(this.goto(this.beat+1,0),!0):(this.p=1,this.playing=!1,!1)}prev(){this.goto(this.p<.05&&this.beat>0?this.beat-1:this.beat,0)}get itemIndex(){let e=this.current.items,t=-1;for(let s=0;s<e.length;s++)this.p>=e[s].at-Bu&&(t=s);return t}get item(){let e=this.itemIndex;return e>=0?this.current.items[e]:null}get caption(){let e=this.current;if(e.kind==="stage")return null;let t=B.endings[e.kind].captions,s=t[0][1];for(let[i,a]of t)this.p>=i&&(s=a);return s}get captionPhase(){let e=this.current;if(e.kind==="stage")return this.p<.5?0:1;let t=B.endings[e.kind].captions,s=0;return t.forEach(([i],a)=>{this.p>=i&&(s=a)}),s}frame(e){let t=this.current;if(this.playing){let s=this.p;if(this.p+=e*this.speed/t.dur,this.pauseAtEquations){for(let i of t.items)if(s<i.at-Bu&&this.p>=i.at-Bu){this.p=i.at,this.playing=!1,this.held=!0,this.onHold&&this.onHold(i);break}}this.p>=1&&(this.p=1,this.beat<this.beats.length-1?(this.goto(this.beat+1,0),this.playing=!0):(this.playing=!1,this.onEnd&&this.onEnd()))}return this.pose()}pose(){let e=this.run,t=this.current,s=this.p,i=e.beats,a=i.filter(u=>u.kind==="stage"),r=e.lastStage,l=Mi(e.star).value,o={kmPerUnit:t.K,starVisible:!0,starRadius:0,temp:5772,rgb:null,bright:1,cut:this.cutaway?1:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,remnantPoint:!1,earth:!1,earthRadius:ye.earth_radius.value,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,illustration:!1,earthLabel:!1,view:t.kind,layerLabels:!0},c=this.reduceMotion,h=c?s>=.06?1:0:Ht(Lt(s,.06,.32));if(t.K0!==t.K&&(o.kmPerUnit=$l(t.K0,t.K,h),s<.5&&(o.zoom={factor:t.K0/t.K})),t.kind==="stage"){let u=t.stageIndex>0?a[t.stageIndex-1]:t,p=c?s>=.06?1:0:Ht(Lt(s,.02,.26));o.starRadius=$l(u.radiusKm,t.radiusKm,p),o.temp=$l(u.temp,t.temp,p);let g=t.stageIndex===0||c&&s>=.06?1:c?0:Ht(Lt(s,.08,.3));o.layers=Pp(e,t.stageIndex,g),o.notToScale=o.cut>0}else if(t.kind==="nebula"){let u=Ht(Lt(s,.12,.85));o.starRadius=$l(r.radiusKm,l,u),o.temp=r.temp,o.whiten=Ht(Lt(s,.3,.9)),o.cut=0,o.nebula=ql(1,1.65,Ht(Lt(s,.05,1)))*(r.radiusKm/o.kmPerUnit),o.nebulaAlpha=Ht(Lt(s,.05,.3))*(1-.35*Ht(Lt(s,.7,1))),o.illustration=!0,s>.8&&(o.starVisible=!1,o.remnant="wd",o.remnantRadius=o.starRadius,o.remnantAlpha=1)}else if(t.kind==="whitedwarf"){o.starVisible=!1,o.cut=0,o.remnant="wd",o.remnantRadius=l,o.remnantAlpha=1,o.remnantPoint=s<.3,o.nebula=1.65*(r.radiusKm/o.kmPerUnit),o.nebulaAlpha=.65*(1-Ht(Lt(s,0,.25)));let u=Ht(Lt(s,.3,.5));o.earth=u>.01,o.earthOffset=l*2.6,o.earthLabel=u>.5}else if(t.kind==="collapse"){o.starRadius=r.radiusKm,o.temp=r.temp,o.layers=Pp(e,r.stageIndex,1);let u=o.layers[o.layers.length-1];u.role="shell",u.inner=Tr[7];let p=Ht(Lt(s,.04,.3)),g=Ht(Lt(s,.5,.78));o.layers.push({fuel:"Fe",role:"iron",outer:Tr[7]*p*(1-.97*g),inner:0,color:zu.Fe}),o.bright=1+.6*Ht(Lt(s,.85,1)),o.notToScale=o.cut>0}else if(t.kind==="supernova"){o.starRadius=r.radiusKm,o.temp=r.temp,o.starVisible=s<.05,o.cut=0,o.flash=this.reduceMotion?.3*(1-Ht(Lt(s,0,.3))):s<.02?s/.02:1-Lt(s,.02,.16);let u=Lt(s,0,1);o.sn=(.9+.75*Math.pow(u,.6))*(r.radiusKm/o.kmPerUnit),o.snAlpha=Ht(Lt(s,0,.05))*(1-.7*Ht(Lt(s,.4,1))),o.snHeat=1-Ht(Lt(s,.05,.85)),o.glow=0,o.illustration=!0}else if(t.kind==="neutronstar"||t.kind==="blackhole")o.starVisible=!1,o.cut=0,o.glow=0,o.sn=1.65*(r.radiusKm/o.kmPerUnit),o.snAlpha=.3*(1-Ht(Lt(s,0,.12))),o.snHeat=0,t.kind==="neutronstar"?(o.remnant="ns",o.remnantRadius=ye.neutron_star_radius.value,o.remnantAlpha=Ht(Lt(s,.15,.35)),o.remnantPoint=s<.3):(o.bh=s>.2,o.bhRadius=ti(e.star),o.illustration=!0);else{let u=i.find(p=>["whitedwarf","neutronstar","blackhole"].includes(p.kind));o.starVisible=!1,o.cut=0,o.glow=0,o.view=u.kind,u.kind==="whitedwarf"?(o.remnant="wd",o.remnantRadius=l,o.remnantAlpha=1,o.earth=!0,o.earthOffset=l*2.6,o.earthLabel=!0):u.kind==="neutronstar"?(o.remnant="ns",o.remnantRadius=ye.neutron_star_radius.value,o.remnantAlpha=1):(o.bh=!0,o.bhRadius=ti(e.star),o.illustration=!0)}o.rgb=Ti(o.temp);let d=Math.max(1,(o.starRadius||ye.solar_radius.value)/ye.solar_radius.value);return o.cellScale=22-18*Math.min(1,Math.log10(d)/3),o.whiten&&(o.rgb=o.rgb.map((u,p)=>ql(u,Q_[p],o.whiten))),this.out=o,o}};function Lp(){let n=dn[0].stages[0],e=n.radius.value*ye.solar_radius.value;return{kmPerUnit:e/1.1,starVisible:!0,starRadius:e,temp:n.surface_temperature.value,rgb:Ti(n.surface_temperature.value),bright:1,cut:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,view:"start"}}var Np={display:{q:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence="true">(</mo><msub><mi>m</mi><mtext>before</mtext></msub><mo>\u2212</mo><msub><mi>m</mi><mtext>after</mtext></msub><mo fence="true">)</mo></mrow><msup><mi>c</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">(</span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">before</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">after</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;">)</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span></span>',molar:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>E</mi><mtext>per\xA0mol</mtext></msub><mo>=</mo><mi>Q</mi><mo>\xD7</mo><msub><mi>N</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">E_{\\text{per mol}} = Q \\times N_{A}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">per\xA0mol</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">A</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>',horizon:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>r</mi><mi>s</mi></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac></mstyle></mrow><annotation encoding="application/x-tex">r_{s} = \\dfrac{2GM}{c^{2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',wien:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>\u03BB</mi><mi>max</mi><mo>\u2061</mo></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>b</mi><mi>T</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\lambda_{\\max} = \\dfrac{b}{T}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8444em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mtight">m</span><span class="mtight">a</span><span class="mtight">x</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">b</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',ideal_gas:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi><mspace width="1em"/><mo>\u21D2</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>n</mi><mi>R</mi><mi>T</mi></mrow><mi>V</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u21D2</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',halflife:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="false"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo fence="true">)</mo></mrow><mrow><mi>t</mi><mi mathvariant="normal">/</mi><msub><mi>t</mi><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn></mrow></msub></mrow></msup></mrow><annotation encoding="application/x-tex">\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1963em;vertical-align:-0.836em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">0</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.836em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.4779em;vertical-align:-0.35em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size1">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size1">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.1279em;"><span style="top:-3.3029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3448em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5357em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mtight"><span class="mord mtight">1/2</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.3695em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span>',clock:`<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>d</mi><mi>\u03C4</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><msqrt><mrow><mn>1</mn><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><msub><mi>r</mi><mi>s</mi></msub><mi>r</mi></mfrac></mstyle></mrow></msqrt></mrow><annotation encoding="application/x-tex">\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.1132em;">\u03C4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.8953em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5447em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.1076em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.5047em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l0 -0c4,-6.7,10,-10,18,-10 H400000
v40H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M1001 80
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8953em;"><span></span></span></span></span></span></span></span></span></span>`,luminosity:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mfrac><mi>L</mi><msub><mi>L</mi><mo>\u2299</mo></msub></mfrac><mo>=</mo><msup><mrow><mo fence="true">(</mo><mfrac><mi>R</mi><msub><mi>R</mi><mo>\u2299</mo></msub></mfrac><mo fence="true">)</mo></mrow><mn>2</mn></msup><msup><mrow><mo fence="true">(</mo><mfrac><mi>T</mi><msub><mi>T</mi><mo>\u2299</mo></msub></mfrac><mo fence="true">)</mo></mrow><mn>4</mn></msup></mrow><annotation encoding="application/x-tex">\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^{2}\\left(\\frac{T}{T_\\odot}\\right)^{4}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.2547em;vertical-align:-0.8943em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">L</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2583em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2083em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">L</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8943em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.604em;vertical-align:-0.95em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size3">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2583em;"><span style="top:-2.55em;margin-left:-0.0077em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2083em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0077em;">R</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8943em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size3">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.654em;"><span style="top:-3.9029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size3">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2583em;"><span style="top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2083em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8943em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size3">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.654em;"><span style="top:-3.9029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">4</span></span></span></span></span></span></span></span></span></span></span></span></span>'},inline:{q:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence="true">(</mo><msub><mi>m</mi><mtext>before</mtext></msub><mo>\u2212</mo><msub><mi>m</mi><mtext>after</mtext></msub><mo fence="true">)</mo></mrow><msup><mi>c</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">(</span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">before</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">after</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;">)</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span>',molar:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>E</mi><mtext>per\xA0mol</mtext></msub><mo>=</mo><mi>Q</mi><mo>\xD7</mo><msub><mi>N</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">E_{\\text{per mol}} = Q \\times N_{A}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">per\xA0mol</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">A</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>',horizon:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>r</mi><mi>s</mi></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac></mstyle></mrow><annotation encoding="application/x-tex">r_{s} = \\dfrac{2GM}{c^{2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span>',wien:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>\u03BB</mi><mi>max</mi><mo>\u2061</mo></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>b</mi><mi>T</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\lambda_{\\max} = \\dfrac{b}{T}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8444em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mtight">m</span><span class="mtight">a</span><span class="mtight">x</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">b</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span>',ideal_gas:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi><mspace width="1em"/><mo>\u21D2</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>n</mi><mi>R</mi><mi>T</mi></mrow><mi>V</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u21D2</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span>',halflife:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="false"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo fence="true">)</mo></mrow><mrow><mi>t</mi><mi mathvariant="normal">/</mi><msub><mi>t</mi><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn></mrow></msub></mrow></msup></mrow><annotation encoding="application/x-tex">\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1963em;vertical-align:-0.836em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">0</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.836em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.4779em;vertical-align:-0.35em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size1">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size1">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.1279em;"><span style="top:-3.3029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3448em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5357em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mtight"><span class="mord mtight">1/2</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.3695em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span>',clock:`<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>d</mi><mi>\u03C4</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><msqrt><mrow><mn>1</mn><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><msub><mi>r</mi><mi>s</mi></msub><mi>r</mi></mfrac></mstyle></mrow></msqrt></mrow><annotation encoding="application/x-tex">\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.1132em;">\u03C4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.9442em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.4958em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.1076em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.4558em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l0 -0c4,-6.7,10,-10,18,-10 H400000
v40H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M1001 80
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.9442em;"><span></span></span></span></span></span></span></span></span>`,luminosity:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mi>L</mi><msub><mi>L</mi><mo>\u2299</mo></msub></mfrac><mo>=</mo><msup><mrow><mo fence="true">(</mo><mfrac><mi>R</mi><msub><mi>R</mi><mo>\u2299</mo></msub></mfrac><mo fence="true">)</mo></mrow><mn>2</mn></msup><msup><mrow><mo fence="true">(</mo><mfrac><mi>T</mi><msub><mi>T</mi><mo>\u2299</mo></msub></mfrac><mo fence="true">)</mo></mrow><mn>4</mn></msup></mrow><annotation encoding="application/x-tex">\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^{2}\\left(\\frac{T}{T_\\odot}\\right)^{4}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.3591em;vertical-align:-0.4868em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight">L</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">L</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.004em;vertical-align:-0.65em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size2">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0077em;">R</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:-0.0077em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0077em;">R</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size2">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.354em;"><span style="top:-3.6029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size2">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1389em;">T</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:-0.1389em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1389em;">T</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size2">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.354em;"><span style="top:-3.6029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">4</span></span></span></span></span></span></span></span></span></span></span></span>'}};var gn=(n,e=!0)=>Np[e?"display":"inline"][n];function Zl(n,e){let t=Jt[n],s=t.blank;if(!s)return null;let i=t[s.side][s.index];if(e==="elements"){let a=i.s==="n"?"free":s.hide==="A"?"neutrons":"protons",r=Mr(i),l=a==="free"?B.elements.question_free_neutron:De(B.elements["question_"+a],{nuclide:r});return{ask:a,nuclide:r,prompt:l,answer:a==="neutrons"?i.A-i.Z:i.Z,unit:a==="neutrons"?"neutrons":"protons",target:i}}return{ask:s.hide,prompt:B.nuclear["prompt_"+s.hide],answer:s.hide==="A"?i.A:s.hide==="Z"?i.Z:i.s,target:i}}function Dp(n){let e=B.halflife.questions.find(o=>o.id===n),t=ye[e.half_life],s=e.half_lives,i={value:+(t.value*s).toFixed(6),unit:t.unit,source:`${s} \xD7 ${e.half_life}`,status:t.status},a={half_life:t,time:wi(i),n:s},r,l;return e.ask==="fraction"?(r=[1,2,3,4].map(o=>({text:`1/${2**o} of the sample`,right:o===s})),l=`1/${2**s} of the sample`):(r=[1,2,3,8].map(o=>({text:wi({value:+(t.value*o).toFixed(6),unit:t.unit}),right:o===s})),l=wi(i)),{id:n,prompt:De(e.text,a),options:r,answer:l,why:De(e.why,{...a,answer:l})}}function Up(n){let e=B.origin_prompts.questions.find(c=>c.id===n),t=qt[e.element],s=Si[t.Z],i=s.sources.map(c=>vt.categories[c]),a=vt._about.accept_share||0,r=c=>s.sources[0]===c||s.sources.includes(c)&&(!s.shares||(s.shares[c]||0)>=a),l=Object.entries(vt.categories).filter(([c])=>c!=="none").map(([c,h])=>({key:c,name:h,right:r(c)})),o=l.filter(c=>c.right).map(c=>c.name);return{id:n,element:t,prompt:e.text,options:l,sources:i,accepted:o,right:De(B.origin_prompts.right,{name:t.name.toLowerCase(),sources:i.join("; ")}),wrong:De(B.origin_prompts.wrong,{name:t.name.toLowerCase()})}}var Er=3,rn=(n,e,t)=>{let s=document.createElement(n);return e&&(s.className=e),t!==void 0&&(s.innerHTML=t),s},ex=(n,e)=>"p"in n&&e>0?`+${e}`:Yt(e);function tx(n){return"p"in n?B.particles[n.p].symbol:n.s}function nx(n,e,t,s){let i=fa(n),a=ma(n),r=tx(n),l=n.n>1?`<span class="coef">${n.n}</span>`:"",o=t==="A"?`<input class="blank num" id="${s}" inputmode="numeric" autocomplete="off" aria-label="Mass number of the missing nucleus">`:`<span aria-hidden="true">${i}</span>`,c=t==="Z"?`<input class="blank num" id="${s}" inputmode="numeric" autocomplete="off" aria-label="Atomic number of the missing nucleus">`:`<span aria-hidden="true">${ex(n,a)}</span>`,h=t==="symbol"?`<input class="blank sym" id="${s}" maxlength="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Symbol of the missing nucleus">`:`<span class="s" aria-hidden="true">${r}</span>`,d;if(t){let p=["missing nucleus"];t!=="A"&&p.push(`mass number ${i}`),t!=="Z"&&p.push(`atomic number ${a}`),t!=="symbol"&&p.push(`symbol ${r}`),d=p.join(", ")}else d=`${n.n>1?n.n+" ":""}${Mr(n,{side:e})}, mass number ${i}, atomic number ${Yt(a)}`;return`<span class="term${t?" has-blank":""}">${l}<span class="nuc"${t?"":` role="img" aria-label="${se(d)}"`}>${t?`<span class="sr-only">${se(d)}:</span>`:""}<span class="az"${t?"":' aria-hidden="true"'}>${o}${c}</span>${t==="symbol"?h:`<span class="s"${t?"":' aria-hidden="true"'}>${r}</span>`}</span></span>`}function Cr(n,e,t){let s=i=>n[i].map((a,r)=>nx(a,i,e&&e.side===i&&e.index===r?e.hide:null,t)).join('<span class="op" role="img" aria-label="plus">+</span>');return`<div class="eq">${s("lhs")}<span class="op arrow" role="img" aria-label="yields">\u2192</span>${s("rhs")}</div>`}function kp(n,e,t){let s=(i,a)=>{let r=d=>{let u=0,p=!0;return{text:n[d].map((x,m)=>{let f=e&&e.side===d&&e.index===m&&e.hide===i,A=i==="A"?fa(x):ma(x);if(f){if(t===null)return p=!1,x.n>1?`${x.n} \xD7 ?`:"?";A=t}u+=A*x.n;let C=A<0?`(${Yt(A)})`:i==="Z"&&"p"in x&&A>0?`(+${A})`:String(A);return x.n>1?`${x.n} \xD7 ${C}`:C}).join(" + "),total:p?u:null}},l=r("lhs"),o=r("rhs"),h=l.total!==null&&o.total!==null?l.total===o.total?`<span class="ok"><span class="sr-only">;</span> ${B.nuclear.balanced}</span>`:`<span class="no"><span class="sr-only">;</span> ${B.nuclear.not_balanced}</span>`:"";return`<div class="sumrow"><span class="lbl">${a}<span class="sr-only">:</span></span> <span class="vs">left</span> <span class="side">${l.text} = ${l.total===null?"?":Yt(l.total)}<span class="sr-only">;</span></span> <span class="vs">right</span> <span class="side">${o.text} = ${o.total===null?"?":Yt(o.total)}</span>${h}<span class="sr-only">.</span></div>`};return s("A",B.nuclear.check_A)+s("Z",B.nuclear.check_Z)}var Fp=(n,e)=>n[e.side][e.index];function Op(n){let e=n.lhs.reduce((c,h)=>c+Fu(h),0),t=n.rhs.reduce((c,h)=>c+Fu(h),0),s=e-t,i=s*ye.u_to_MeV.value,a=i*ye.MeV_to_J.value*ye.avogadro.value/1e3,r={value:n.q_MeV,unit:"MeV",source:n.q_note,status:n.q_status},l={value:n.q_kJ_per_mol,unit:"kJ/mol",source:n.q_note,status:n.q_status},o=c=>c.filter(h=>!("p"in h)).map(h=>`${h.n>1?h.n+" \xD7 ":""}${sx(h)} u`).join(" + ");return`<div class="energy">
    <div class="card-label">${B.equation_energy.title}: ${pt(r,{sig:4})} = ${pt(l,{sig:4})}</div>
    <div class="formula">${gn("q",!1)}</div>
    <p class="live">${B.equation_energy.mass_line}: (${o(n.lhs)}) \u2212 (${o(n.rhs)}) = ${Fe(s,6)} u<br>
    Q = ${Fe(s,6)} u \xD7 ${Fe(ye.u_to_MeV.value,9)} MeV/u = ${Fe(i,4)} MeV</p>
    <div class="formula">${gn("molar",!1)}</div>
    <p class="live">${Fe(i,4)} MeV \xD7 ${Pt(ye.MeV_to_J.value,4)} J/MeV \xD7 ${Pt(ye.avogadro.value,4)} /mol \xF7 1000 J/kJ = ${Pt(a,4)} kJ/mol</p>
    <p class="note">${i<0?B.equation_energy.absorb+" "+B.cards.endothermic:B.equation_energy.release} ${se(n.q_note)}</p>
  </div>`}function sx(n){return br[n.s==="n"?"n":`${n.s}-${n.A}`].mass_u}function Bp(n,e,t,s){let i=Jt[n.id],a=rn("div","item-body"),r=i.note?`<p class="note">${se(i.note)}</p>`:"";return i.blank?e==="elements"?ax(i,a,t,s,r):ix(i,a,t,s,r,e):(a.innerHTML=`${e==="elements"?`<p class="words">${As(wr(i.lhs,"lhs"))} make ${wr(i.rhs,"rhs")}.</p>`:""}${Cr(i,null)}<div class="check">${kp(i,null,null)}</div><p class="note">${B.cards.net}</p>${r}${e==="genchem"?Op(i):""}`,t.done||(t.done=!0,s(t)),a)}function Gu(){let n=rn("p","feedback");return n.setAttribute("aria-live","polite"),n}function Xl(n){return n.done?"":n.tries?De(B.tries.tries_left,{n:n.tries}):""}function ix(n,e,t,s,i,a){let r=n.blank,l=Fp(n,r),o=`blank-${n.id}`,c=r.hide==="A"?l.A:r.hide==="Z"?l.Z:l.s;e.innerHTML=`<p class="prompt" id="${o}-prompt">${B.nuclear["prompt_"+r.hide]}</p>${Cr(n,r,o)}`;let h=rn("div","check");h.setAttribute("aria-live","off");let d=rn("div","answer-row"),u=rn("button","btn primary","Check");u.type="button",d.appendChild(u);let p=rn("span","tries muted small");d.appendChild(p);let g=Gu();e.append(d,h,g);let x=rn("div","worked");e.appendChild(x),i&&e.insertAdjacentHTML("beforeend",i);let m=rn("div");e.appendChild(m);let f=e.querySelector("input");f.setAttribute("aria-describedby",`${o}-prompt`);let A=()=>{let S=f.value.trim().replace("\u2212","-");return/^[+-]?\d+$/.test(S)?parseInt(S,10):null},C=()=>{let S=r.hide==="symbol"?null:A();h.innerHTML=kp(n,r,S)},y=()=>{let S=n[r.side],v=R=>S.reduce((I,P,O)=>I+(O===r.index?0:(R==="A"?fa(P):ma(P))*P.n),0),w=ku(r.side==="rhs"?n.lhs:n.rhs);return r.hide==="A"?De(B.nuclear.worked_A,{left:w.a,others:v("A"),answer:l.A}):r.hide==="Z"?De(B.nuclear.worked_Z,{left:Yt(w.z),others:Yt(v("Z")),answer:l.Z}):De(B.nuclear.worked_symbol,{answer_z:l.Z,name:Un(l.s),answer:l.s})},b=S=>{t.done=!0,t.revealed=S,f.value=String(c),f.readOnly=!0,u.disabled=!0,C(),x.innerHTML=`<p class="live">${y()}</p>`,g.innerHTML=S?`<b class="no">${B.tries.revealed}</b>`:`<b class="ok">${B.tries.right}</b>`,a==="genchem"&&(m.innerHTML=Op(n)),p.textContent="",s(t)},M=()=>{if(t.done)return;let S;if(r.hide==="symbol"){let v=f.value.trim();if(!v){g.textContent=B.tries.empty;return}if(S=v.charAt(0).toUpperCase()+v.slice(1).toLowerCase(),S===c)return b(!1);t.tries++;let w=qt[S];g.textContent=(w?De(B.nuclear.wrong_symbol,{guess:S,name:w.name,z:w.Z,needed:l.Z}):De(B.nuclear.unknown_symbol,{guess:v}))+" "+B.tries.try_again}else{if(S=A(),f.value.trim()===""){g.textContent=B.tries.empty;return}if(S===null){g.textContent=B.tries.whole_number;return}if(S===c)return b(!1);t.tries++;let v=r.hide,w=ku(r.side==="rhs"?n.lhs:n.rhs),R=n[r.side].reduce((P,O,L)=>P+(L===r.index?S*O.n:(v==="A"?fa(O):ma(O))*O.n),0),I={guess:Yt(S),left:Yt(v==="A"?w.a:w.z),right:Yt(R)};r.side==="lhs"&&([I.left,I.right]=[I.right,I.left]),g.textContent=De(B.nuclear["wrong_"+v],I)+" "+B.tries.try_again}if(t.tries>=Er)return b(!0);p.textContent=Xl(t),s(t),f.select()};return u.addEventListener("click",M),f.addEventListener("keydown",S=>{S.key==="Enter"&&(S.preventDefault(),M())}),f.addEventListener("input",C),C(),p.textContent=Xl(t),t.done&&b(t.revealed),e}function ax(n,e,t,s,i){let a=n.blank,r=Fp(n,a),l=I=>I.filter(P=>"s"in P),o=I=>l(I).map(P=>({n:P.n,z:P.Z,nn:P.A-P.Z})),c=(I,P)=>{let O=I.map(z=>z.n>1?`${z.n} \xD7 ${z[P]}`:`${z[P]}`),L=I.reduce((z,j)=>z+j.n*j[P],0);return`${O.join(" + ")} = ${L}`},h=o(n.lhs),{ask:d,nuclide:u,answer:p,prompt:g}=Zl(n.id,"elements"),x=`count-${n.id}`;e.innerHTML=`<p class="words">${As(wr(n.lhs,"lhs"))} make ${wr(n.rhs,"rhs")}.</p>
    <div class="counts"><div class="count-head">${B.elements.before}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(h,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(h,"nn")} neutrons</span></div></div>
    <p class="prompt"><label for="${x}">${g}</label></p>`;let m=rn("div","answer-row");m.innerHTML=`<input class="blank num wide" id="${x}" inputmode="numeric" autocomplete="off"><span class="unit">${d==="neutrons"?"neutrons":"protons"}</span>`;let f=rn("button","btn primary","Check");f.type="button",m.appendChild(f);let A=rn("span","tries muted small");m.appendChild(A);let C=Gu(),y=rn("div","worked");e.append(m,C,y),i&&e.insertAdjacentHTML("beforeend",i);let b=m.querySelector("input"),M=()=>{let I=[];for(let P of n.rhs)P.p==="positron"&&I.push(B.conversions.positron);for(let P of n.rhs)P.p==="electron"&&I.push(B.conversions.electron_emitted);for(let P of n.lhs)P.p==="electron"&&I.push(B.conversions.electron_captured);return[...new Set(I)].join(" ")},S=()=>{if(d==="free")return B.elements.worked_free_neutron;if(d==="neutrons")return De(B.elements.worked_neutrons,{nuclide:As(u),a:r.A,z:r.Z,answer:p});let I=h.reduce((O,L)=>O+L.n*L.z,0),P=n.rhs.reduce((O,L,z)=>O+(z===a.index||!("s"in L)?0:L.n*L.Z),0);return De(B.elements.worked_protons,{left:I,others:P,conversion:M(),answer:p,name:Un(r.s)})},v=()=>{let I=o(n.rhs);return`<div class="counts"><div class="count-head">${B.elements.after}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(I,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(I,"nn")} neutrons</span></div></div>${Cr(n,null)}`},w=I=>{t.done=!0,t.revealed=I,b.value=String(p),b.readOnly=!0,f.disabled=!0;let P=d==="free"?B.elements.right_free_neutron:d==="neutrons"?De(B.elements.right_neutrons,{a:r.A,z:r.Z,answer:p}):De(B.elements.right_protons,{answer:p,name:Un(r.s)});C.innerHTML=I?`<b class="no">${B.tries.revealed}</b>`:`<b class="ok">${P}</b>`,y.innerHTML=`${I?`<p class="live">${S()}</p>`:""}${v()}`,A.textContent="",s(t)},R=()=>{if(t.done)return;let I=b.value.trim();if(!I){C.textContent=B.tries.empty;return}if(!/^\d+$/.test(I)){C.textContent=B.tries.whole_number;return}if(parseInt(I,10)===p)return w(!1);t.tries++;let O=d==="neutrons"?B.elements.hint_neutrons:De(B.elements.hint_protons,{conversion:M()});if(C.textContent=`${B.tries.try_again} ${d==="free"?"":O}`.trim(),t.tries>=Er)return w(!0);A.textContent=Xl(t),s(t),b.select()};return f.addEventListener("click",R),b.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),R())}),A.textContent=Xl(t),t.done&&w(t.revealed),e}function Wu({prompt:n,options:e,why:t,wrong:s},i,a){let r=rn("div","item-body"),l=`q-${Math.random().toString(36).slice(2,8)}`;r.innerHTML=`<p class="prompt" id="${l}">${n}</p>`;let o=rn("div","options");o.setAttribute("role","group"),o.setAttribute("aria-labelledby",l);let c=Gu(),h=rn("p","tries muted small");i.order=i.order||e.map((p,g)=>g).sort(()=>Math.random()-.5);let d=i.order.map(p=>{let g=e[p],x=rn("button","opt",g.html);return x.type="button",x.setAttribute("aria-pressed","false"),x._right=!!g.right,x.addEventListener("click",()=>{if(!i.done){if(g.right)return u(!1,x);if(i.tries++,x.disabled=!0,x.dataset.state="wrong",x.setAttribute("aria-pressed","true"),i.wrongs=[...i.wrongs||[],p],c.innerHTML=`<b class="no">${typeof s=="function"?s(g):s}</b> ${B.tries.try_again}`,i.tries>=Er)return u(!0);h.textContent=De(B.tries.tries_left,{n:i.tries}),a(i)}}),o.appendChild(x),{btn:x,o:g,i:p}});function u(p,g){i.done=!0,i.revealed=p;for(let x of d)x.btn.disabled=!0,x.o.right&&(x.btn.dataset.state="right",x.btn.setAttribute("aria-pressed",g?"true":"false"));c.innerHTML=`${p?`<b class="no">${B.tries.revealed}</b>`:`<b class="ok">${B.tries.right}</b>`} ${t}`,h.textContent="",a(i)}if(r.append(o,c,h),i.wrongs)for(let p of d)i.wrongs.includes(p.i)&&(p.btn.disabled=!0,p.btn.dataset.state="wrong");return i.done?u(i.revealed,null):i.tries&&(h.textContent=De(B.tries.tries_left,{n:i.tries})),r}var rx=n=>n.sources.filter((e,t)=>t===0||!n.shares||(n.shares[e]||0)>=(vt._about.letter_share||0)),ox=n=>n>=.05?`about ${Math.round(n*100/5)*5}%`:"less than 5%",va={bigbang:{letter:"B",color:"#74a3e8",pattern:"none"},cosmicray:{letter:"R",color:"#c9a227",pattern:"dots"},lowmass:{letter:"L",color:"#e48d55",pattern:"diag"},massive:{letter:"M",color:"#e8879d",pattern:"cross"},whitedwarf:{letter:"W",color:"#8fc9e8",pattern:"vert"},merger:{letter:"N",color:"#b19ae6",pattern:"rdiag"},none:{letter:"X",color:"#9ea7ae",pattern:"horiz"}};function zp(n){return n===1?[1,1]:n===2?[1,18]:n<=10?[2,n<=4?n-2:n+8]:n<=18?[3,n<=12?n-10:n]:n<=36?[4,n-18]:n<=54?[5,n-36]:n<=86?n>=57&&n<=71?[9,n-54]:[6,n<57?n-54:n-68]:n>=89&&n<=103?[10,n-86]:[7,n<89?n-86:n-100]}function Vp(n,{onSelect:e}={}){let t=ls.has(vt._about.status);n.innerHTML=`
    <div class="pt-head">
      <button type="button" class="btn toggle" id="pt-origin" aria-pressed="false">Color by origin</button>
      ${t?`<span class="badge draft" id="pt-draft" title="${se(vt._about.source)}">Draft data</span>`:""}
      <span class="muted small pt-key">Number in each cell: atomic number. <span class="mk-made" aria-hidden="true"></span> made by this star \xB7 <span class="mk-rel" aria-hidden="true"></span> released when it dies</span>
    </div>
    <div class="pt-legend" id="pt-legend" hidden></div>
    <div class="pt-scroll"><div class="pt-grid" id="pt-grid" role="group" aria-label="Periodic table. Use the arrow keys to move between elements."></div></div>
    <div class="pt-card" id="pt-card"></div>`;let s=n.querySelector("#pt-grid"),i=n.querySelector("#pt-card"),a=n.querySelector("#pt-legend"),r=n.querySelector("#pt-origin"),l=new Map;for(let b of bi){let[M,S]=zp(b.Z),v=document.createElement("button");v.type="button",v.className="pt-el",v.dataset.z=b.Z,v.style.gridRow=String(M),v.style.gridColumn=String(S);let w=Si[b.Z].sources[0];v.dataset.origin=w,v.innerHTML=`<span class="z">${b.Z}</span><span class="sym">${b.symbol}</span><span class="code" aria-hidden="true">${rx(Si[b.Z]).map(R=>va[R].letter).join("")}</span>`,v.tabIndex=b.Z===1?0:-1,v.addEventListener("click",()=>y(b.Z,!0)),s.appendChild(v),l.set(b.Z,v)}for(let[b,M]of[[6,"57\u201371"],[7,"89\u2013103"]]){let S=document.createElement("span");S.className="pt-gap",S.style.gridRow=String(b),S.style.gridColumn="3",S.textContent=M,S.setAttribute("aria-hidden","true"),s.appendChild(S)}a.innerHTML=Object.entries(vt.categories).map(([b,M])=>`<span class="lg"><i class="sw" data-origin="${b}" aria-hidden="true"></i><b>${va[b].letter}</b> ${se(M)}</span>`).join("")+`<span class="muted small">Letters in a cell: each source with at least ${Math.round((vt._about.letter_share||0)*100)}% of the element, largest first. Fill: main source.${vt._about.status==="sourced"?" Shares measured from the chart; see About.":""}${t?" Draft data: written from memory of the published chart, not yet checked.":""}</span>`;let o=new Map(bi.map(b=>[b.Z,zp(b.Z)]));function c(b,M,S,v){let w=null,R=1e9;for(let[I,[P,O]]of o){if(S&&Math.sign(P-b)!==S||v&&(P!==b||Math.sign(O-M)!==v))continue;let L=S?Math.abs(P-b)*100+Math.abs(O-M):Math.abs(O-M);L<R&&(R=L,w=I)}return w}s.addEventListener("keydown",b=>{let M=Number(b.target.dataset&&b.target.dataset.z);if(!M)return;let[S,v]=o.get(M),w=null;b.key==="ArrowRight"?w=c(S,v,0,1)||(M<118?M+1:null):b.key==="ArrowLeft"?w=c(S,v,0,-1)||(M>1?M-1:null):b.key==="ArrowDown"?w=c(S,v,1,0):b.key==="ArrowUp"?w=c(S,v,-1,0):b.key==="Home"?w=1:b.key==="End"&&(w=118),w&&(b.preventDefault(),h(w))});function h(b){for(let S of l.values())S.tabIndex=-1;let M=l.get(b);M.tabIndex=0,M.focus()}let d=new Map,u=new Set,p=new Set,g=!1,x=null;r.addEventListener("click",()=>m(!g));function m(b){g=b,r.setAttribute("aria-pressed",String(b)),n.classList.toggle("by-origin",b),a.hidden=!b}function f(b){let M=d.get(b.symbol),S=Si[b.Z].sources.map(w=>vt.categories[w]).join("; "),v=M?De(B.periodic.made_at,{stage:M}):u.has(b.symbol)?B.periodic.released_at_end:B.periodic.not_made;return`${b.name}, ${b.symbol}, atomic number ${b.Z}. ${v} Origin: ${S}.`}function A(){for(let b of bi){let M=l.get(b.Z);M.classList.toggle("made",d.has(b.symbol)),M.classList.toggle("released",!d.has(b.symbol)&&u.has(b.symbol)),M.setAttribute("aria-label",f(b))}x&&C(x)}function C(b){let M=bi[b-1],S=Si[b],v=d.get(M.symbol),w=v?De(B.periodic.made_at,{stage:v}):u.has(M.symbol)?B.periodic.released_at_end:B.periodic.not_made,R=t&&ei()?` <span class="rv">${se(vt._about.status)}: ${se(vt._about.source)}</span>`:"";i.innerHTML=`<div class="pt-card-in">
      <div class="big-sym"><span class="z">${M.Z}</span>${M.symbol}</div>
      <div><h3>${se(M.name)}</h3>
      <p>Atomic number ${M.Z}: ${M.Z} ${M.Z===1?"proton":"protons"} in each nucleus.</p>
      <p>${w}${p.has(M.symbol)?" "+B.periodic.fuel_note:""}</p>
      <p>Cosmic origin, main source first${t?' <span class="badge draft">Draft data</span>':""}:</p>
      <ul class="origin-list">${S.sources.map(I=>`<li><i class="sw" data-origin="${I}" aria-hidden="true"></i><b>${va[I].letter}</b> ${se(vt.categories[I])}${S.sources.length>1&&S.shares?` <span class="muted">(${ox(S.shares[I])})</span>`:""}</li>`).join("")}</ul>${S.note?`<p class="small muted">${se(S.note)}</p>`:""}${R}</div></div>`}function y(b,M){x=b;for(let S of l.values())S.classList.toggle("selected",Number(S.dataset.z)===b);C(b),e&&e(b,M)}return{set(b,M,S){d=b,u=M,p=S||new Set,A()},select:y,setOrigin:m,get originOn(){return g},bySymbol:b=>qt[b]}}var Hp="http://www.w3.org/2000/svg",Kt=(n,e={},t)=>{let s=document.createElementNS(Hp,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},cs=(n,e,t,s,i={})=>{let a=Kt("text",{x:e,y:t,...i},n);return a.textContent=s,a},bt={grid:"#2A323A",axis:"#8B949C",ink:"#ECE8DF",ink2:"#A7AFB6",curve:"#E3A535",curve2:"#6FA8E8",surface:"#12161A",neg:"#E0816A"};function lx(n){let e=Math.LN2/ye.ni56_half_life.value,t=Math.LN2/ye.co56_half_life.value,s=Jt.d1.q_MeV,i=Jt.d2.q_MeV,a=Math.exp(-e*n),r=e/(t-e)*(Math.exp(-e*n)-Math.exp(-t*n));return(e*a*s+t*r*i)/(e*s)}function $u(n){let o=De(B.lightcurve.description,{days:"400 days"}),c=Kt("svg",{viewBox:"0 0 380 210",role:"img","aria-label":o},n),h=-3,d=0,u=m=>52+m/400*314,p=m=>14+(d-Math.log10(Math.max(m,1e-6)))/(d-h)*156;for(let m=h;m<=d;m++)Kt("line",{x1:52,x2:366,y1:p(10**m),y2:p(10**m),stroke:bt.grid},c),cs(c,46,p(10**m)+4,m===0?"1":`10${Wl(m)}`,{"text-anchor":"end","font-size":12,fill:bt.axis});for(let m=0;m<=400;m+=100)Kt("line",{x1:u(m),x2:u(m),y1:p(10**h),y2:p(10**h)+4,stroke:bt.axis},c),cs(c,u(m),188,`${m}`,{"text-anchor":"middle","font-size":12,fill:bt.axis});cs(c,418/2,204,B.lightcurve.x,{"text-anchor":"middle","font-size":12,fill:bt.ink2});let g="";for(let m=0;m<=200;m++){let f=m/200*400;g+=`${m?"L":"M"}${u(f).toFixed(1)} ${p(lx(f)).toFixed(1)}`}Kt("path",{d:g,fill:"none",stroke:bt.curve,"stroke-width":2.2},c);for(let[m,f]of[["ni56_half_life","Ni-56"],["co56_half_life","Co-56"]]){let A=ye[m].value,C=u(A);Kt("line",{x1:C,x2:C,y1:14,y2:p(10**h),stroke:bt.curve2,"stroke-dasharray":"3 3"},c),cs(c,C+4,26+(f==="Co-56"?14:0),`${f} half-life, ${Fe(A)} ${ye[m].unit}`,{"font-size":11,fill:bt.curve2})}let x=document.createElement("p");return x.className="muted small",x.textContent=`${B.lightcurve.y}. ${o}`,n.appendChild(x),c}function qu(n){let e={w:372,h:200,l:36,r:14,t:16,b:40,xMax:200},t=Math.log10(e.xMax),s=m=>m<=1?0:Math.sqrt(1-1/m),i=m=>e.l+Math.log10(Math.max(1,Math.min(e.xMax,m)))/t*(e.w-e.l-e.r),a=m=>e.t+(1-m)*(e.h-e.t-e.b),r=m=>Math.pow(10,Math.min(1,Math.max(0,(m-e.l)/(e.w-e.l-e.r)))*t),l=Kt("svg",{viewBox:`0 0 ${e.w} ${e.h}`,role:"slider",tabindex:"0","aria-label":`${B.clockplot.description} Use the left and right arrow keys to read values.`,"aria-valuemin":1,"aria-valuemax":e.xMax,"aria-orientation":"horizontal"},n);for(let m of[0,.5,1])Kt("line",{x1:e.l,x2:e.w-e.r,y1:a(m),y2:a(m),stroke:bt.grid},l),cs(l,e.l-8,a(m)+4,m===.5?"0.5":String(m),{"text-anchor":"end","font-size":12,fill:bt.axis});for(let m of[1,2,5,10,20,50,100,200])Kt("line",{x1:i(m),x2:i(m),y1:a(0),y2:a(0)+4,stroke:bt.axis},l),cs(l,i(m),e.h-e.b+18,String(m),{"text-anchor":"middle","font-size":12,fill:bt.axis});cs(l,(e.l+e.w-e.r)/2,e.h-6,B.clockplot.x,{"text-anchor":"middle","font-size":12,fill:bt.ink2});let o="";for(let m=0;m<=140;m++){let f=m/140,A=Math.pow(10,t*f*f);o+=`${m?"L":"M"}${i(A).toFixed(2)} ${a(s(A)).toFixed(2)}`}Kt("path",{d:o,fill:"none",stroke:bt.curve,"stroke-width":2,"stroke-linejoin":"round"},l);let c=Kt("g",{visibility:"hidden"},l),h=Kt("line",{y1:e.t,y2:a(0),stroke:"#5B6672"},c),d=Kt("circle",{r:4,fill:bt.ink,stroke:bt.surface,"stroke-width":2},c),u=document.createElement("p");u.className="live",u.textContent=`${B.clockplot.y}: move over the plot, or focus it and use the arrow keys.`,n.appendChild(u);let p=10;function g(m){p=Math.min(e.xMax,Math.max(1,m));let f=s(p),A=i(p);c.setAttribute("visibility","visible"),h.setAttribute("x1",A),h.setAttribute("x2",A),d.setAttribute("cx",A),d.setAttribute("cy",a(f)),u.textContent=`At ${Fe(p,3)} horizon radii: a clock runs at ${f.toFixed(3)} seconds per second of a distant clock (\u221A(1 \u2212 1/${Fe(p,3)}) = ${f.toFixed(3)}).`,l.setAttribute("aria-valuenow",Fe(p,3)),l.setAttribute("aria-valuetext",`${Fe(p,3)} horizon radii: a clock runs at ${f.toFixed(3)} seconds per second of a distant clock`)}let x=m=>{let f=l.getBoundingClientRect();return r((m.clientX-f.left)/f.width*e.w)};return l.addEventListener("pointermove",m=>g(x(m))),l.addEventListener("focus",()=>g(p)),l.addEventListener("keydown",m=>{let f=m.shiftKey?.1:.02;m.key==="ArrowLeft"&&(g(Math.pow(10,Math.log10(p)-f)),m.preventDefault()),m.key==="ArrowRight"&&(g(Math.pow(10,Math.log10(p)+f)),m.preventDefault())}),l}function Gp(n,e){let t=[];for(let y of e.stages)for(let b of y.reactions)Jt[b].kind!=="net"&&t.push({st:y,r:Jt[b]});let s=380,i=220,a=44,r=8,l=12,o=46,c=Math.max(...t.map(y=>y.r.q_MeV)),h=Math.min(0,...t.map(y=>y.r.q_MeV)),d=Math.ceil(c/2)*2,u=Math.floor(h/2)*2,p=y=>l+(d-y)/(d-u)*(i-l-o),g=(s-a-r)/t.length,x=t.filter(y=>y.r.q_MeV<0).map(y=>y.r.id).join(", "),m=`Bar chart of ${t.length} reaction energies in MeV, by stage. Most are positive (energy released); ${x?`these absorb energy: ${x}`:"none absorb energy"}.`,f=Kt("svg",{viewBox:`0 0 ${s} ${i}`,role:"img","aria-label":m},n);for(let y=u;y<=d;y+=2)Kt("line",{x1:a,x2:s-r,y1:p(y),y2:p(y),stroke:y===0?bt.axis:bt.grid},f),cs(f,a-6,p(y)+4,`${Yt(y)}`,{"text-anchor":"end","font-size":11,fill:bt.axis});cs(f,10,l+(i-l-o)/2,"MeV",{"font-size":11,fill:bt.ink2,transform:`rotate(-90 10 ${l+(i-l-o)/2})`,"text-anchor":"middle"});let A=null;t.forEach((y,b)=>{let M=y.r.q_MeV,S=a+b*g;Kt("rect",{x:S+1,width:Math.max(1,g-2),y:Math.min(p(M),p(0)),height:Math.abs(p(M)-p(0)),fill:M<0?bt.neg:bt.curve},f).appendChild(Object.assign(document.createElementNS(Hp,"title"),{textContent:`${y.r.id}: ${Fe(M,4)} MeV`})),y.st!==A&&(A=y.st,Kt("line",{x1:S,x2:S,y1:p(u),y2:i-o+6,stroke:bt.grid},f),cs(f,S+2,i-o+18,B.stages[y.st.id].short,{"font-size":10.5,fill:bt.ink2}))});let C=document.createElement("p");return C.className="muted small",C.textContent=m,n.appendChild(C),f}var us=n=>document.getElementById(n),cx=n=>n.map(e=>Un(e)),Wp=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`;function $p(n,e){let t=new Map;n.beats.forEach((a,r)=>{if(!(a.kind!=="stage"||r>e))for(let l of a.stage.products)t.has(l)||t.set(l,B.stages[a.stage.id].name.toLowerCase())});let s=n.beats.findIndex(a=>a.kind==="nebula"||a.kind==="supernova"),i=new Set;if(e>=s)for(let a of vt.elements)a.sources.includes(n.star.origin_category)&&!t.has(a.symbol)&&i.add(a.symbol);return{made:t,released:i,fuel:new Set([n.star.stages[0].fuel])}}function qp({mode:n,onGoto:e,onChange:t,reachedEnd:s=()=>!1}){let i=document.querySelector(".panel"),a=["star","eq","table","hr"].concat(n==="genchem"?["energy","light"]:[]);for(let N of["energy","light"]){let k=us("tab-"+N);k&&(k.hidden=!a.includes(N))}let r="star",l=!1;function o(N,k=!1){r=N;for(let $ of a){let G=$===N,ie=us("tab-"+$);ie.setAttribute("aria-selected",G?"true":"false"),ie.tabIndex=G?0:-1,us("panel-"+$).hidden=!G,G&&k&&ie.focus()}}a.forEach((N,k)=>{let $=us("tab-"+N);$.addEventListener("click",()=>{l=!0,o(N)}),$.addEventListener("keydown",G=>{G.key==="ArrowRight"&&(l=!0,o(a[(k+1)%a.length],!0),G.preventDefault()),G.key==="ArrowLeft"&&(l=!0,o(a[(k+a.length-1)%a.length],!0),G.preventDefault())})}),o("star");let c=Vp(us("panel-table")),h=null,d=null,u=null,p=-1,g=null,x=()=>h.state,m=N=>{let k=h.state.get(N.key);return k||(k={tries:0,done:!1,revealed:!1},h.state.set(N.key,k)),k},f=us("eq-now"),A=us("eq-list");function C(N){let k=N.beat,$=k.items.indexOf(N)+1,G=k.items.length,ie=`${k.name} \xB7 ${$} of ${G}`;return N.kind==="reaction"?{where:ie,title:Jt[N.id].label}:N.kind==="card"?{where:ie,title:N.id==="summary"?B.endings.summary.name:B.cards[N.id].title}:N.kind==="halflife"?{where:ie,title:"Half-life"}:{where:ie,title:"Where it came from"}}function y(N,k){u=N;let $=m(N),G=document.createElement("div");G.className="card"+(k?" focus":""),G.dataset.key=N.key;let{where:ie,title:le}=C(N);G.innerHTML=`<div class="card-where muted small">${se(ie)}</div><h3 class="card-label">${se(le)}</h3>`;let Ee=document.createElement("div");Ee.className="after-actions";let Ae=()=>{if(Ee.replaceChildren(),!N.needs||!$.done||!s()||N.beat===h.beats[h.beats.length-1])return;let te=S().filter(Me=>Me.needs&&Me!==N&&!(h.state.get(Me.key)||{}).done),me=te[0]||h.beats[h.beats.length-1].items[0],Oe=document.createElement("button");Oe.type="button",Oe.className="btn small-btn",Oe.textContent=te.length?`Next open item (${te.length} left): ${C(me).where}: ${C(me).title}`:"All done: back to the summary",Oe.addEventListener("click",()=>{e&&e(me)}),Ee.appendChild(Oe)},We=()=>{M(),Ae(),t&&t(N,$)},W;N.kind==="reaction"?W=Bp(N,n,$,We):N.kind==="card"?W=v(N,$,We):N.kind==="halflife"?W=R(N,$,We):W=I(N,$,We),G.appendChild(W),G.appendChild(Ee),Ae(),f.replaceChildren(G),M()}function b(N){if(!N){u&&u.beat!==d.current&&(u=null,f.innerHTML=`<p class="muted">${se(B.cards.no_item)}</p>`);return}if(N===u){let $=f.firstElementChild;$&&$.classList.toggle("focus",!0);return}let k=f.firstElementChild;if(k&&u&&k.contains(document.activeElement)&&!m(u).done){g=N;return}g=null,y(N,!0),l||o("eq")}document.addEventListener("focusout",()=>setTimeout(()=>{if(g&&!f.contains(document.activeElement)){let N=g;g=null,y(N,N===d.item)}},0));function M(){if(!h)return;let N=[];for(let k of h.beats){if(!k.items.length)continue;let $=k.items.map(G=>{let ie=h.state.get(G.key),le=ie&&ie.done,Ee=G.needs?le?ie.revealed?"shown":"done":"to do":le?"read":"not yet",{title:Ae}=C(G);return`<li><button type="button" class="itembtn${G===u?" current":""}" data-key="${G.key}"><span class="st st-${Ee.replace(" ","")}">${Ee}<span class="sr-only">:</span></span>${se(Ae)}</button></li>`}).join("");N.push(`<li class="grp"><span class="grp-name">${se(k.name)}</span><ul>${$}</ul></li>`)}A.innerHTML=`<ul class="itemlist">${N.join("")}</ul>`}A.addEventListener("click",N=>{let k=N.target.closest(".itembtn");if(!k)return;let $=S().find(G=>G.key===k.dataset.key);$&&e&&e($)});let S=()=>h.beats.flatMap(N=>N.items);function v(N,k,$){let G=document.createElement("div");G.className="item-body";let ie=B.cards[N.id],le=h.star;if(N.id==="summary")G.innerHTML=P(),O(G);else{if(G.innerHTML=`<p>${De(ie.text,{},{html:!0})}</p>`,N.id==="pressure"&&G.insertAdjacentHTML("beforeend",`<div class="formula">${gn("ideal_gas")}</div><p class="note">${De(ie.after,{},{html:!0})}</p>`),N.id==="pauli"&&G.insertAdjacentHTML("beforeend",`<p class="note">${De(ie.after,{},{html:!0})}</p><p class="live">Limit: ${pt(ye.chandrasekhar_limit)}. This white dwarf: ${pt(le.ending.remnant_mass)}.</p>`),N.id==="iron_limit"&&n==="genchem"){let Ee=document.createElement("div");Ee.className="chart",Ee.innerHTML=`<h4 class="card-label">${se(B.cards.iron_chart.title)}</h4><p class="note">${se(B.cards.iron_chart.text)}</p>`,Gp(Ee,le),G.appendChild(Ee)}if(N.id==="lightcurve"){let Ee=document.createElement("div");Ee.className="chart",$u(Ee),G.appendChild(Ee)}if(N.id==="horizon"&&G.insertAdjacentHTML("beforeend",w()),N.id==="neutronstar"&&G.insertAdjacentHTML("beforeend",`<p class="live">Mass: ${pt(le.ending.remnant_mass)}. Radius: about ${pt(ye.neutron_star_radius)}.</p>`),N.id==="clock"){G.insertAdjacentHTML("beforeend",`<div class="formula">${gn("clock")}</div>`);let Ee=document.createElement("div");Ee.className="chart plot",qu(Ee),G.appendChild(Ee)}}return(!k.done||N.id==="summary")&&(k.done=!0,setTimeout($,0)),G}function w(){let N=h.star,k=N.ending.remnant_mass,$=ti(N),G=ye.gravitational_constant,ie=ye.speed_of_light,le=ye.solar_mass;return`<div class="formula">${gn("horizon")}</div>
      <p class="live">M = ${pt(k)} \xD7 ${Pt(le.value,6)} kg = ${Pt(k.value*le.value,4)} kg<br>
      r<sub>s</sub> = 2 \xD7 ${Pt(G.value,5)} m<sup>3</sup> kg<sup>\u22121</sup> s<sup>\u22122</sup> \xD7 ${Pt(k.value*le.value,4)} kg \xF7 (${Fe(ie.value,9)} m/s)<sup>2</sup> = ${Fe($*1e3,4)} m = ${Fe($,3)} km</p>
      <p class="note">Check: ${pt(ye.horizon_radius_per_solar_mass)} \xD7 ${Fe(k.value)} = ${Fe(ye.horizon_radius_per_solar_mass.value*k.value,3)} km.</p>`}function R(N,k,$){let G=Dp(N.id),ie=G.options.map(Ee=>({html:se(Ee.text),right:Ee.right})),le=Wu({prompt:se(G.prompt),options:ie,why:G.why,wrong:"Not quite."},k,$);return le.insertAdjacentHTML("afterbegin",`<div class="formula">${gn("halflife")}</div>`),le}function I(N,k,$){let G=Up(N.id),ie=G.options.map(Ae=>({html:`<i class="sw" data-origin="${Ae.key}" aria-hidden="true"></i><b>${va[Ae.key].letter}</b> ${se(Ae.name)}`,right:Ae.right})),le=ls.has(vt._about.status)?' <span class="badge draft">Draft data</span>':"";return Wu({prompt:se(G.prompt)+le,options:ie,why:G.right,wrong:G.wrong},k,$)}function P(){let{made:N,released:k}=$p(h,h.beats.length),$=[...N.keys()],G=[...k],ie=new Map;for(let W of vt.elements){if(N.has(W.symbol)||k.has(W.symbol)||W.sources.length===1&&W.sources[0]==="none")continue;let te=W.sources[0];ie.has(te)||ie.set(te,[]),ie.get(te).push(W.symbol)}let le=W=>`<span class="chip-el" title="${se(qt[W].name)}">${W}</span>`,Ee=ls.has(vt._about.status)?' <span class="badge draft">Draft data</span>':"",Ae=S().filter(W=>W.needs&&!(h.state.get(W.key)||{}).done),We=Ae.length?`<div class="open"><p><b>${Ae.length} ${Ae.length===1?"item is":"items are"} still open.</b> Finish ${Ae.length===1?"it":"them"} to complete this star:</p><ul>${Ae.slice(0,5).map(W=>`<li><button type="button" class="btn small-btn" data-goto="${W.key}">${se(C(W).where)}: ${se(C(W).title)}</button></li>`).join("")}</ul>${Ae.length>5?`<p class="small muted">and ${Ae.length-5} more, listed under \u201CEverything in this run\u201D.</p>`:""}</div>`:"";return`<p>${se(B.summary.made)}</p><p class="chips">${$.map(le).join("")}</p>
      <p class="muted small">${se(Wp(cx($)))}.</p>
      <p>${De(B.summary.released,{category:se(vt.categories[h.star.origin_category])})}${Ee}</p><p class="chips">${G.map(le).join("")}</p>
      <p>${se(B.summary.cannot)}${Ee}</p>
      ${[...ie.entries()].map(([W,te])=>`<div class="grp-cannot"><span class="lg"><i class="sw" data-origin="${W}" aria-hidden="true"></i><b>${va[W].letter}</b> ${se(vt.categories[W])}</span><p class="chips">${te.map(le).join("")}</p></div>`).join("")}
      <p class="muted small">${se(B.summary.none_category)}</p>
      ${We}<div id="finish-note"></div>`}function O(N){N.addEventListener("click",k=>{let $=k.target.closest("[data-goto]");if(!$)return;let G=S().find(ie=>ie.key===$.dataset.goto);G&&e&&e(G)})}function L(N){let k=h.star,$=us("star-info"),G=`${se(k.label)}: ${se(k.like)}`;if(N.kind==="stage"){let ie=N.stage,le=qt[ie.fuel],Ee=ye.keV_to_K.value,Ae=ie.core_temperature.value/Ee,We=ie.radius.value*ye.solar_radius.value;$.innerHTML=`<div class="card focus-able" data-focus="stage">
        <div class="card-where muted small">${G}</div>
        <h3 class="card-label">${se(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Fuel</span><span class="num">${se(le.name)} (${le.symbol})</span></div>
          <div class="row"><span class="name">Products</span><span class="num">${se(Wp(ie.products.map(W=>qt[W].name)))}</span></div>
          <div class="row"><span class="name">Core temperature</span><span class="num">${pt(ie.core_temperature)}</span></div>
          <div class="row"><span class="name">Time spent in this stage</span><span class="num">${pt(ie.duration)}</span></div>
          <div class="row"><span class="name">Radius of the star</span><span class="num">${pt(ie.radius)}</span></div>
          <div class="row"><span class="name">Surface temperature</span><span class="num">${pt(ie.surface_temperature)}</span></div>
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        <p class="live">Radius: ${Fe(ie.radius.value)} \xD7 ${pt(ye.solar_radius)} = ${Fe(We,4)} km</p>
        ${n==="genchem"?`<p class="live">Core temperature as an energy: ${Fe(ie.core_temperature.value,3)} K \xF7 ${pt(ye.keV_to_K)} = ${Fe(Ae,3)} keV</p>`:""}
        <p class="note">${se(ie.remark||B.stages[ie.id].remark)}${ie.note?" "+se(ie.note):""}</p>
      </div>`}else{let ie=k.ending,le="";if(["whitedwarf","beyond","summary","nebula"].includes(N.kind)&&ie.remnant==="white dwarf"&&(le=`<div class="row"><span class="name">Radius</span><span class="num">${pt(Mi(k))}</span></div><div class="row"><span class="name">Earth's radius, for size</span><span class="num">${pt(ye.earth_radius)}</span></div>`),ie.remnant==="neutron star"&&["neutronstar","beyond","summary"].includes(N.kind)&&(le=`<div class="row"><span class="name">Radius</span><span class="num">${pt(ye.neutron_star_radius)}</span></div>`),ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)&&(le=`<div class="row"><span class="name">Horizon radius</span><span class="num">${Fe(ti(k),3)} km</span></div>`),$.innerHTML=`<div class="card">
        <div class="card-where muted small">${G}</div>
        <h3 class="card-label">${se(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Ending</span><span class="num">${se(As(ie.event))}, leaving a ${se(ie.remnant)}${ls.has(ie.status)&&ei()?` <span class="rv">${ie.status}: ${se(ie.source)}</span>`:""}</span></div>
          <div class="row"><span class="name">Mass of the remnant</span><span class="num">${pt(ie.remnant_mass)}</span></div>
          ${le}
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        ${ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)?w():""}
      </div>`,ie.remnant!=="white dwarf"&&["supernova","neutronstar","blackhole","beyond","summary"].includes(N.kind)){let Ee=document.createElement("div");Ee.className="card",Ee.innerHTML=`<h3 class="card-label">${se(B.cards.lightcurve.title)}</h3><p class="note">${De(B.cards.lightcurve.text,{},{html:!0})}</p>`;let Ae=document.createElement("div");Ae.className="chart",$u(Ae),Ee.appendChild(Ae),$.appendChild(Ee)}if(n==="genchem"&&ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)){let Ee=document.createElement("div");Ee.className="card",Ee.innerHTML=`<h3 class="card-label">${se(B.cards.clock.title)}</h3><p class="note">${se(B.cards.clock.text)}</p><div class="formula">${gn("clock")}</div>`;let Ae=document.createElement("div");Ae.className="chart plot",qu(Ae),Ee.appendChild(Ae),$.appendChild(Ee)}}us("scale-text").textContent=z}let z="\u2026";function j(N){if(N===z)return;z=N;let k=us("scale-text");k&&(k.textContent=N)}function K(){let N=d.beat,{made:k,released:$,fuel:G}=$p(h,N);c.set(k,$,G)}return{periodic:c,showTab:o,setScale:j,setRun(N,k){h=N,d=k,u=null,p=-1,g=null,h.state||(h.state=new Map),f.innerHTML="",M()},update(){d.beat!==p&&(p=d.beat,l=!1,L(d.current),K()),b(d.item)},beatChanged(){l=!1},currentDone(){let N=d.item;return!N||!N.needs||m(N).done},focusAnswer(){o("eq");let N=f.querySelector("input:not([readonly]), .opt:not([disabled])");N&&N.focus()},showItem(N){y(N,N===d.item),o("eq")},allDone(){return S().every(N=>!N.needs||m(N).done)},refreshSummary(){u&&u.kind==="card"&&u.id==="summary"&&y(u,!0)},get tab(){return r}}}var ux=.1;function Zp(n,{onPick:e}){let t=null,s=[],i=[];function a(c){t=c;let d=t.beats.filter(x=>x.kind==="stage").map(x=>Math.log10(Ip(x.stage.duration)/ux));n.innerHTML=`<div class="tl-row"><div class="tl-stages" role="group" aria-label="Stages, widths on a log scale of time"></div><div class="tl-ends" role="group" aria-label="The ending"></div></div>
      <div class="tl-key muted small"><span class="tl-decade" aria-hidden="true"></span><span>Stage widths are on a log scale: the bracket is a factor of 10 in time. The ending is not on the time scale.</span></div>`;let u=n.querySelector(".tl-stages"),p=n.querySelector(".tl-ends");s=[],i=[],t.beats.forEach((x,m)=>{let f=document.createElement("button");f.type="button",f.className="tl-seg"+(x.kind==="stage"?"":" end");let A=x.kind==="stage"?wi(x.stage.duration):"",C=x.kind==="stage"&&ls.has(x.stage.duration.status)&&ei()?"\u2691 ":"";f.innerHTML=`<span class="fill" aria-hidden="true"></span><span class="t">${se(x.short)}</span>${A?`<span class="d">${C}${se(A)}</span>`:""}`,f.setAttribute("aria-label",`${x.name}${A?`, ${A}`:""}`),f.addEventListener("click",()=>e(m)),x.kind==="stage"?(f.style.flexGrow=String(d[x.stageIndex]),u.appendChild(f)):p.appendChild(f),s.push(f),i.push(f.querySelector(".fill"))});let g=()=>{let x=u.firstElementChild,m=n.querySelector(".tl-decade");m&&x&&x.clientWidth&&(m.style.width=`${Math.max(6,x.getBoundingClientRect().width/d[0])}px`)};requestAnimationFrame(g),n._ro||(n._ro=new ResizeObserver(()=>n._sizeKey&&n._sizeKey()),n._ro.observe(n)),n._sizeKey=g}let r=-1,l=-1;function o(c,h){c!==r&&(s.forEach((u,p)=>{u.classList.toggle("done",p<c),u.classList.toggle("current",p===c),p===c?u.setAttribute("aria-current","step"):u.removeAttribute("aria-current"),i[p].style.transform=`scaleX(${p<c?1:0})`}),r=c,l=-1);let d=Math.round(h*200)/200;d!==l&&(l=d,i[c].style.transform=`scaleX(${d})`)}return{build:a,update:o}}function Xp(n,e,t){let s=n.sampleRate,i=s*4,a=n.createBuffer(1,i,s),r=a.getChannelData(0),l=()=>(t=t*16807%2147483647)/2147483647*2-1,o=0,c=0;for(let d=0;d<i;d++){let u=l();e==="brown"?(o=(o+.02*u)/1.02,r[d]=o):r[d]=u,c=Math.max(c,Math.abs(r[d]))}for(let d=0;d<i;d++)r[d]/=c;let h=Math.round(s*.05);for(let d=0;d<h;d++){let u=d/h;r[d]=r[d]*u+r[i-h+d]*(1-u)}return a}var hx={hydrogen:55,helium:61.7,carbon:69.3,neon:77.8,oxygen:87.3,silicon:98,collapse:98,nebula:49,whitedwarf:220,supernova:41.2,neutronstar:196,blackhole:32.7,beyond:110,summary:110};function Yp(){let n=null,e=null,t=null,s=null,i=null,a={},r="",l=-1,o={on:!1,ready:!1,async enable(){let u=window.AudioContext||window.webkitAudioContext;return u?(n||d(new u),n.state==="suspended"&&await n.resume().catch(()=>{}),o.ready=n.state==="running",o.ready):!1},update(u,p,g,x){if(!n)return;let m=n.currentTime,f=u==="stage"?x:u,A=(S,v,w=.3)=>S.setTargetAtTime(v,m,w);A(e.gain,o.on?.9:0,.1);let C=hx[f]||55;A(a.humA.frequency,C,.8),A(a.humB.frequency,C*1.5*1.003,.8);let y=["hydrogen","helium","carbon","neon","oxygen","silicon"].indexOf(f);A(a.trem.frequency,y>=0?.25+.35*y:.2,1),A(a.humFilter.frequency,y>=0?220+80*y:260,1);let b=g?1:.55,M=u==="stage"||u==="collapse";A(a.hum.gain,(M?.32:u==="blackhole"?.4:u==="neutronstar"||u==="whitedwarf"?.08:u==="nebula"?.18:.12)*b),A(a.rumble.gain,(M?.22:u==="blackhole"?.3:.05)*b*(u==="collapse"?1+2*Math.max(0,p-.45):1)),A(a.wind.gain,u==="nebula"?.2*Math.sin(Math.PI*Math.min(1,p))*b:u==="supernova"?.25*(1-p)*b:0,.5),u==="collapse"&&p>.5&&A(a.humA.frequency,C*(1-.6*Math.min(1,(p-.5)/.3)),.2),u==="supernova"&&p<.05&&r!=="supernova"&&o.on&&h(),u!==r&&(r=u)},beat(){},hold(){c([660,990],.09,.5,"sine")},right(){c([660],.1,.16,"sine"),setTimeout(()=>c([880],.1,.25,"sine"),110)},wrong(){c([196],.12,.22,"triangle")},reveal(){c([523],.1,.4,"sine")}};function c(u,p,g,x){if(!n||!o.on||n.state!=="running")return;let m=n.currentTime;for(let f of u){let A=n.createOscillator(),C=n.createGain();A.type=x,A.frequency.value=f,C.gain.setValueAtTime(0,m),C.gain.linearRampToValueAtTime(p,m+.01),C.gain.exponentialRampToValueAtTime(1e-4,m+g),A.connect(C),C.connect(t),A.start(m),A.stop(m+g+.05)}}function h(){if(!n||n.state!=="running")return;let u=n.currentTime;if(u-l<2)return;l=u;let p=n.createBufferSource();p.buffer=i;let g=n.createBiquadFilter();g.type="lowpass",g.frequency.setValueAtTime(900,u),g.frequency.exponentialRampToValueAtTime(60,u+3.5);let x=n.createGain();x.gain.setValueAtTime(0,u),x.gain.linearRampToValueAtTime(.9,u+.04),x.gain.exponentialRampToValueAtTime(.001,u+4),p.connect(g),g.connect(x),x.connect(e),p.start(u),p.stop(u+4.2)}function d(u){n=u;let p=n.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=4,p.connect(n.destination),e=n.createGain(),e.gain.value=0,e.connect(p),t=n.createGain(),t.gain.value=1,t.connect(e),s=Xp(n,"white",777),i=Xp(n,"brown",4242);let g=(S,v=1)=>{let w=n.createBufferSource();return w.buffer=S,w.loop=!0,w.playbackRate.value=v,w.start(),w},x=(S,v,w=.7)=>{let R=n.createBiquadFilter();return R.type=S,R.frequency.value=v,R.Q.value=w,R},m=(S=0)=>{let v=n.createGain();return v.gain.value=S,v},f=(...S)=>{for(let v=0;v<S.length-1;v++)S[v].connect(S[v+1]);return S[S.length-1]};a.humA=n.createOscillator(),a.humA.type="triangle",a.humA.frequency.value=55,a.humB=n.createOscillator(),a.humB.type="sine",a.humB.frequency.value=82.5,a.humFilter=x("lowpass",240);let A=m(.75);a.trem=n.createOscillator(),a.trem.frequency.value=.25;let C=m(.25);a.trem.connect(C),C.connect(A.gain),a.trem.start(),a.hum=m(),a.humA.connect(a.humFilter),a.humB.connect(a.humFilter),f(a.humFilter,A,a.hum,e),a.humA.start(),a.humB.start(),a.rumble=m(),f(g(i,.7),x("lowpass",120),a.rumble,e);let y=x("bandpass",500,.8),b=n.createOscillator();b.frequency.value=.11;let M=m(180);b.connect(M),M.connect(y.frequency),b.start(),a.wind=m(),f(g(s,.95),y,a.wind,e)}return o}var dx="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Zu(n){n=(n||"").trim().toLowerCase().replace(/ /g,"");let e=n.indexOf("@");return e>=0?n.slice(0,e):n}function px(n){let e=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),t=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),s=n.length,i=s+9+63>>6<<6,a=new Uint8Array(i);a.set(n),a[s]=128;let r=s*8,l=new DataView(a.buffer);l.setUint32(i-4,r>>>0),l.setUint32(i-8,Math.floor(r/4294967296));let o=new Uint32Array(64),c=(d,u)=>d>>>u|d<<32-u;for(let d=0;d<i;d+=64){for(let y=0;y<16;y++)o[y]=l.getUint32(d+y*4);for(let y=16;y<64;y++){let b=c(o[y-15],7)^c(o[y-15],18)^o[y-15]>>>3,M=c(o[y-2],17)^c(o[y-2],19)^o[y-2]>>>10;o[y]=o[y-16]+b+o[y-7]+M>>>0}let[u,p,g,x,m,f,A,C]=t;for(let y=0;y<64;y++){let b=C+(c(m,6)^c(m,11)^c(m,25))+(m&f^~m&A)+e[y]+o[y]>>>0,M=(c(u,2)^c(u,13)^c(u,22))+(u&p^u&g^p&g)>>>0;C=A,A=f,f=m,m=x+b>>>0,x=g,g=p,p=u,u=b+M>>>0}t[0]=t[0]+u>>>0,t[1]=t[1]+p>>>0,t[2]=t[2]+g>>>0,t[3]=t[3]+x>>>0,t[4]=t[4]+m>>>0,t[5]=t[5]+f>>>0,t[6]=t[6]+A>>>0,t[7]=t[7]+C>>>0}let h=new Uint8Array(32);for(let d=0;d<8;d++)new DataView(h.buffer).setUint32(d*4,t[d]);return h}function fx(n,e,t,s){let i=s&&s.length?"|"+s.join("|"):"",a=px(new TextEncoder().encode(e+"|"+Zu(t)+i)),r=0n;for(let o=0;o<5;o++)r=r<<8n|BigInt(a[o]);let l="";for(let o=0;o<8;o++)l+=dx[Number(r>>BigInt(35-5*o)&31n)];return`${n}-${l.slice(0,4)}-${l.slice(4)}`}var Jp=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function Kp(n,e,t,s,i){return fx(n,e,t,[n,Math.round(s*2),i])}var Rn=n=>document.getElementById(n);function jp({progress:n}){let e=!!Cn.features.completion_code,t=Rn("codedlg"),s=null;function i(a){if(!e)return;s=a;let r=Cn.modes[a],l=r.extra_credit_points;t.innerHTML=`<div class="dlg">
      <div class="eyebrow accent">${se(r.label)}</div>
      <h2 id="code-title">Completion code</h2>
      <p>You finished all ${Ts.length} stars in this mode: ${l} ${l===1?"point":"points"} of extra credit.</p>
      <label for="code-user">Your course username (the one you sign in with, not your email):</label>
      <div class="answer-row"><input id="code-user" class="blank wide code-user" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="btn primary" id="code-go">Show my code</button></div>
      <p id="code-err" class="no" aria-live="polite"></p>
      <div id="code-out" hidden aria-live="polite">
        <p>Your code for <b id="code-name"></b>:</p>
        <p class="code-val" id="code-val"></p>
        <p class="muted" id="code-meta"></p>
        <p>Enter your course username and this code in the course assignment.</p>
      </div>
      ${Cn.features.code_registered?"":'<p class="warnbox">This tool\u2019s code is not registered in the instructor\u2019s checker yet.</p>'}
      <p class="small muted">Your username is used only to make the code on this page. It is not saved or sent anywhere.</p>
      <button type="button" class="btn" id="code-close">Close</button>
    </div>`;let o=Rn("code-user"),c=()=>{let h=o.value.trim(),d=Zu(h);if(d.length<2){Rn("code-err").textContent="Type your course username first.",Rn("code-out").hidden=!0;return}Rn("code-err").textContent="";let u=Jp(new Date);Rn("code-val").textContent=Kp(r.code_prefix,r.code_secret,d,l,u),Rn("code-name").textContent=d,Rn("code-meta").textContent=`${l} ${l===1?"point":"points"} \xB7 ${u}`,Rn("code-out").hidden=!1};Rn("code-go").addEventListener("click",c),o.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),c())}),Rn("code-close").addEventListener("click",()=>t.close()),t.addEventListener("close",()=>{t.innerHTML=""},{once:!0}),t.showModal?t.showModal():t.setAttribute("open",""),o.focus()}return{enabled:e,open:i,allDone:a=>Ts.every(r=>n[a].includes(r.id)),note(a,r,l){let o=Rn("finish-note");if(!o)return;if(!r){o.innerHTML="";return}let c=Ts.filter(p=>n[l].includes(p.id)).length,h=c===Ts.length,d=a.star.optional?" This is an extra star: the completion code does not need it.":"";o.innerHTML=`<p><b class="ok">This star is finished in this mode.</b>${d} Stars finished in this mode${d?" that the code needs":""}: ${c} of ${Ts.length}.</p>
        ${h&&e?'<button type="button" class="btn primary" id="btn-code">Get your completion code</button>':""}
        ${h?"":'<p class="small muted">Pick another star in the top bar to go on.</p>'}`;let u=Rn("btn-code");u&&u.addEventListener("click",()=>i(l))}}}var mx="http://www.w3.org/2000/svg",on=(n,e={},t)=>{let s=document.createElementNS(mx,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},Ai=(n,e,t,s,i={})=>{let a=on("text",{x:e,y:t,...i},n);return a.textContent=s,a},gx=n=>"#"+n.map(e=>Math.round(255*Math.min(1,Math.max(0,e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)))).map(e=>e.toString(16).padStart(2,"0")).join("");function Qp({host:n,light:e}){let t=null,s=-1,i=null;function a(){let h=Jt.ppnet,d=h.lhs[0].n,u=ye.hydrogen_fusion_energy.value,p=u*ye.MeV_to_J.value*ye.avogadro.value/1e3,g=d*ye.hydrogen_molar_mass.value,x=p/g,m=ye.h2_combustion_molar.value/ye.h2_molar_mass.value,f=x/m,A=B.energy;n.innerHTML=`<p>${se(A.intro)}</p>
      <div class="card"><h3 class="card-label">${se(A.fusion_title)}</h3>
        <p class="small muted">${se(A.equation_line)}:</p>${Cr(h,null)}
        <p>${De(A.fusion_step1,{},{html:!0})}</p>
        <p>${se(A.fusion_step2)}</p>
        <div class="formula">${gn("molar")}</div>
        <p class="live">${Fe(u,4)} MeV \xD7 ${Pt(ye.MeV_to_J.value,10)} J/MeV \xD7 ${Pt(ye.avogadro.value,9)} /mol \xF7 1000 J/kJ<br>= ${Pt(p,4)} kJ per mole of helium-4</p>
        <p class="small">${se(A.data_says)} ${pt(ye.hydrogen_fusion_per_mol_he)}.</p>
        <p>${De(A.fusion_step3,{n:d})}</p>
        <p class="live">${d} \xD7 ${pt(ye.hydrogen_molar_mass)} = ${Fe(g,6)} g of hydrogen per mole of helium-4<br>
          ${Pt(p,4)} kJ \xF7 ${Fe(g,6)} g = ${Pt(x,4)} kJ/g</p>
        <p class="small">${se(A.data_says)} ${pt(ye.hydrogen_fusion_per_g_h)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${se(A.burn_title)}</h3>
        <p>${De(A.burn_step1,{},{html:!0})}</p>
        <p>${De(A.burn_step2,{},{html:!0})}</p>
        <p class="live">${Fe(ye.h2_combustion_molar.value,4)} kJ/mol \xF7 ${Fe(ye.h2_molar_mass.value,6)} g/mol = ${Fe(m,4)} kJ/g</p>
        <p class="small">${se(A.data_says)} ${pt(ye.h2_combustion_per_g)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${se(A.ratio_title)}</h3>
        <p>${se(A.ratio)}</p>
        <p class="live">${Pt(x,4)} kJ/g \xF7 ${Fe(m,4)} kJ/g = ${Pt(f,3)}: fusion releases about ${Pt(f,2)} times more energy per gram</p>
        <p class="small">${se(A.data_says)} ${pt(ye.fusion_to_combustion_ratio)}.</p>
        <p class="note">${se(A.note)}</p>
      </div>`}function r(){e.innerHTML=`<p>${se(B.light.intro)}</p>
      <div class="card" id="lt-wien"></div>
      <div class="card" id="lt-spec"></div>`,c(e.querySelector("#lt-spec"))}function l(h){let d=e.querySelector("#lt-wien"),u=h.surface_temperature,p=u.value,g=ye.wien_constant.value,x=g/p,m=x*1e9,[f,A]=ye.visible_range.value,C=Ti(p).map(y=>Math.pow(y,2.1));d.innerHTML=`<h3 class="card-label">${se(B.stages[h.id].name)}: color and temperature</h3>
      <div class="swatch-row"><span class="swatch" style="background:${gx(C)}" aria-hidden="true"></span>
      <p>Surface temperature: ${pt(u)}</p></div>
      <p>${se(B.light.wien)}</p>
      <div class="formula">${gn("wien")}</div>
      <p class="live">\u03BB<sub>max</sub> = ${Pt(g,10)} m K \xF7 ${Fe(p,5)} K = ${Pt(x,3)} m = ${Fe(m,3)} nm</p>
      ${m<f||m>A?`<p class="note">${De(B.light.outside_visible,{},{html:!0})}</p>`:""}
      <div class="chart" id="lt-planck"></div>`,o(d.querySelector("#lt-planck"),p,m)}function o(h,d,u){let[b,M]=ye.visible_range.value,S=z=>14+(z-100)/2400*352,v=0,w=[];for(let z=0;z<=240;z++){let j=100+2400*z/240,K=Ou(j,d);w.push([j,K]),K>v&&(v=K)}let R=z=>14+(1-z/v)*136,I=De(B.light.planck_description,{temp:`${Fe(d,5)} K`,from:"100 nm",to:`${Fe(2500)} nm`,peak:`${Fe(u,3)} nm`}),P=on("svg",{viewBox:"0 0 380 190",role:"img","aria-label":I},h),O=on("linearGradient",{id:"vis-grad",x1:0,x2:1,y1:0,y2:0},on("defs",{},P));for(let[z,j]of B.light.spectrum_colors)on("stop",{offset:(z-b)/(M-b),"stop-color":j},O);on("rect",{x:S(b),y:14,width:S(M)-S(b),height:136,fill:"url(#vis-grad)",opacity:.35},P),on("line",{x1:14,x2:366,y1:150,y2:150,stroke:"#8B949C"},P);for(let z of[500,1e3,1500,2e3,2500])on("line",{x1:S(z),x2:S(z),y1:150,y2:154,stroke:"#8B949C"},P),Ai(P,S(z),167,`${Fe(z)}`,{"text-anchor":"middle","font-size":11.5,fill:"#8B949C"});Ai(P,380/2,185,"Wavelength (nm)",{"text-anchor":"middle","font-size":12,fill:"#A7AFB6"}),on("path",{d:w.map(([z,j],K)=>`${K?"L":"M"}${S(z).toFixed(1)} ${R(j).toFixed(1)}`).join(""),fill:"none",stroke:"#E3A535","stroke-width":2},P),u>=100&&u<=2500?(on("line",{x1:S(u),x2:S(u),y1:14,y2:150,stroke:"#ECE8DF","stroke-dasharray":"3 3"},P),Ai(P,Math.min(276,S(u)+4),26,`peak ${Fe(u,3)} nm`,{"font-size":11.5,fill:"#ECE8DF"})):Ai(P,18,26,`peak ${Fe(u,3)} nm, left of this plot`,{"font-size":11.5,fill:"#ECE8DF"});let L=document.createElement("p");L.className="muted small",L.textContent=`${B.light.planck_title}. ${I}`,h.appendChild(L)}function c(h){let d=[...Sr.lines].sort((v,w)=>v.nm-w.nm),u=[...new Set(d.map(v=>v.element))],[p,g]=ye.visible_range.value,x=380,m=92,f=10,A=10,C=v=>f+(v-p)/(g-p)*(x-f-A);h.innerHTML=`<h3 class="card-label">${se(B.light.match_title)}</h3><p>${se(B.light.spectrum)}</p><div class="chart" id="lt-spec-svg"></div>
      <p class="small muted">${se(B.light.spectrum_note)} Source of the wavelengths: ${se(Sr._about.source)}${ei()?` <span class="rv">${se(Sr._about.status)}</span>`:""}</p>
      <ol class="linelist" id="lt-lines"></ol>
      <h4 class="card-label">${se(B.light.table_title)}</h4>
      <table class="ltable"><thead><tr><th>Element</th><th>Lines (nm)</th></tr></thead><tbody>${u.slice().sort().map(v=>`<tr><td>${se(qt[v].name)} (${v})</td><td>${Sr.lines.filter(w=>w.element===v).map(w=>`${w.nm.toFixed(1)} nm`).join(", ")}</td></tr>`).join("")}</tbody></table>`;let y=`An absorption spectrum from ${p} nm to ${g} nm with ${d.length} dark lines, numbered from short to long wavelength: ${d.map((v,w)=>`line ${w+1} at ${v.nm.toFixed(1)} nm`).join(", ")}.`,b=on("svg",{viewBox:`0 0 ${x} ${m}`,role:"img","aria-label":y},h.querySelector("#lt-spec-svg")),M=on("linearGradient",{id:"spec-grad",x1:0,x2:1,y1:0,y2:0},on("defs",{},b));for(let[v,w]of B.light.spectrum_colors)on("stop",{offset:(v-p)/(g-p),"stop-color":w},M);on("rect",{x:f,y:20,width:x-f-A,height:38,fill:"url(#spec-grad)"},b),d.forEach((v,w)=>{let R=C(v.nm);on("line",{x1:R,x2:R,y1:20,y2:58,stroke:"#000","stroke-width":1.6},b),Ai(b,R,w%2?7:16,String(w+1),{"text-anchor":"middle","font-size":10.5,fill:"#ECE8DF"})});for(let v of[400,500,600,700])Ai(b,C(v),74,`${v}`,{"text-anchor":"middle","font-size":11,fill:"#8B949C"});Ai(b,x/2,89,"Wavelength (nm)",{"text-anchor":"middle","font-size":11.5,fill:"#A7AFB6"});let S=h.querySelector("#lt-lines");d.forEach((v,w)=>{let R=document.createElement("li"),I=`line-${w}`;R.innerHTML=`<label for="${I}">${De(B.light.line_prompt,{n:w+1,nm:`${v.nm.toFixed(1)} nm`})}</label>
        <select id="${I}"><option value="">Choose</option>${u.map(z=>`<option value="${z}">${se(qt[z].name)}</option>`).join("")}</select>
        <span class="feedback" aria-live="polite"></span>`;let P=R.querySelector("select"),O=R.querySelector(".feedback"),L=0;P.addEventListener("change",()=>{if(P.value){if(P.value===v.element){O.innerHTML=`<b class="ok">${se(De(B.light.right,{element:qt[v.element].name,nm:`${v.nm.toFixed(1)} nm`}))}</b>`,P.disabled=!0;return}if(L++,L>=Er){P.value=v.element,P.disabled=!0,O.innerHTML=`<b class="no">${se(B.tries.revealed)}</b> ${se(De(B.light.right,{element:qt[v.element].name,nm:`${v.nm.toFixed(1)} nm`}))}`;return}O.textContent=`${De(B.light.wrong,{element:qt[P.value].name})} ${De(B.tries.tries_left,{n:L})}`}}),S.appendChild(R)})}return{setRun(h){t=h,s=-1,i=null,a(),r()},update(h){if(h.beat===s)return;s=h.beat;let d=h.current,u=d.kind==="stage"?d.stage:t.lastStage.stage;u.id!==i&&(i=u.id,l(u))}}}var vx=[["m25",5,.6],["m15","supernova",.3],["m1","nebula",.5],["m60","blackhole",.6]],ya=["low","medium","high"],ef=n=>{let e=[...n].sort((t,s)=>t-s);return e.length?e[Math.floor(e.length/2)]:NaN},tf=(n,e)=>{let t=[...n].sort((s,i)=>s-i);return t.length?t[Math.min(t.length-1,Math.floor(t.length*e))]:NaN},Rr=n=>Number.isFinite(n)?n.toFixed(1):"\u2013",Yl=n=>Number.isFinite(n)&&n>0?Math.round(1e3/n):"\u2013",yx=n=>new Promise(e=>setTimeout(e,n)),Jl=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function nf(n){let{renderer:e}=n,t=e.getContext(),s="",i="";try{let S=t.getExtension("WEBGL_debug_renderer_info");s=String(t.getParameter(S?S.UNMASKED_RENDERER_WEBGL:t.RENDERER)),i=String(t.getParameter(S?S.UNMASKED_VENDOR_WEBGL:t.VENDOR))}catch{s="not reported"}let a=e.capabilities,r=[],l=0,o=null,c=S=>{if(requestAnimationFrame(c),l&&!document.hidden){let v=S-l;v<500&&(r.push(v),r.length>120&&r.shift(),o&&o(v))}l=S};requestAnimationFrame(c);let h=document.createElement("section");h.className="perf",h.setAttribute("aria-labelledby","perf-title"),h.innerHTML=`
    <div class="perf-head">
      <h2 id="perf-title">Device check</h2>
      <button type="button" class="chip" id="perf-fold" aria-expanded="true" aria-controls="perf-body">Hide</button>
    </div>
    <div id="perf-body">
      <p class="small muted">For checking the tool on a real device. Nothing here is sent anywhere.</p>
      <dl class="perf-live" id="perf-live"></dl>
      <div class="perf-actions">
        <button type="button" class="btn" id="perf-test">Time each graphics setting</button>
        <button type="button" class="btn" id="perf-copy">Copy the report</button>
      </div>
      <p class="small" id="perf-status" role="status"></p>
      <div id="perf-results"></div>
      <details class="small"><summary>Report text</summary><textarea id="perf-text" readonly rows="10" aria-label="Report text"></textarea></details>
    </div>`,document.body.appendChild(h);let d=S=>h.querySelector("#"+S),u=d("perf-fold"),p=d("perf-body");u.addEventListener("click",()=>{let S=p.hidden;p.hidden=!S,u.textContent=S?"Hide":"Show",u.setAttribute("aria-expanded",String(S))});let g=null,x=[];function m(){let S=n.state(),v=e.domElement,w=e.info.render,R=ef(r),I=tf(r,.95);return[["Frame rate",`${Yl(r.length?r.reduce((P,O)=>P+O,0)/r.length:NaN)} frames per second`],["Frame time",`median ${Rr(R)} ms \xB7 slowest 5 %: ${Rr(I)} ms`],["Graphics",`${n.tiers[S.tier].label}${S.auto?" (Auto)":""} \xB7 render scale ${S.scale.toFixed(2)}`],["Drawn",`${v.width} \xD7 ${v.height} pixels for a ${v.clientWidth} \xD7 ${v.clientHeight} view \xB7 device pixel ratio ${window.devicePixelRatio||1}`],["Per frame",`${w.calls} draw calls \xB7 ${w.triangles.toLocaleString("en-US")} triangles \xB7 ${w.points.toLocaleString("en-US")} points`],["Start check",S.benchMs?`${Rr(S.benchMs)} ms per frame (${Yl(S.benchMs)} frames per second)`:"not run (setting chosen by hand or in the address)"],["Graphics chip",`${s}${i&&!s.includes(i)?` (${i})`:""}`],["WebGL",`${a.isWebGL2?"2":"1"} \xB7 largest texture ${a.maxTextureSize} pixels \xB7 shader precision ${a.precision}`],["Device",`${navigator.hardwareConcurrency||"?"} processor threads \xB7 ${navigator.deviceMemory?navigator.deviceMemory+" GB memory":"memory not reported"} \xB7 screen ${screen.width} \xD7 ${screen.height}`]]}function f(){p.hidden||(d("perf-live").innerHTML=m().map(([S,v])=>`<dt>${Jl(S)}</dt><dd>${Jl(v)}</dd>`).join(""))}setInterval(f,500),f();function A(){if(!g)return"";let S=`<tr><th scope="col">View</th>${ya.map(w=>`<th scope="col">${Jl(n.tiers[w].label)}</th>`).join("")}</tr>`,v=x.map(w=>`<tr><th scope="row">${Jl(w)}</th>${ya.map(R=>{let I=g[R]&&g[R][w];return`<td>${I?`${Rr(I.med)} ms <span class="muted">(${Yl(I.med)} per second)</span>`:"\u2013"}</td>`}).join("")}</tr>`).join("");return`<table class="perf-table"><caption class="small">Median time per frame in each view</caption><thead>${S}</thead><tbody>${v}</tbody></table>
      <p class="small muted">A display that refreshes 60 times a second never shows a frame faster than 16.7 ms, so a setting at that figure has time to spare. The tool lowers its setting by itself in Auto when it stays below 30 frames per second.</p>`}function C(){let S=n.state(),v=[`${n.title}: device check, ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC`,location.href,navigator.userAgent,""];for(let[w,R]of m())v.push(`${w}: ${R}`);if(g){v.push("","Median time per frame (frames per second)"),v.push(["View".padEnd(34),...ya.map(w=>n.tiers[w].label.padEnd(16))].join(""));for(let w of x)v.push([w.padEnd(34),...ya.map(R=>{let I=g[R]&&g[R][w];return(I?`${Rr(I.med)} ms (${Yl(I.med)})`:"\u2013").padEnd(16)})].join(""));v.push(`Afterwards: ${n.tiers[S.tier].label}${S.auto?" (Auto)":""}`)}return v.join(`
`)}function y(S,v){return new Promise(w=>{let R=[],I=performance.now(),P=()=>{o=null,clearTimeout(O),w(R)},O=setTimeout(P,v);o=L=>{performance.now()-I>0&&R.push(L),R.length>=S&&P()}})}let b=!1;async function M(S={}){if(b||n.busy())return null;let v=S.frames||60,w=S.settle||500,R=S.limit||6e3;b=!0;let I=d("perf-test"),P=d("perf-status");I.disabled=!0,g={};let O=n.begin(),L=vx.map(([j,K,N])=>n.makePose(j,K,N));x=L.map(j=>j.label);let z=0;try{for(let j of ya){n.setTier(j),g[j]={};for(let K=0;K<L.length;K++){z++,P.textContent=`Timing ${n.tiers[j].label}: ${x[K]} (${z} of ${ya.length*L.length})\u2026`,n.pose(L[K]),await yx(K===0?w*2:w);let N=await y(v,R);g[j][x[K]]={med:ef(N),p95:tf(N,.95),n:N.length}}}}finally{n.pose(null),O(),b=!1,I.disabled=!1}return d("perf-results").innerHTML=A(),d("perf-text").value=C(),P.textContent="Done. The table is below; the setting is back to what it was.",g}return d("perf-test").addEventListener("click",()=>M()),d("perf-copy").addEventListener("click",async()=>{let S=C(),v=d("perf-text");v.value=S;let w=d("perf-status");try{await navigator.clipboard.writeText(S),w.textContent="Copied. Paste it into an email or a document."}catch{v.closest("details").open=!0,v.focus(),v.select(),w.textContent="This browser would not copy it. The text below is selected: copy it with the keyboard or the menu."}}),{runTest:M,reportText:C,get results(){return g}}}var _x="http://www.w3.org/2000/svg",fn=(n,e={},t)=>{let s=document.createElementNS(_x,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},ni=(n,e,t,s,i={})=>{let a=fn("text",{x:e,y:t,...i},n);return a.textContent=s,a},kt={grid:"#2A323A",axis:"#8B949C",ink:"#ECE8DF",ink2:"#A7AFB6",track:"#E3A535",other:"#5B6672",ms:"#6FA8E8",dot:"#FFFFFF"},Ql=()=>ye.sun_surface_temperature.value,Ir=(n,e)=>n*n*(e/Ql())**4,Kl=n=>n.stages.map(e=>({id:e.id,t:e.surface_temperature.value,r:e.radius.value,l:Ir(e.radius.value,e.surface_temperature.value)})),_a=400,hs=300,ii=56,Pr=12,si=12,ai=46,Xu=[Math.log10(4e5),Math.log10(2500)],ec=[Math.log10(.3),Math.log10(3e6)],vn=n=>ii+(Xu[0]-Math.log10(n))/(Xu[0]-Xu[1])*(_a-ii-Pr),pn=n=>hs-ai-(Math.log10(n)-ec[0])/(ec[1]-ec[0])*(hs-si-ai),xx=(n,e)=>n>=ii-.5&&n<=_a-Pr+.5&&e>=si-.5&&e<=hs-ai+.5,tc=n=>n>=100?En(Number(n.toPrecision(2))):Fe(Number(n.toPrecision(2))),bx=n=>De(B.hr.times_sun,{n:tc(n)}),jl=n=>`${En(Number(n.toPrecision(2)))} K`;function sf(n){n.innerHTML=`<section class="hr">
    <h3 class="card-label">${se(B.hr.title)}</h3>
    <p class="small">${se(B.hr.intro)}</p>
    <div class="chart plot" id="hr-chart"></div>
    <p class="small muted">${se(B.hr.others)}</p>
    <p class="small">${se(B.hr.how)}</p>
    <div class="formula">${gn("luminosity")}</div>
    <p class="small muted" id="hr-gone" hidden>${se(B.hr.gone)}</p>
    <table class="hr-table"><caption class="small">${se(B.hr.table_caption)}</caption>
      <thead><tr><th scope="col">${se(B.hr.col_stage)}</th><th scope="col">${se(B.hr.col_temp)}</th><th scope="col">${se(B.hr.col_lum)}</th><th scope="col">${se(B.hr.col_radius)}</th></tr></thead>
      <tbody id="hr-rows"></tbody></table>
  </section>`;let e=n.querySelector("#hr-chart"),t=null,s=null,i=null,a=null,r="",l=-1;function o(){e.innerHTML="",t=fn("svg",{viewBox:`0 0 ${_a} ${hs}`,role:"img"},e);let h=fn("clipPath",{id:"hr-clip"},fn("defs",{},t));fn("rect",{x:ii,y:si,width:_a-ii-Pr,height:hs-si-ai},h);for(let g of[3e3,5e3,1e4,3e4,1e5,3e5])fn("line",{x1:vn(g),x2:vn(g),y1:si,y2:hs-ai,stroke:kt.grid},t),ni(t,vn(g),hs-ai+16,g>=1e5?`${g/1e3},000`:En(g),{"text-anchor":"middle","font-size":11,fill:kt.axis});for(let g=0;g<=6;g++){let x=10**g;fn("line",{x1:ii,x2:_a-Pr,y1:pn(x),y2:pn(x),stroke:kt.grid},t),ni(t,ii-6,pn(x)+4,g===6?"1 million":En(x),{"text-anchor":"end","font-size":11,fill:kt.axis})}ni(t,(ii+_a-Pr)/2,hs-8,B.hr.x,{"text-anchor":"middle","font-size":12,fill:kt.ink2}),ni(t,14,(si+hs-ai)/2,B.hr.y,{"text-anchor":"middle","font-size":12,fill:kt.ink2,transform:`rotate(-90 14 ${(si+hs-ai)/2})`});let d=fn("g",{"clip-path":"url(#hr-clip)"},t);for(let g of[.1,1,10,100,1e3]){let x={t:4e5,l:Ir(g,4e5)},m={t:2500,l:Ir(g,2500)};fn("line",{x1:vn(x.t),y1:pn(x.l),x2:vn(m.t),y2:pn(m.l),stroke:kt.other,"stroke-dasharray":"3 4","stroke-width":1},d);let f=2500,A=Ir(g,f);pn(A)<si+10&&(A=10**(ec[1]-.12),f=Ql()*(A/(g*g))**.25);let C=vn(f),y=pn(A);xx(C,y)&&ni(d,C-4,y+12,g===1?B.hr.radius_line_one:De(B.hr.radius_line,{r:Fe(g)}),{"text-anchor":"end","font-size":10,fill:kt.axis})}let u=dn.map(g=>Kl(g)[0]).sort((g,x)=>x.t-g.t);fn("polyline",{points:u.map(g=>`${vn(g.t).toFixed(1)},${pn(g.l).toFixed(1)}`).join(" "),fill:"none",stroke:kt.ms,"stroke-width":9,"stroke-opacity":.25,"stroke-linecap":"round","stroke-linejoin":"round"},d),ni(d,vn(u[0].t)+8,pn(u[0].l)-8,B.hr.main_sequence,{"font-size":10,fill:kt.ms});let p=a?a.star.id:null;for(let g of[...dn.filter(x=>x.id!==p),...dn.filter(x=>x.id===p)]){let x=Kl(g),m=g.id===p;fn("polyline",{points:x.map(f=>`${vn(f.t).toFixed(1)},${pn(f.l).toFixed(1)}`).join(" "),fill:"none",stroke:m?kt.track:kt.other,"stroke-width":m?2.5:1.2,"stroke-linejoin":"round"},d);for(let f of x)fn("circle",{cx:vn(f.t),cy:pn(f.l),r:m?3.5:2,fill:m?kt.track:kt.other},d);ni(d,vn(x[0].t)-6,pn(x[0].l)+4,Fe(g.mass_solar),{"text-anchor":"end","font-size":10,fill:m?kt.track:kt.axis,"font-weight":m?700:400})}fn("circle",{cx:vn(Ql()),cy:pn(1),r:4,fill:"none",stroke:kt.ink,"stroke-width":1.2},d),ni(d,vn(Ql())+7,pn(1)+14,B.hr.sun,{"font-size":11,fill:kt.ink}),i=fn("circle",{r:9,fill:"none",stroke:kt.dot,"stroke-width":1.5,opacity:0},d),s=fn("circle",{r:5,fill:kt.dot,opacity:0},d),r=""}function c(h){if(!a)return;let d=a.star,u=Kl(d),p=d.stages[d.stages.length-1],g=De(B.hr.description,{mass:d.label,t0:jl(u[0].t),l0:tc(u[0].l),last:B.stages[p.id].name.toLowerCase(),t1:jl(u[u.length-1].t),l1:tc(u[u.length-1].l)}),x=h&&h.current;if(x&&x.kind==="stage"){let m=u[x.stageIndex];g+=" "+De(B.hr.description_now,{stage:x.name.toLowerCase(),t:jl(m.t),l:tc(m.l)})}t.setAttribute("aria-label",g)}return{setRun(h){a=h,o();let d=Kl(a.star);n.querySelector("#hr-rows").innerHTML=a.star.stages.map((u,p)=>`<tr><th scope="row">${se(B.stages[u.id].name)}</th><td>${se(jl(d[p].t))}</td><td>${se(bx(d[p].l))}</td><td>${se(Fe(u.radius.value))} ${u.radius.value===1?"solar radius":"solar radii"}</td></tr>`).join(""),l=-1,c(null)},update(h,d){if(!a||!t)return;d&&d.beat!==l&&(l=d.beat,c(d));let u=d&&d.current,p=!!h&&h.starVisible&&u&&(u.kind==="stage"||u.kind==="collapse");if(n.querySelector("#hr-gone").hidden=p||!u||u.kind==="stage",!p){r!=="off"&&(s.setAttribute("opacity",0),i.setAttribute("opacity",0),r="off");return}let g=h.starRadius/ye.solar_radius.value,x=Ir(g,h.temp),m=vn(h.temp).toFixed(1),f=pn(x).toFixed(1),A=`${m},${f}`;if(A!==r){r=A;for(let C of[s,i])C.setAttribute("cx",m),C.setAttribute("cy",f),C.setAttribute("opacity",1)}}}}var Ve=n=>document.getElementById(n),Ri=new URLSearchParams(location.search),df=Object.keys(Cn.modes),Ft=df.includes(Ri.get("mode"))?Ri.get("mode"):null,Kn=dn.some(n=>n.id===Ri.get("star"))?Ri.get("star"):dn[0].id;Mp(Ri.get("review")==="1");var ri=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};ri.addEventListener&&ri.addEventListener("change",()=>{fe&&(fe.reduceMotion=ri.matches)});var Sx=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`,Br={get(n,e){try{let t=localStorage.getItem(n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}},pf="s2bh.prefs",ff="s2bh.progress",At=Object.assign({pause:!0,sound:!1,tier:"auto"},Br.get(pf,{})),Aa=Object.assign({elements:[],nuclear:[],genchem:[]},Br.get(ff,{})),oh=()=>Br.set(pf,At),Mx=()=>Br.set(ff,Aa);if(document.fonts&&document.fonts.load)for(let n of['400 16px "Barlow Semi Condensed"','500 16px "Barlow Semi Condensed"','600 16px "Barlow Semi Condensed"','400 16px "IBM Plex Mono"','500 16px "IBM Plex Mono"',"16px KaTeX_Main","italic 16px KaTeX_Math","16px KaTeX_Size1","16px KaTeX_Size2"])document.fonts.load(n).catch(()=>{});document.title=Cn.title;for(let n of document.querySelectorAll("[data-title]"))n.textContent=Cn.title;if(!op())throw document.body.classList.add("no-webgl"),Ve("nowebgl").hidden=!1,new Error("WebGL is not available");var wx=Ve("gl"),ln=Ve("viewport"),oi=lp(wx),lh=Ri.get("perf")==="1";oi.info.autoReset=!lh;var Gt=fp(oi),Cs=Gt.camera,kn="medium",Fn=!0,Ci=1;function On(n){kn=n,Ci=an[n].scale,Gt.setTier(an[n]),Ea(),li()}function Ea(){let n=Math.max(1,ln.clientWidth),e=Math.max(1,ln.clientHeight),t=an[kn];oi.setPixelRatio(Math.min(window.devicePixelRatio||1,t.maxDpr)*Ci),oi.setSize(n,e,!1),Gt.resize(n,e,oi.getPixelRatio()),Cs.aspect=n/e,Cs.fov=Math.max(40,Jn.radToDeg(2*Math.atan(Math.tan(Jn.degToRad(26))/Cs.aspect))),Cs.updateProjectionMatrix()}new ResizeObserver(()=>Ea()).observe(ln);var Is="";function li(){for(let n of document.querySelectorAll(".tierbar")){if(!n.childElementCount)for(let e of["auto","high","medium","low"]){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.tier=e,t.textContent=e==="auto"?"Auto":an[e].label,t.addEventListener("click",()=>Tx(e)),n.appendChild(t)}n.querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.tier===(Fn?"auto":kn))))}for(let n of document.querySelectorAll(".tier-status"))n.textContent=Is}function Tx(n){if(At.tier=n,oh(),n==="auto"){Fn=!0,On("medium"),gf(!1);return}Fn=!1,On(n),Is=`Graphics: ${an[n].label} (chosen by hand)`,li()}var Dr=[],Ma=!1,mf=0,sc=n=>new Promise(e=>setTimeout(e,n));async function Yu(n){Dr.length=0,Ma=!0;let e=performance.now();for(;Dr.length<n;){if(performance.now()-e>js.timeout){if(Ma=!1,Dr.length<15)return null;break}await sc(50)}Ma=!1;let t=[...Dr].sort((s,i)=>s-i);return t[Math.floor(t.length*.5)]*.5+t.reduce((s,i)=>s+i,0)/t.length*.5}async function gf(n){th(!1),Is="Checking graphics\u2026",li(),await sc(n?700:300);let e=await Yu(js.frames);if(e!==null&&Fn){if(e<js.fast){On("high"),await sc(600);let t=await Yu(js.frames);t===null||t>js.keepHigh?On("medium"):e=t}else if(e>js.slow){On("low"),await sc(600);let t=await Yu(js.frames);t!==null&&(e=t)}}mf=e||0,Is=e===null?`Graphics: ${an[kn].label} (could not measure the frame rate)`:`Graphics: ${an[kn].label} (${Math.round(1e3/e)} frames per second measured)`,li(),th(!0)}var ch=Ve("start");function Ax(){let n=Ve("start-modes");n.innerHTML=df.map(t=>{let s=Cn.modes[t],i=Ts.filter(r=>Aa[t].includes(r.id)).length,a=Cn.features.completion_code?` \xB7 ${s.extra_credit_points} ${s.extra_credit_points===1?"point":"points"} of extra credit`:"";return`<div class="mode-card${Ft===t?" chosen":""}">
      <button type="button" class="btn mode-btn${!Ft||Ft===t?" primary":""}" data-mode="${t}" disabled><span class="mode-name">${se(s.label)}</span><span class="mode-for">${se(s.for)}</span></button>
      <p class="small muted">${i} of ${Ts.length} stars finished${a} \xB7 <a href="prelab/?mode=${t}">Pre-lab for this mode</a></p>
      ${kr.enabled&&kr.allDone(t)?`<button type="button" class="btn small-btn" data-code="${t}">Get your completion code</button>`:""}
    </div>`}).join(""),n.querySelectorAll(".mode-btn").forEach(t=>t.addEventListener("click",()=>uh(t.dataset.mode,Kn))),n.querySelectorAll("[data-code]").forEach(t=>t.addEventListener("click",()=>kr.open(t.dataset.code)));let e=Ve("start-stars");e.innerHTML=dn.map(t=>`<button type="button" class="chip" data-star="${t.id}" aria-pressed="${t.id===Kn}">${se(t.label)} <small>${se(t.like)}${t.optional?" \xB7 extra":""}</small></button>`).join(""),e.querySelectorAll("button").forEach(t=>t.addEventListener("click",()=>{Kn=t.dataset.star,e.querySelectorAll("button").forEach(s=>s.setAttribute("aria-pressed",String(s===t)))})),Ve("start-prelab").href=Ft?`prelab/?mode=${Ft}`:"prelab/"}var Ex=!1;function th(n){if(Ex=n,document.querySelectorAll(".mode-btn").forEach(e=>{e.disabled=!n;let t=e.querySelector(".mode-name");t.textContent=n?Cn.modes[e.dataset.mode].label:"Checking graphics\u2026"}),n&&Ft){let e=document.querySelector(`.mode-btn[data-mode="${Ft}"]`);e&&ch.contains(document.activeElement)===!1&&e.focus({preventScroll:!0})}}var ft=null,fe=null,jt=null,Ur=null,nh=null,vf=Zp(Ve("timeline"),{onPick:n=>{fe.goto(n,0),fe.playing=!0,In()}}),_n=Yp(),kr=jp({progress:Aa,store:Br});function uh(n,e){Ft=n,Kn=e;let t=new URL(location.href);t.searchParams.set("mode",Ft),t.searchParams.set("star",Kn),history.replaceState(null,"",t),ft=Hu(Kn,Ft),fe=new Ar(ft),fe.pauseAtEquations=At.pause,fe.reduceMotion=ri.matches,fe.onHold=Cx,fe.onBeatChange=()=>{jt&&jt.beatChanged(),_n.beat(fe.current.kind)},jt||(jt=qp({mode:Ft,onGoto:Ix,onChange:Rx,reachedEnd:()=>!!ft&&wa>=ft.beats.length-1}),Ft==="genchem"&&(Ur=Qp({host:Ve("panel-energy"),light:Ve("panel-light")})),nh=sf(Ve("panel-hr"))),jt.setRun(ft,fe),Ur&&Ur.setRun(ft),nh.setRun(ft),vf.build(ft),document.body.classList.remove("starting"),ch.hidden=!0,Ve("mode-label").textContent=Cn.modes[Ft].label,Ve("prelab-link").href=`prelab/?mode=${Ft}`,document.querySelectorAll("#star-pick button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.star===Kn))),wa=0,ba="",ih="",ah="",fe.playing=!0,In(),Ea(),Ve("btn-play").focus({preventScroll:!0})}var wa=0,af=-1,cc="pointer";window.addEventListener("keydown",()=>{cc="key"},!0);window.addEventListener("pointerdown",()=>{cc="pointer"},!0);function Cx(n){In(),_n.hold(),cc==="key"&&n.needs&&(document.activeElement===Ve("btn-play")||document.activeElement===document.body)&&setTimeout(()=>jt.focusAnswer(),30)}function Rx(n,e){e.done&&n.needs?(_n[e.revealed?"reveal":"right"](),fe.held&&fe.item===n&&cc==="key"&&setTimeout(()=>(document.querySelector("#eq-now .after-actions button")||Ve("btn-play")).focus({preventScroll:!0}),60)):n.needs&&e.tries&&_n.wrong(),yf(),In()}function Ix(n){fe.gotoItem(n),jt.showItem(n),In()}function yf(){if(!ft)return;let n=ft.beats.length-1;if(wa<n||!jt.allDone()){kr.note(ft,!1);return}let e=Aa[Ft];e.includes(Kn)||(e.push(Kn),Mx()),kr.note(ft,!0,Ft)}var Fr=Ve("btn-play"),_f=' <button type="button" class="linkbtn narrow-only" data-goto-now>Go to the card</button>',Px="Paused on a new item. Work it in the panel card marked <b>Now</b>, then press <b>Continue</b>."+_f,Lx="Answer the card marked <b>Now</b> to go on. After three tries the worked answer is shown."+_f;document.addEventListener("click",n=>{if(!n.target.closest("[data-goto-now]"))return;jt.showTab("eq");let e=document.querySelector("#eq-now .card");if(e){e.scrollIntoView({block:"start",behavior:ri.matches?"auto":"smooth"});let t=e.querySelector("input:not([readonly]), .opt:not([disabled])");t&&t.focus({preventScroll:!0})}});var rc=!1;function xf(){if(fe){if(fe.playing){fe.playing=!1,In();return}if(fe.held&&!jt.currentDone()){rc=!0,jt.focusAnswer(),In();return}rc=!1,!(fe.p>=1&&fe.beat===ft.beats.length-1)&&(fe.held=!1,fe.playing=!0,In())}}function Ta(n){fe&&(n>0?fe.next():fe.prev(),fe.playing=!0,rc=!1,In())}Fr.addEventListener("click",xf);Ve("btn-back").addEventListener("click",()=>Ta(-1));Ve("btn-fwd").addEventListener("click",()=>Ta(1));Ve("btn-prev-stage").addEventListener("click",()=>Ta(-1));Ve("btn-next-stage").addEventListener("click",()=>Ta(1));Ve("btn-cut").addEventListener("click",()=>{fe&&(fe.cutaway=!fe.cutaway,In())});function In(){if(!fe)return;let n=fe.held&&!fe.playing;Ve("ico-play").toggleAttribute("hidden",fe.playing),Ve("ico-pause").toggleAttribute("hidden",!fe.playing),Fr.classList.toggle("held",n),Fr.setAttribute("aria-label",fe.playing?"Pause":n?"Continue":"Play"),Fr.querySelector(".label").textContent=fe.playing?"Pause":n?"Continue":"Play",Ve("btn-cut").setAttribute("aria-pressed",String(fe.cutaway));let e=fe.current;Ve("beat-count").textContent=e.kind==="stage"?`Stage ${e.stageIndex+1} of ${ft.beats.filter(t=>t.kind==="stage").length}`:"The ending",Ve("beat-name").textContent=e.name,Ve("btn-holds").setAttribute("aria-pressed",String(fe.pauseAtEquations))}var bf=Ve("btn-holds");function Sf(){bf.setAttribute("aria-pressed",String(At.pause)),Ve("ico-hold-on").toggleAttribute("hidden",!At.pause),Ve("ico-hold-off").toggleAttribute("hidden",At.pause)}bf.addEventListener("click",()=>{At.pause=!At.pause,oh(),Sf(),fe&&(fe.pauseAtEquations=At.pause)});Sf();Ve("star-pick").innerHTML='<span class="star-pick-lbl" aria-hidden="true">Solar masses</span>'+dn.map(n=>`<button type="button" class="chip" data-star="${n.id}" aria-pressed="false" aria-label="${se(n.label)}" title="${se(As(n.label))}: ${se(n.like)}">${Fe(n.mass_solar)}</button>`).join("");for(let n of document.querySelectorAll("#star-pick button"))n.addEventListener("click",()=>{!Ft||ft&&n.dataset.star===Kn||ft&&ft.beats.flatMap(t=>t.items).some(t=>{let s=ft.state.get(t.key)||{};return t.needs&&(s.done||s.tries)})&&!Aa[Ft].includes(Kn)&&!window.confirm("Start this star? Your answers for the current star are not kept.")||uh(Ft,n.dataset.star)});var sh=Ve("btn-sound"),Mf=0;function wf(){sh.setAttribute("aria-pressed",String(At.sound)),sh.querySelector("span").textContent=At.sound?"Sound on":"Sound off"}sh.addEventListener("click",async()=>{At.sound=!At.sound,oh(),wf(),At.sound&&(await _n.enable(),Mf=performance.now()+7e3),_n.on=At.sound});_n.on=!1;wf();window.addEventListener("pointerdown",()=>{At.sound&&!_n.ready&&_n.enable().then(()=>{_n.on=At.sound})},{once:!0});window.addEventListener("keydown",()=>{At.sound&&!_n.ready&&_n.enable().then(()=>{_n.on=At.sound})},{once:!0});var hh=n=>{n.showModal?n.showModal():n.setAttribute("open","");let e=n.querySelector("h2");e&&(e.tabIndex=-1,e.focus({preventScroll:!0})),n.scrollTop=0;let t=n.querySelector("form");t&&(t.scrollTop=0)};Ve("btn-about").addEventListener("click",()=>hh(Ve("about")));Ve("btn-graphics").addEventListener("click",()=>hh(Ve("graphics")));Ve("start-about").addEventListener("click",()=>hh(Ve("about")));Wx();document.addEventListener("keydown",n=>{if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey||!fe||!ch.hidden)return;let e=n.target;e.closest&&e.closest("input, textarea, select, button, dialog, [role=tab], a, svg, .pt-grid")||(n.key===" "||n.key==="k"?(xf(),n.preventDefault()):n.key==="n"?Ta(1):n.key==="p"?Ta(-1):n.key==="c"&&Ve("btn-cut").click())});var yn=Ve("val-pop"),ic=null;document.addEventListener("click",n=>{let e=n.target.closest(".val");if(e){Nx(e),n.preventDefault();return}!yn.hidden&&!yn.contains(n.target)&&uc(!1)});function Nx(n){let e=Cp(Number(n.dataset.vref));if(!e)return;ic=n;let t={sourced:"sourced: taken from the source named",calculated:"calculated from other values in the data","to-verify":"to verify: a typical figure waiting for a check against its source",draft:"draft: a placeholder or a first version, not yet checked"}[e.status]||e.status;yn.innerHTML=`<div class="pop-head"><b>About this value</b><button type="button" class="pop-close" aria-label="Close">\xD7</button></div>
    <p class="pop-val">${n.innerHTML.replace(/<span class="rv-mark".*?<\/span>/,"")}</p>
    <p><span class="muted">Source:</span> ${se(e.source||"not given")}</p>
    <p><span class="muted">Status:</span> ${se(t)}</p>${e.note?`<p class="muted small">${se(e.note)}</p>`:""}`,yn.hidden=!1;let s=n.getBoundingClientRect(),i=Math.min(340,window.innerWidth-24);yn.style.width=`${i}px`,yn.style.left=`${Math.max(12,Math.min(window.innerWidth-i-12,s.left))}px`;let a=s.bottom+8+yn.offsetHeight<window.innerHeight;yn.style.top=`${a?s.bottom+8:Math.max(8,s.top-yn.offsetHeight-8)}px`,yn.querySelector(".pop-close").addEventListener("click",()=>uc(!0)),yn.querySelector(".pop-close").focus()}function uc(n){yn.hidden=!0,n&&ic&&ic.focus(),ic=null}yn.addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),uc(!0))});window.addEventListener("scroll",()=>{yn.hidden||uc(!1)},!0);var Tf={yaw:0,pitch:0,zoom:1},Rs=new Map,Or=0,ac=(n,e,t)=>Math.min(t,Math.max(e,n)),dh=()=>fe?fe.look:Tf;ln.addEventListener("pointerdown",n=>{if(!n.target.closest("button, a, .hud-controls")&&(Rs.set(n.pointerId,{x:n.clientX,y:n.clientY}),ln.setPointerCapture(n.pointerId),ln.classList.add("dragging"),Rs.size===2)){let[e,t]=[...Rs.values()];Or=Math.hypot(e.x-t.x,e.y-t.y)}});ln.addEventListener("pointermove",n=>{let e=Rs.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,s=n.clientY-e.y;e.x=n.clientX,e.y=n.clientY;let i=dh();if(Rs.size===1)i.yaw=ac(i.yaw-t*.006,-3,3),i.pitch=ac(i.pitch+s*.004,-.8,.8);else if(Rs.size===2){let[a,r]=[...Rs.values()],l=Math.hypot(a.x-r.x,a.y-r.y);Or>0&&(i.zoom=ac(i.zoom*(Or/Math.max(l,1)),.6,1.8)),Or=l}});var Af=n=>{Rs.delete(n.pointerId),Or=0,Rs.size||ln.classList.remove("dragging")};ln.addEventListener("pointerup",Af);ln.addEventListener("pointercancel",Af);ln.addEventListener("wheel",n=>{if(!fe)return;n.preventDefault();let e=dh();e.zoom=ac(e.zoom*Math.exp(n.deltaY*.0012),.6,1.8)},{passive:!1});ln.addEventListener("dblclick",()=>{let n=dh();n.yaw=0,n.pitch=0,n.zoom=1});function Ju(n,e){let t=ri.matches?0:Math.sin(e*.05)*.12,s=Math.PI/4+n.yaw+t,i=.32+n.pitch,a=5.2*n.zoom;Cs.position.set(Math.sin(s)*Math.cos(i)*a,Math.sin(i)*a,Math.cos(s)*Math.cos(i)*a),Cs.lookAt(0,0,0)}var Ef=Ve("labels"),Ku=Ve("badges"),rf=Ve("scalebar"),ju=Ve("flash"),Sa=new Map,oc=document.createElement("div");oc.className="sun-marker";Ef.appendChild(oc);var hc=document.createElementNS("http://www.w3.org/2000/svg","svg");hc.setAttribute("class","leaders");hc.setAttribute("aria-hidden","true");Ve("labels").appendChild(hc);var of="";function Dx(n){let e=n.map(t=>t.map(s=>s.toFixed(0)).join(",")).join(";");e!==of&&(of=e,hc.innerHTML=n.map(([t,s,i,a])=>`<circle cx="${t.toFixed(1)}" cy="${s.toFixed(1)}" r="2.6"/><polyline points="${t.toFixed(1)},${s.toFixed(1)} ${(i-10).toFixed(1)},${a.toFixed(1)} ${i.toFixed(1)},${a.toFixed(1)}"/>`).join(""))}function xa(n,e){let t=Sa.get(n);return t||(t=document.createElement("div"),t.className="tag",Ef.appendChild(t),Sa.set(n,t),t._text=""),t._text!==e&&(t._text=e,t.textContent=e,t._w=0),t._used=!0,t}var ds=new V;function lf(n){let e=Math.floor(Math.log10(n)),t=n/10**e;return(t>=5?5:t>=2?2:1)*10**e}var lc="";function Ux(n,e,t){let s=Gt.pixelsPerUnit(t),i=n.kmPerUnit/s,a=ye.solar_radius.value,r=i*120,l,o="";if(r>=a){let y=lf(r/a);r=y*a,l=`${Fe(y)} ${y===1?"solar radius":"solar radii"}`,o=` (${En(r)} km)`}else r=lf(r),l=`${En(r)} km`;let c=r/i;rf.querySelector(".bar").style.width=`${c.toFixed(1)}px`;let h=l+o;h!==lc&&(lc=h,rf.querySelector(".lbl").textContent=h,jt&&jt.setScale(`bar = ${h}`));let d=[];if(n.zoom){let y=n.zoom.factor,b=y>1,M=b?y:1/y,S=M>=1e6?En(Number(M.toPrecision(2))):Fe(Number(M.toPrecision(2)));d.push(`<span class="badge zoom">${se(De(b?B.view.zoom_in:B.view.zoom_out,{factor:"\xD7"+S}))}</span>`)}n.notToScale&&d.push(`<span class="badge">${se(B.view.not_to_scale)}</span>`),n.illustration&&d.push(`<span class="badge">${se(B.view.illustration)}</span>`),performance.now()<Mf&&d.push(`<span class="badge">${se(B.view.sound_note)}</span>`);let u=d.join("");Ku._html!==u&&(Ku._html=u,Ku.innerHTML=u);let p=Math.round(n.flash*100)/100;ju._f!==p&&(ju._f=p,ju.style.opacity=String(p));for(let y of Sa.values())y._used=!1,y._fixed=null;let g=[];if(ft&&n.cut>.5&&n.layers&&n.layers.length&&n.starVisible){let y=[];n.layers.forEach((S,v)=>{if(S.outer<.02)return;let w=S.role==="envelope"?S.fuel==="He"?B.view.layer_envelope_he:B.view.layer_envelope:S.role==="iron"?B.view.layer_iron:De(S.role==="core"?B.view.layer_core:B.view.layer_shell,{fuel:As(Un(S.fuel))}),R=Gt.project(Gt.layerAnchor(v,S.inner,S.outer,ds),e,t);R&&y.push({key:"layer"+v,name:w,anchor:R,order:S.role==="iron"?1e3:v})}),y.sort((S,v)=>S.order-v.order);let b=Gt.project(Gt.starCenter(ds),e,t),M=n.starRadius/n.kmPerUnit*s;if(b&&e>=520){let S=y.map(P=>{let O=xa(P.key,P.name);return O._w||(O._w=O.offsetWidth,O._h=O.offsetHeight),O}),v=Math.max(...S.map(P=>P._w)),w=(S[0]?S[0]._h:24)+5,R=b.x+M*.98+26;R+v>e-8&&(R=Math.max(8,e-v-8));let I=b.y-(y.length-1)*w/2;I=Math.max(52,Math.min(t-70-y.length*w,I)),y.forEach((P,O)=>{let L=S[O];L._fixed={x:R,y:I+O*w},g.push([P.anchor.x,P.anchor.y,R,I+O*w+L._h/2])})}else y.forEach(S=>{let v=xa(S.key,S.name);v._x=S.anchor.x,v._y=S.anchor.y})}Dx(g);let x=n.layout,m=(y,b,M,S)=>{let v=Gt.project(M,e,t);if(!v)return;let w=xa(y,b);w._w||(w._w=w.offsetWidth,w._h=w.offsetHeight),w._fixed={x:Math.max(6,Math.min(e-w._w-6,v.x-w._w/2)),y:Math.min(t-w._h-60,v.y+S+10)}};if(ft&&x&&x.twin!==null&&x.pairT>.6&&n.starVisible){let y=n.starRadius/n.kmPerUnit*s;m("twin",B.view.whole_label,Gt.twinCenter(ds),y),m("cut",B.view.cut_label,Gt.starCenter(ds),y)}let f=!1;if(ft&&x&&x.sun!==null&&n.starVisible){let y=Gt.project(Gt.sunCenter(ds),e,t);if(y){let b=xa("sun",x.sunDraw?B.view.sun_label:B.view.sun_tiny_label);b.classList.add("sun-tag"),b._w||(b._w=b.offsetWidth,b._h=b.offsetHeight);let M=x.sunDraw?x.sunR*s:7;b._fixed={x:Math.max(6,Math.min(e-b._w-6,y.x-b._w/2)),y:Math.max(56,y.y-M-10-b._h)},x.sunDraw||(f=!0,oc.style.transform=`translate(${(y.x-7).toFixed(1)}px, ${(y.y-7).toFixed(1)}px)`)}}if(oc.style.opacity=f?"1":"0",n.earthLabel){ds.set(1,0,0).applyQuaternion(Cs.quaternion).multiplyScalar(n.earthOffset/n.kmPerUnit),ds.addScaledVector(new V(0,1,0).applyQuaternion(Cs.quaternion),n.earthRadius/n.kmPerUnit*1.25);let y=Gt.project(ds,e,t);if(y){let b=xa("earth",B.view.earth_label);b._x=y.x,b._y=y.y-6}}if(n.remnant&&n.remnantAlpha>.5&&ft){let y=n.remnant==="wd"?B.endings.whitedwarf.name:B.endings.neutronstar.name;ds.set(0,1,0).applyQuaternion(Cs.quaternion).multiplyScalar(n.remnantRadius/n.kmPerUnit*1.6+.12);let b=Gt.project(ds,e,t);if(b){let M=xa("remnant",y);M._x=b.x,M._y=b.y-6}}let A=[];for(let y of Sa.values())!y._used||!y._fixed||(A.push({x:y._fixed.x,y:y._fixed.y,w:y._w,h:y._h}),y.style.transform=`translate(${y._fixed.x.toFixed(1)}px, ${y._fixed.y.toFixed(1)}px)`,y.style.opacity="1");let C=[...Sa.values()].filter(y=>y._used&&!y._fixed).sort((y,b)=>y._y-b._y);for(let y of C){y._w||(y._w=y.offsetWidth,y._h=y.offsetHeight);let b=y._x+10,M=y._y-y._h/2;b=Math.min(e-y._w-6,Math.max(6,b));for(let S=0;S<6;S++){let v=A.find(w=>b<w.x+w.w+4&&b+y._w+4>w.x&&M<w.y+w.h+2&&M+y._h+2>w.y);if(!v)break;M=v.y+v.h+3}A.push({x:b,y:M,w:y._w,h:y._h}),y.style.transform=`translate(${b.toFixed(1)}px, ${M.toFixed(1)}px)`,y.style.opacity="1"}for(let y of Sa.values())y._used||(y.style.opacity="0")}var ih="",ba="",ah="",cf=0,kx=Ve("caption"),uf=Ve("view-desc"),Fx=Ve("view-desc-visible");function Cf(){let n=ft.star;return{remnant_mass:n.ending.remnant_mass,white_dwarf_radius:Mi(n),horizon_radius:{value:Number(ti(n).toPrecision(3)),unit:"km",status:"calculated"}}}function Ox(){let n=fe.current;if(n.kind==="stage"){let e=n.stage;return fe.captionPhase===0?De(B.stage_caption,{stage:n.name,core_temperature:e.core_temperature,fuel:Un(e.fuel),products:Sx(e.products.map(Un))}):`${De(B.stage_duration,{duration:e.duration})} ${e.remark||B.stages[e.id].remark}${e.note?" "+e.note:""}`}return De(fe.caption,Cf())}function Bx(n){let e=fe.current,t=ft.star,s=n.zoom?" "+De(n.zoom.factor>1?B.view.zoom_in:B.view.zoom_out,{factor:"\xD7"+Fe(Number((n.zoom.factor>1?n.zoom.factor:1/n.zoom.factor).toPrecision(2)))})+".":"",i;if(e.kind==="stage"||e.kind==="collapse"){let a=e.kind==="stage"?e.stage:ft.lastStage.stage;i=De(B.view.star,{mass:t.label,stage:e.kind==="stage"?e.name:B.endings.collapse.name,color:Rp(a.surface_temperature.value),radius:a.radius}),n.cut>.5&&(i+=" "+De(B.view.cutaway,{layers:n.layers.map(r=>r.role==="envelope"?r.fuel==="He"?B.view.layer_envelope_he:B.view.layer_envelope:r.role==="iron"?B.view.layer_iron:De(r.role==="core"?B.view.layer_core:B.view.layer_shell,{fuel:Un(r.fuel)})).join("; ")})),e.kind==="collapse"&&(i+=" "+B.view.collapse),n.layout&&e.kind==="stage"&&(n.layout.pairOn&&(i+=" "+B.view.pair),n.layout.sunOn&&(i+=" "+(a.radius.value<1?B.view.sun_bigger:De(n.layout.sunDraw?B.view.sun:B.view.sun_tiny,{ratio:Fe(a.radius.value)}))))}else i=De(B.view[n.view]||B.view.summary,{...Cf(),remnant:t.ending.remnant});return`${i}${s} Scale bar: ${lc}.`}var Es=0,zx=Ti(ye.sun_surface_temperature.value);function Vx(n,e){if(fe.current.kind!=="stage"||!n.starVisible){Es=0;return}let s=ln.clientWidth,i=ln.clientHeight,a=n.cut>.5&&s>=600&&s/i>=1.1,r=a?1:0;Es=ri.matches?r:Es+(r-Es)*Math.min(1,e*5),Math.abs(Es-r)<.003&&(Es=r);let l=Gt.pixelsPerUnit(i),o=n.starRadius/n.kmPerUnit*l,c=n.starRadius/ye.solar_radius.value,h=c>=2||c<.9,d=18,u=14,p=h?Math.min(1,(s/2-10-d)/(o*(1+2/c))):1,g=-(o*p+d+Math.max(u,2*o*p/c)/2),x=1.2,m=s-(s>=520?200:0)-48,f=h?(m-d)/(1+x+1/c):m/(1+x);h&&f/c<u&&(f=(m-d-u)/(1+x)),f=Math.min(f,2*o);let A=h?Math.max(u,f/c):0,C=(h?A+d:0)+(1+x)*f,y=28+(m-C)/2,b=y+(h?A+d:0)+f/2,M=I=>(I-s/2)/l,S=f/(2*o),v=(I,P)=>I+(P-I)*Es,w=v(p,S);n.kmPerUnit/=w;let R=ye.solar_radius.value/n.kmPerUnit;n.layout={main:v(0,M(b+x*f)),twin:Es>.01?v(0,M(b)):null,sun:h?v(g/l,M(y+A/2)):null,sunR:R,sunDraw:2*R*l>=3,sunRgb:zx,pairOn:a,sunOn:h,pairT:Es}}var rh=performance.now(),Lr=0,nc=0,Qu=0,hf=60,Nr=0;function Hx(n){if(nc+=n,Qu++,nc>.5&&(hf=Qu/nc,nc=0,Qu=0),!Fn||!fe||!fe.playing||Ma){Nr=0;return}if(hf<gr.fps?Nr+=n:Nr=0,Nr>gr.seconds){Nr=0;let e=an[kn];Ci-gr.step>=e.minScale-1e-6?(Ci-=gr.step,Ea()):Fl.indexOf(kn)>0&&(On(Fl[Fl.indexOf(kn)-1]),Is=`Graphics: ${an[kn].label} (lowered automatically)`,li())}}var ph={freeze:!1},Ei=null;function Rf(n){requestAnimationFrame(Rf);let e=Math.max(0,(n-rh)/1e3),t=Math.min(.1,e);if(rh=n,ph.freeze)return;Ma&&!document.hidden&&e<.5&&Dr.push(e*1e3),Lr+=t*(ri.matches?.35:1),!document.hidden&&e<.5&&Hx(e);let s;Ei?(s=Ei.frame(0),Ju(Ei.look,Lr)):fe?(s=fe.frame(t),fe.beat>wa&&(wa=fe.beat,wa===ft.beats.length-1&&yf()),fe.beat!==af&&(af=fe.beat,In()),Ju(fe.look,Lr),Vx(s,t)):(s=Lp(),Ju(Tf,Lr)),Gt.update(t,Lr,s),lh&&oi.info.reset(),Gt.render();let i=ln.clientWidth,a=ln.clientHeight;if(Ux(s,i,a),fe){jt.update(),vf.update(fe.beat,fe.p);let r=fe.held&&!fe.playing,l=r?rc&&!jt.currentDone()?Lx:Px:Ox();l!==ih&&(ih=l,kx.innerHTML=r?l:se(l));let o=Ei?ba:Bx(s);o!==ba&&(ba=o,Fx.textContent=o,cf=n);let c=`${fe.beat}|${fe.cutaway}|${s.view||""}`;c!==ah&&!s.zoom&&!Ei&&n-cf>700&&(ah=c,uf.textContent!==o&&(uf.textContent=o)),!fe.playing&&Fr.getAttribute("aria-label")==="Pause"&&In(),_n.update(fe.current.kind,fe.p,fe.playing,fe.current.kind==="stage"?fe.current.stage.id:null),Ur&&Ur.update(fe),jt.tab==="hr"&&!Ei&&nh.update(s,fe)}else{let r=`${B.view.start} Scale bar: ${lc}.`;r!==ba&&(ba=r,Ve("start-desc").textContent=r)}}Ax();document.body.classList.add("starting");Ea();var eh=Ri.get("tier");an[eh]?(Fn=!1,On(eh),Is=`Graphics: ${an[eh].label} (chosen in the address)`):an[At.tier]?(Fn=!1,On(At.tier),Is=`Graphics: ${an[At.tier].label} (chosen by hand)`):On("medium");li();requestAnimationFrame(n=>{rh=n,Rf(n)});Fn?gf(!0):th(!0);li();if("serviceWorker"in navigator&&(location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname))){let n=()=>navigator.serviceWorker.register("sw.js").catch(()=>{});document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}var Gx=lh?nf({renderer:oi,title:Cn.title,tiers:an,state:()=>({tier:kn,auto:Fn,scale:Ci,status:Is,benchMs:mf}),busy:()=>Ma,begin(){let n={tier:kn,auto:Fn,scale:Ci,playing:!!fe&&fe.playing};return Fn=!1,fe&&(fe.playing=!1),()=>{On(n.tier),Ci=n.scale,Ea(),Fn=n.auto,fe&&(fe.playing=n.playing,In()),li()}},setTier:On,pose(n){Ei=n},makePose(n,e,t){let s=new Ar(Hu(n,"nuclear"));return s.goto(typeof e=="number"?e:s.beats.findIndex(i=>i.kind===e),t),s.playing=!1,s.label=`${dn.find(i=>i.id===n).label}: ${s.current.name}`,s}}):null;function Wx(){let n=new Set,e=t=>{if(Array.isArray(t))t.forEach(e);else if(t&&typeof t=="object"){typeof t.source=="string"&&t.status&&n.add(t.source);for(let s in t)s!=="source"&&e(t[s])}};e(dn),e(ye),Ve("about-list").innerHTML=B.about.map(t=>`<li>${se(t)}</li>`).join(""),Ve("about-sources").innerHTML=[...n].sort().map(t=>`<li>${se(t)}</li>`).join("")+`<li>Atomic masses: ${se(br._about.source)}</li><li>Origin of the elements: ${se(vt._about.source)} ${se(vt._about.license)}</li>`}function $x(n){if(!Jt[n.id])return null;let e=Zl(n.id,Ft);return e?e.answer:null}Object.defineProperties(ph,Object.getOwnPropertyDescriptors({get director(){return fe},get run(){return ft},get panel(){return jt},setTier:On,TIERS:an,renderer:oi,view:Gt,startRun:uh,get tier(){return kn},get status(){return Is},progress:Aa,answer:$x,perf:Gx}));window.__sim=ph;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
