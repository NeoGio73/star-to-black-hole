var Eh=0,wc=1,Ch=2;var Ha=1,Rh=2,qi=3,Vs=0,Zt=1,yn=2,An=0,Zi=1,zn=2,Tc=3,Ac=4,Ih=5;var oi=100,Ph=101,Lh=102,Nh=103,Dh=104,Uh=200,Fh=201,kh=202,Oh=203,Ec=204,Cc=205,Bh=206,zh=207,Vh=208,Hh=209,Gh=210,Wh=211,$h=212,qh=213,Zh=214,Qr=0,eo=1,to=2,ki=3,no=4,so=5,io=6,ao=7,Rc=0,Xh=1,Yh=2,Vn=0,Ga=1,Wa=2,$a=3,li=4,qa=5,Za=6,Xa=7;var Ic=300,Hs=301,ci=302,Po=303,Lo=304,Ya=306,ro=1e3,Jn=1001,oo=1002,Wt=1003,Jh=1004;var Ja=1005;var qt=1006,No=1007;var Gs=1008;var _n=1009,Pc=1010,Lc=1011,Xi=1012,Do=1013,Hn=1014,Gn=1015,Ot=1016,Uo=1017,Fo=1018,Yi=1020,Nc=35902,Dc=35899,Uc=1021,Fc=1022,En=1023,jn=1026,Ws=1027,kc=1028,ko=1029,$s=1030,Oo=1031;var Bo=1033,Ka=33776,ja=33777,Qa=33778,er=33779,zo=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,$o=37492,qo=37496,Zo=37488,Xo=37489,tr=37490,Yo=37491,Jo=37808,Ko=37809,jo=37810,Qo=37811,el=37812,tl=37813,nl=37814,sl=37815,il=37816,al=37817,rl=37818,ol=37819,ll=37820,cl=37821,ul=36492,hl=36494,dl=36495,pl=36283,fl=36284,nr=36285,ml=36286;var wa=2300,lo=2301,Kr=2302,vc=2303,yc=2400,_c=2401,xc=2402;var Kh=3200;var Oc=0,jh=1,gs="",un="srgb",Ta="srgb-linear",Aa="linear",ot="srgb";var jr=7680;var Qh=519,ed=512,td=513,nd=514,gl=515,sd=516,id=517,vl=518,ad=519,rd=35044;var Bc="300 es",On=2e3,Ea=2001;function vf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function yf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function od(){let n=Ca("canvas");return n.style.display="block",n}var ah={},Oi=null;function zc(...n){let e="THREE."+n.shift();Oi?Oi("log",e,...n):console.log(e,...n)}function ld(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=ld(n);let e="THREE."+n.shift();if(Oi)Oi("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=ld(n);let e="THREE."+n.shift();if(Oi)Oi("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ai(...n){let e=n.join(" ");e in ah||(ah[e]=!0,He(...n))}function cd(n,e,t){return new Promise(function(s,i){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:s()}}setTimeout(a,t)})}var ud={[Qr]:eo,[to]:io,[no]:ao,[ki]:so,[eo]:Qr,[io]:to,[ao]:no,[so]:ki},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){let s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){let s=this._listeners;if(s===void 0)return;let i=s[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let s=t[e.type];if(s!==void 0){e.target=this;let i=s.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,Sa=Math.PI/180,Bi=180/Math.PI;function Ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Vc(n,e){return(n%e+e)%e}function _f(n,e,t,s,i){return s+(n-e)*(i-s)/(t-e)}function xf(n,e,t){return n!==e?(t-n)/(e-n):0}function Ma(n,e,t){return(1-t)*n+t*e}function bf(n,e,t,s){return Ma(n,e,1-Math.exp(-t*s))}function Sf(n,e=1){return e-Math.abs(Vc(n,e*2)-e)}function Mf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Tf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Af(n,e){return n+Math.random()*(e-n)}function Ef(n){return n*(.5-Math.random())}function Cf(n){n!==void 0&&(rh=n);let e=rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rf(n){return n*Sa}function If(n){return n*Bi}function Pf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Lf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Df(n,e,t,s,i){let a=Math.cos,r=Math.sin,l=a(t/2),o=r(t/2),c=a((e+s)/2),h=r((e+s)/2),d=a((e-s)/2),u=r((e-s)/2),p=a((s-e)/2),v=r((s-e)/2);switch(i){case"XYX":n.set(l*h,o*d,o*u,l*c);break;case"YZY":n.set(o*u,l*h,o*d,l*c);break;case"ZXZ":n.set(o*d,o*u,l*h,l*c);break;case"XZX":n.set(l*h,o*v,o*p,l*c);break;case"YXY":n.set(o*p,l*h,o*v,l*c);break;case"ZYZ":n.set(o*v,o*p,l*h,l*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ui(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Wn={DEG2RAD:Sa,RAD2DEG:Bi,generateUUID:Ji,clamp:et,euclideanModulo:Vc,mapLinear:_f,inverseLerp:xf,lerp:Ma,damp:bf,pingpong:Sf,smoothstep:Mf,smootherstep:wf,randInt:Tf,randFloat:Af,randFloatSpread:Ef,seededRandom:Cf,degToRad:Rf,radToDeg:If,isPowerOfTwo:Pf,ceilPowerOfTwo:Lf,floorPowerOfTwo:Nf,setQuaternionFromProperEuler:Df,normalize:cn,denormalize:Ui},qc=class qc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,s=this.y,i=e.elements;return this.x=i[0]*t+i[3]*s+i[6],this.y=i[1]*t+i[4]*s+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(et(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(et(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let s=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*s-r*i+e.x,this.y=a*i+r*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qc.prototype.isVector2=!0;var Be=qc,es=class{constructor(e=0,t=0,s=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=i}static slerpFlat(e,t,s,i,a,r,l){let o=s[i+0],c=s[i+1],h=s[i+2],d=s[i+3],u=a[r+0],p=a[r+1],v=a[r+2],b=a[r+3];if(d!==b||o!==u||c!==p||h!==v){let m=o*u+c*p+h*v+d*b;m<0&&(u=-u,p=-p,v=-v,b=-b,m=-m);let f=1-l;if(m<.9995){let A=Math.acos(m),C=Math.sin(A);f=Math.sin(f*A)/C,l=Math.sin(l*A)/C,o=o*f+u*l,c=c*f+p*l,h=h*f+v*l,d=d*f+b*l}else{o=o*f+u*l,c=c*f+p*l,h=h*f+v*l,d=d*f+b*l;let A=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=A,c*=A,h*=A,d*=A}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,s,i,a,r){let l=s[i],o=s[i+1],c=s[i+2],h=s[i+3],d=a[r],u=a[r+1],p=a[r+2],v=a[r+3];return e[t]=l*v+h*d+o*p-c*u,e[t+1]=o*v+h*u+c*d-l*p,e[t+2]=c*v+h*p+l*u-o*d,e[t+3]=h*v-l*d-o*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,i){return this._x=e,this._y=t,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let s=e._x,i=e._y,a=e._z,r=e._order,l=Math.cos,o=Math.sin,c=l(s/2),h=l(i/2),d=l(a/2),u=o(s/2),p=o(i/2),v=o(a/2);switch(r){case"XYZ":this._x=u*h*d+c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d-u*p*v;break;case"YXZ":this._x=u*h*d+c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d+u*p*v;break;case"ZXY":this._x=u*h*d-c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d-u*p*v;break;case"ZYX":this._x=u*h*d-c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d+u*p*v;break;case"YZX":this._x=u*h*d+c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d-u*p*v;break;case"XZY":this._x=u*h*d-c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d+u*p*v;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let s=t/2,i=Math.sin(s);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,s=t[0],i=t[4],a=t[8],r=t[1],l=t[5],o=t[9],c=t[2],h=t[6],d=t[10],u=s+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(s>l&&s>d){let p=2*Math.sqrt(1+s-l-d);this._w=(h-o)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(l>d){let p=2*Math.sqrt(1+l-s-d);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+d-s-l);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let s=this.angleTo(e);if(s===0)return this;let i=Math.min(1,t/s);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let s=e._x,i=e._y,a=e._z,r=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=s*h+r*l+i*c-a*o,this._y=i*h+r*o+a*l-s*c,this._z=a*h+r*c+s*o-i*l,this._w=r*h-s*l-i*o-a*c,this._onChangeCallback(),this}slerp(e,t){let s=e._x,i=e._y,a=e._z,r=e._w,l=this.dot(e);l<0&&(s=-s,i=-i,a=-a,r=-r,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+s*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+s*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zc=class Zc{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,s=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6]*i,this.y=a[1]*t+a[4]*s+a[7]*i,this.z=a[2]*t+a[5]*s+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*s+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*s+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*s+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*s+a[10]*i+a[14])*r,this}applyQuaternion(e){let t=this.x,s=this.y,i=this.z,a=e.x,r=e.y,l=e.z,o=e.w,c=2*(r*i-l*s),h=2*(l*t-a*i),d=2*(a*s-r*t);return this.x=t+o*c+r*d-l*h,this.y=s+o*h+l*c-a*d,this.z=i+o*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,s=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*s+a[8]*i,this.y=a[1]*t+a[5]*s+a[9]*i,this.z=a[2]*t+a[6]*s+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(et(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let s=e.x,i=e.y,a=e.z,r=t.x,l=t.y,o=t.z;return this.x=i*o-a*l,this.y=a*r-s*o,this.z=s*l-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(et(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y,i=this.z-e.z;return t*t+s*s+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){let i=Math.sin(t)*e;return this.x=i*Math.sin(s),this.y=Math.cos(t)*e,this.z=i*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zc.prototype.isVector3=!0;var z=Zc,Kl=new z,oh=new es,Xc=class Xc{constructor(e,t,s,i,a,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,i,a,r,l,o,c)}set(e,t,s,i,a,r,l,o,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=a,h[5]=o,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,a=this.elements,r=s[0],l=s[3],o=s[6],c=s[1],h=s[4],d=s[7],u=s[2],p=s[5],v=s[8],b=i[0],m=i[3],f=i[6],A=i[1],C=i[4],y=i[7],x=i[2],M=i[5],S=i[8];return a[0]=r*b+l*A+o*x,a[3]=r*m+l*C+o*M,a[6]=r*f+l*y+o*S,a[1]=c*b+h*A+d*x,a[4]=c*m+h*C+d*M,a[7]=c*f+h*y+d*S,a[2]=u*b+p*A+v*x,a[5]=u*m+p*C+v*M,a[8]=u*f+p*y+v*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*r*h-t*l*c-s*a*h+s*l*o+i*a*c-i*r*o}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=h*r-l*c,u=l*o-h*a,p=c*a-r*o,v=t*d+s*u+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=d*b,e[1]=(i*c-h*s)*b,e[2]=(l*s-i*r)*b,e[3]=u*b,e[4]=(h*t-i*o)*b,e[5]=(i*a-l*t)*b,e[6]=p*b,e[7]=(s*o-c*t)*b,e[8]=(r*t-s*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,i,a,r,l){let o=Math.cos(a),c=Math.sin(a);return this.set(s*o,s*c,-s*(o*r+c*l)+r+e,-i*c,i*o,-i*(-c*r+o*l)+l+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<9;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xc.prototype.isMatrix3=!0;var Ze=Xc,jl=new Ze,lh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let n={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ot&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ot&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gs?Aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return ai("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return ai("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[Ta]:{primaries:e,whitePoint:s,transfer:Aa,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:s,transfer:ot,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var Ke=Uf();function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Si,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Si===void 0&&(Si=Ca("canvas")),Si.width=e.width,Si.height=e.height;let i=Si.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),s=Si}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let i=s.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=ds(a[r]/255)*255;return s.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(ds(t[s]/255)*255):t[s]=ds(t[s]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ff=0,zi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,l=i.length;r<l;r++)i[r].isDataTexture?a.push(Ql(i[r].image)):a.push(Ql(i[r]))}else a=Ql(i);s.url=a}return t||(e.images[this.uuid]=s),s}};function Ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var kf=0,ec=new z,hn=class n extends Qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,s=Jn,i=Jn,a=qt,r=Gs,l=En,o=_n,c=n.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ji(),this.name="",this.source=new zi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let s=e[t];if(s===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&s&&i.isVector2&&s.isVector2||i&&s&&i.isVector3&&s.isVector3||i&&s&&i.isMatrix3&&s.isMatrix3?i.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Ic;hn.DEFAULT_ANISOTROPY=1;var Yc=class Yc{constructor(e=0,t=0,s=0,i=1){this.x=e,this.y=t,this.z=s,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,i){return this.x=e,this.y=t,this.z=s,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*s+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*s+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*s+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*s+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,i,a,o=e.elements,c=o[0],h=o[4],d=o[8],u=o[1],p=o[5],v=o[9],b=o[2],m=o[6],f=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,y=(p+1)/2,x=(f+1)/2,M=(h+u)/4,S=(d+b)/4,g=(v+m)/4;return C>y&&C>x?C<.01?(s=0,i=.707106781,a=.707106781):(s=Math.sqrt(C),i=M/s,a=S/s):y>x?y<.01?(s=.707106781,i=0,a=.707106781):(i=Math.sqrt(y),s=M/i,a=g/i):x<.01?(s=.707106781,i=.707106781,a=0):(a=Math.sqrt(x),s=S/a,i=g/a),this.set(s,i,a,t),this}let A=Math.sqrt((m-v)*(m-v)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-v)/A,this.y=(d-b)/A,this.z=(u-h)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(et(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yc.prototype.isVector4=!0;var Mt=Yc,uo=class extends Qn{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:s.depth},a=new hn(i),r=s.count;for(let l=0;l<r;l++)this.textures[l]=a.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=s,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends uo{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}},Ra=class extends hn{constructor(e=null,t=1,s=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends hn{constructor(e=null,t=1,s=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Io=class Io{constructor(e,t,s,i,a,r,l,o,c,h,d,u,p,v,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,i,a,r,l,o,c,h,d,u,p,v,b,m)}set(e,t,s,i,a,r,l,o,c,h,d,u,p,v,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=s,f[12]=i,f[1]=a,f[5]=r,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=v,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Io().fromArray(this.elements)}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){let t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,s=e.elements,i=1/Mi.setFromMatrixColumn(e,0).length(),a=1/Mi.setFromMatrixColumn(e,1).length(),r=1/Mi.setFromMatrixColumn(e,2).length();return t[0]=s[0]*i,t[1]=s[1]*i,t[2]=s[2]*i,t[3]=0,t[4]=s[4]*a,t[5]=s[5]*a,t[6]=s[6]*a,t[7]=0,t[8]=s[8]*r,t[9]=s[9]*r,t[10]=s[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,s=e.x,i=e.y,a=e.z,r=Math.cos(s),l=Math.sin(s),o=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=r*h,p=r*d,v=l*h,b=l*d;t[0]=o*h,t[4]=-o*d,t[8]=c,t[1]=p+v*c,t[5]=u-b*c,t[9]=-l*o,t[2]=b-u*c,t[6]=v+p*c,t[10]=r*o}else if(e.order==="YXZ"){let u=o*h,p=o*d,v=c*h,b=c*d;t[0]=u+b*l,t[4]=v*l-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-l,t[2]=p*l-v,t[6]=b+u*l,t[10]=r*o}else if(e.order==="ZXY"){let u=o*h,p=o*d,v=c*h,b=c*d;t[0]=u-b*l,t[4]=-r*d,t[8]=v+p*l,t[1]=p+v*l,t[5]=r*h,t[9]=b-u*l,t[2]=-r*c,t[6]=l,t[10]=r*o}else if(e.order==="ZYX"){let u=r*h,p=r*d,v=l*h,b=l*d;t[0]=o*h,t[4]=v*c-p,t[8]=u*c+b,t[1]=o*d,t[5]=b*c+u,t[9]=p*c-v,t[2]=-c,t[6]=l*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,p=r*c,v=l*o,b=l*c;t[0]=o*h,t[4]=b-u*d,t[8]=v*d+p,t[1]=d,t[5]=r*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*d+v,t[10]=u-b*d}else if(e.order==="XZY"){let u=r*o,p=r*c,v=l*o,b=l*c;t[0]=o*h,t[4]=-d,t[8]=c*h,t[1]=u*d+b,t[5]=r*h,t[9]=p*d-v,t[2]=v*d-p,t[6]=l*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Of,e,Bf)}lookAt(e,t,s){let i=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Cs.crossVectors(s,fn),Cs.lengthSq()===0&&(Math.abs(s.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Cs.crossVectors(s,fn)),Cs.normalize(),Ir.crossVectors(fn,Cs),i[0]=Cs.x,i[4]=Ir.x,i[8]=fn.x,i[1]=Cs.y,i[5]=Ir.y,i[9]=fn.y,i[2]=Cs.z,i[6]=Ir.z,i[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,a=this.elements,r=s[0],l=s[4],o=s[8],c=s[12],h=s[1],d=s[5],u=s[9],p=s[13],v=s[2],b=s[6],m=s[10],f=s[14],A=s[3],C=s[7],y=s[11],x=s[15],M=i[0],S=i[4],g=i[8],w=i[12],R=i[1],I=i[5],P=i[9],O=i[13],L=i[2],B=i[6],j=i[10],K=i[14],N=i[3],F=i[7],$=i[11],H=i[15];return a[0]=r*M+l*R+o*L+c*N,a[4]=r*S+l*I+o*B+c*F,a[8]=r*g+l*P+o*j+c*$,a[12]=r*w+l*O+o*K+c*H,a[1]=h*M+d*R+u*L+p*N,a[5]=h*S+d*I+u*B+p*F,a[9]=h*g+d*P+u*j+p*$,a[13]=h*w+d*O+u*K+p*H,a[2]=v*M+b*R+m*L+f*N,a[6]=v*S+b*I+m*B+f*F,a[10]=v*g+b*P+m*j+f*$,a[14]=v*w+b*O+m*K+f*H,a[3]=A*M+C*R+y*L+x*N,a[7]=A*S+C*I+y*B+x*F,a[11]=A*g+C*P+y*j+x*$,a[15]=A*w+C*O+y*K+x*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[4],i=e[8],a=e[12],r=e[1],l=e[5],o=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],v=e[3],b=e[7],m=e[11],f=e[15],A=o*p-c*u,C=l*p-c*d,y=l*u-o*d,x=r*p-c*h,M=r*u-o*h,S=r*d-l*h;return t*(b*A-m*C+f*y)-s*(v*A-m*x+f*M)+i*(v*C-b*x+f*S)-a*(v*y-b*M+m*S)}determinantAffine(){let e=this.elements,t=e[0],s=e[4],i=e[8],a=e[1],r=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(r*h-l*c)-s*(a*h-l*o)+i*(a*c-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=s),this}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],v=e[12],b=e[13],m=e[14],f=e[15],A=t*l-s*r,C=t*o-i*r,y=t*c-a*r,x=s*o-i*l,M=s*c-a*l,S=i*c-a*o,g=h*b-d*v,w=h*m-u*v,R=h*f-p*v,I=d*m-u*b,P=d*f-p*b,O=u*f-p*m,L=A*O-C*P+y*I+x*R-M*w+S*g;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=(l*O-o*P+c*I)*B,e[1]=(i*P-s*O-a*I)*B,e[2]=(b*S-m*M+f*x)*B,e[3]=(u*M-d*S-p*x)*B,e[4]=(o*R-r*O-c*w)*B,e[5]=(t*O-i*R+a*w)*B,e[6]=(m*y-v*S-f*C)*B,e[7]=(h*S-u*y+p*C)*B,e[8]=(r*P-l*R+c*g)*B,e[9]=(s*R-t*P-a*g)*B,e[10]=(v*M-b*y+f*A)*B,e[11]=(d*y-h*M-p*A)*B,e[12]=(l*w-r*I-o*g)*B,e[13]=(t*I-s*w+i*g)*B,e[14]=(b*C-v*x-m*A)*B,e[15]=(h*x-d*C+u*A)*B,this}scale(e){let t=this.elements,s=e.x,i=e.y,a=e.z;return t[0]*=s,t[4]*=i,t[8]*=a,t[1]*=s,t[5]*=i,t[9]*=a,t[2]*=s,t[6]*=i,t[10]*=a,t[3]*=s,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,i))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let s=Math.cos(t),i=Math.sin(t),a=1-s,r=e.x,l=e.y,o=e.z,c=a*r,h=a*l;return this.set(c*r+s,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+s,h*o-i*r,0,c*o-i*l,h*o+i*r,a*o*o+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,i,a,r){return this.set(1,s,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,s){let i=this.elements,a=t._x,r=t._y,l=t._z,o=t._w,c=a+a,h=r+r,d=l+l,u=a*c,p=a*h,v=a*d,b=r*h,m=r*d,f=l*d,A=o*c,C=o*h,y=o*d,x=s.x,M=s.y,S=s.z;return i[0]=(1-(b+f))*x,i[1]=(p+y)*x,i[2]=(v-C)*x,i[3]=0,i[4]=(p-y)*M,i[5]=(1-(u+f))*M,i[6]=(m+A)*M,i[7]=0,i[8]=(v+C)*S,i[9]=(m-A)*S,i[10]=(1-(u+b))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,s){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let a=this.determinantAffine();if(a===0)return s.set(1,1,1),t.identity(),this;let r=Mi.set(i[0],i[1],i[2]).length(),l=Mi.set(i[4],i[5],i[6]).length(),o=Mi.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Dn.copy(this);let c=1/r,h=1/l,d=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),s.x=r,s.y=l,s.z=o,this}makePerspective(e,t,s,i,a,r,l=On,o=!1){let c=this.elements,h=2*a/(t-e),d=2*a/(s-i),u=(t+e)/(t-e),p=(s+i)/(s-i),v,b;if(o)v=a/(r-a),b=r*a/(r-a);else if(l===On)v=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(l===Ea)v=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,s,i,a,r,l=On,o=!1){let c=this.elements,h=2/(t-e),d=2/(s-i),u=-(t+e)/(t-e),p=-(s+i)/(s-i),v,b;if(o)v=1/(r-a),b=r/(r-a);else if(l===On)v=-2/(r-a),b=-(r+a)/(r-a);else if(l===Ea)v=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<16;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};Io.prototype.isMatrix4=!0;var wt=Io,Mi=new z,Dn=new wt,Of=new z(0,0,0),Bf=new z(1,1,1),Cs=new z,Ir=new z,fn=new z,uh=new wt,hh=new es,Ds=class n{constructor(e=0,t=0,s=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,i=this._order){return this._x=e,this._y=t,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){let i=e.elements,a=i[0],r=i[4],l=i[8],o=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zf=0,dh=new z,wi=new es,os=new wt,Pr=new z,ya=new z,Vf=new z,Hf=new es,ph=new z(1,0,0),fh=new z(0,1,0),mh=new z(0,0,1),gh={type:"added"},Gf={type:"removed"},Ti={type:"childadded",child:null},tc={type:"childremoved",child:null},gn=class n extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Ds,s=new es,i=new z(1,1,1);function a(){s.setFromEuler(t,!1)}function r(){t.setFromQuaternion(s,void 0,!1)}t._onChange(a),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ze}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Pr.copy(e):Pr.set(e,t,s);let i=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(ya,Pr,this.up):os.lookAt(Pr,ya,this.up),this.quaternion.setFromRotationMatrix(os),i&&(os.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(os),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gf),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,i=this.children.length;s<i;s++){let r=this.children[s].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,Vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,s=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*s-a[8]*i,a[13]+=s-a[1]*t-a[5]*s-a[9]*i,a[14]+=i-a[2]*t-a[6]*s-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){let a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0,s)}}toJSON(e){let t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];a(e.shapes,d)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));i.material=l}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(a(e.animations,o))}}if(t){let l=r(e.geometries),o=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),v=r(e.nodes);l.length>0&&(s.geometries=l),o.length>0&&(s.materials=o),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),d.length>0&&(s.shapes=d),u.length>0&&(s.skeletons=u),p.length>0&&(s.animations=p),v.length>0&&(s.nodes=v)}return s.object=i,s;function r(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){let i=e.children[s];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new z(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wf={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let i=null,a=null,r=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,s),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&u>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,s),i===null&&a!==null&&(i=a),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Wf)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let s=new Kn;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function nc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,s,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=s,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,s,i=Ke.workingColorSpace){if(e=Vc(e,1),t=et(t,0,1),s=et(s,0,1),t===0)this.r=this.g=this.b=s;else{let a=s<=.5?s*(1+t):s+t-s*t,r=2*s-a;this.r=nc(r,a,e+1/3),this.g=nc(r,a,e),this.b=nc(r,a,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function s(a){a!==void 0&&parseFloat(a)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=i[1],l=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let s=hd[e.toLowerCase()];return s!==void 0?this.setHex(s,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ke.workingToColorSpace(Qt.copy(this),e),Math.round(et(Qt.r*255,0,255))*65536+Math.round(et(Qt.g*255,0,255))*256+Math.round(et(Qt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Qt.copy(this),t);let s=Qt.r,i=Qt.g,a=Qt.b,r=Math.max(s,i,a),l=Math.min(s,i,a),o,c,h=(l+r)/2;if(l===r)o=0,c=0;else{let d=r-l;switch(c=h<=.5?d/(r+l):d/(2-r-l),r){case s:o=(i-a)/d+(i<a?6:0);break;case i:o=(a-s)/d+2;break;case a:o=(s-i)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=un){Ke.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,s=Qt.g,i=Qt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(i*255)})`}offsetHSL(e,t,s){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(Lr);let s=Ma(Rs.h,Lr.h,t),i=Ma(Rs.s,Lr.s,t),a=Ma(Rs.l,Lr.l,t);return this.setHSL(s,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,s=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*s+a[6]*i,this.g=a[1]*t+a[4]*s+a[7]*i,this.b=a[2]*t+a[5]*s+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Fe;Fe.NAMES=hd;var Hi=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new z,ls=new z,sc=new z,cs=new z,Ai=new z,Ei=new z,vh=new z,ic=new z,ac=new z,rc=new z,oc=new Mt,lc=new Mt,cc=new Mt,Ns=class n{constructor(e=new z,t=new z,s=new z){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,i){i.subVectors(s,t),Un.subVectors(e,t),i.cross(Un);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,s,i,a){Un.subVectors(i,t),ls.subVectors(s,t),sc.subVectors(e,t);let r=Un.dot(Un),l=Un.dot(ls),o=Un.dot(sc),c=ls.dot(ls),h=ls.dot(sc),d=r*c-l*l;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(c*o-l*h)*u,v=(r*h-l*o)*u;return a.set(1-p-v,v,p)}static containsPoint(e,t,s,i){return this.getBarycoord(e,t,s,i,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,s,i,a,r,l,o){return this.getBarycoord(e,t,s,i,cs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,cs.x),o.addScaledVector(r,cs.y),o.addScaledVector(l,cs.z),o)}static getInterpolatedAttribute(e,t,s,i,a,r){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,s),cc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(oc,a.x),r.addScaledVector(lc,a.y),r.addScaledVector(cc,a.z),r}static isFrontFacing(e,t,s,i){return Un.subVectors(s,t),ls.subVectors(e,t),Un.cross(ls).dot(i)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,i){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,s,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Un.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,i,a){return n.getInterpolation(e,this.a,this.b,this.c,t,s,i,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let s=this.a,i=this.b,a=this.c,r,l;Ai.subVectors(i,s),Ei.subVectors(a,s),ic.subVectors(e,s);let o=Ai.dot(ic),c=Ei.dot(ic);if(o<=0&&c<=0)return t.copy(s);ac.subVectors(e,i);let h=Ai.dot(ac),d=Ei.dot(ac);if(h>=0&&d<=h)return t.copy(i);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(s).addScaledVector(Ai,r);rc.subVectors(e,a);let p=Ai.dot(rc),v=Ei.dot(rc);if(v>=0&&p<=v)return t.copy(a);let b=p*c-o*v;if(b<=0&&c>=0&&v<=0)return l=c/(c-v),t.copy(s).addScaledVector(Ei,l);let m=h*v-p*d;if(m<=0&&d-h>=0&&p-v>=0)return vh.subVectors(a,i),l=(d-h)/(d-h+(p-v)),t.copy(i).addScaledVector(vh,l);let f=1/(m+b+u);return r=b*f,l=u*f,t.copy(s).addScaledVector(Ai,r).addScaledVector(Ei,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Us=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let a=s.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,l=a.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,Fn):Fn.fromBufferAttribute(a,r),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Nr.copy(s.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Dr.subVectors(this.max,_a),Ci.subVectors(e.a,_a),Ri.subVectors(e.b,_a),Ii.subVectors(e.c,_a),Is.subVectors(Ri,Ci),Ps.subVectors(Ii,Ri),ti.subVectors(Ci,Ii);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-ti.z,ti.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,ti.z,0,-ti.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-ti.y,ti.x,0];return!uc(t,Ci,Ri,Ii,Dr)||(t=[1,0,0,0,1,0,0,0,1],!uc(t,Ci,Ri,Ii,Dr))?!1:(Ur.crossVectors(Is,Ps),t=[Ur.x,Ur.y,Ur.z],uc(t,Ci,Ri,Ii,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new z,new z,new z,new z,new z,new z,new z,new z],Fn=new z,Nr=new Us,Ci=new z,Ri=new z,Ii=new z,Is=new z,Ps=new z,ti=new z,_a=new z,Dr=new z,Ur=new z,ni=new z;function uc(n,e,t,s,i){for(let a=0,r=n.length-3;a<=r;a+=3){ni.fromArray(n,a);let l=i.x*Math.abs(ni.x)+i.y*Math.abs(ni.y)+i.z*Math.abs(ni.z),o=e.dot(ni),c=t.dot(ni),h=s.dot(ni);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ut=new z,Fr=new Be,$f=0,It=class extends Qn{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$f++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=rd,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[s+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Ui(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=cn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),s=cn(s,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this}setXYZW(e,t,s,i,a){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),s=cn(s,this.array),i=cn(i,this.array),a=cn(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Pa=class extends It{constructor(e,t,s){super(new Uint16Array(e),t,s)}};var La=class extends It{constructor(e,t,s){super(new Uint32Array(e),t,s)}};var xt=class extends It{constructor(e,t,s){super(new Float32Array(e),t,s)}},qf=new Us,xa=new z,hc=new z,ri=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let s=this.center;t!==void 0?s.copy(t):qf.setFromPoints(e).getCenter(s);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,s.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let s=Math.sqrt(t),i=(s-this.radius)*.5;this.center.addScaledVector(xa,i/s),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(hc)),this.expandByPoint(xa.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zf=0,Tn=new wt,dc=new gn,Pi=new z,mn=new Us,ba=new Us,Gt=new z,kt=class n extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vf(e)?La:Pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let a=new Ze().getNormalMatrix(e);s.applyNormalMatrix(a),s.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,s){return Tn.makeTranslation(e,t,s),this.applyMatrix4(Tn),this}scale(e,t,s){return Tn.makeScale(e,t,s),this.applyMatrix4(Tn),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let s=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xt(s,3))}else{let s=Math.min(e.length,t.count);for(let i=0;i<s;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,i=t.length;s<i;s++){let a=t[s];mn.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let s=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let l=t[a];ba.setFromBufferAttribute(l),this.morphTargetsRelative?(Gt.addVectors(mn.min,ba.min),mn.expandByPoint(Gt),Gt.addVectors(mn.max,ba.max),mn.expandByPoint(Gt)):(mn.expandByPoint(ba.min),mn.expandByPoint(ba.max))}mn.getCenter(s);let i=0;for(let a=0,r=e.count;a<r;a++)Gt.fromBufferAttribute(e,a),i=Math.max(i,s.distanceToSquared(Gt));if(t)for(let a=0,r=t.length;a<r;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Gt.fromBufferAttribute(l,c),o&&(Pi.fromBufferAttribute(e,c),Gt.add(Pi)),i=Math.max(i,s.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=t.position,i=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new It(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let l=[],o=[];for(let g=0;g<s.count;g++)l[g]=new z,o[g]=new z;let c=new z,h=new z,d=new z,u=new Be,p=new Be,v=new Be,b=new z,m=new z;function f(g,w,R){c.fromBufferAttribute(s,g),h.fromBufferAttribute(s,w),d.fromBufferAttribute(s,R),u.fromBufferAttribute(a,g),p.fromBufferAttribute(a,w),v.fromBufferAttribute(a,R),h.sub(c),d.sub(c),p.sub(u),v.sub(u);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(b.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(I),l[g].add(b),l[w].add(b),l[R].add(b),o[g].add(m),o[w].add(m),o[R].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let g=0,w=A.length;g<w;++g){let R=A[g],I=R.start,P=R.count;for(let O=I,L=I+P;O<L;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let C=new z,y=new z,x=new z,M=new z;function S(g){x.fromBufferAttribute(i,g),M.copy(x);let w=l[g];C.copy(w),C.sub(x.multiplyScalar(x.dot(w))).normalize(),y.crossVectors(M,w);let I=y.dot(o[g])<0?-1:1;r.setXYZW(g,C.x,C.y,C.z,I)}for(let g=0,w=A.length;g<w;++g){let R=A[g],I=R.start,P=R.count;for(let O=I,L=I+P;O<L;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let u=0,p=s.count;u<p;u++)s.setXYZ(u,0,0,0);let i=new z,a=new z,r=new z,l=new z,o=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let v=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,v),a.fromBufferAttribute(t,b),r.fromBufferAttribute(t,m),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),l.fromBufferAttribute(s,v),o.fromBufferAttribute(s,b),c.fromBufferAttribute(s,m),l.add(h),o.add(h),c.add(h),s.setXYZ(v,l.x,l.y,l.z),s.setXYZ(b,o.x,o.y,o.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),s.setXYZ(u+0,h.x,h.y,h.z),s.setXYZ(u+1,h.x,h.y,h.z),s.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),p=0,v=0;for(let b=0,m=o.length;b<m;b++){l.isInterleavedBufferAttribute?p=o[b]*l.data.stride+l.offset:p=o[b]*h;for(let f=0;f<h;f++)u[v++]=c[p++]}return new It(u,h,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,s=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=e(o,s);t.setAttribute(l,c)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,s);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,o=r.length;l<o;l++){let c=r[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let s=this.attributes;for(let o in s){let c=s[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[o]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new z,Xf=new z,Yf=new Ze,kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,i){return this.normal.set(e,t,s),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){let i=pc.subVectors(s,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){let i=e.delta(pc),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return s===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let s=t||Yf.getNormalMatrix(e),i=this.coplanarPoint(pc).applyMatrix4(e),a=this.normal.applyMatrix3(s).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jf=0,Fs=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Zi,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Cc,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let s=e[t];if(s===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(s):i&&i.isVector2&&s&&s.isVector2||i&&i.isEuler&&s&&s.isEuler||i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(a){let r=[];for(let l in a){let o=a[l];delete o.metadata,r.push(o)}return r}if(t){let a=i(e.textures),r=i(e.images);a.length>0&&(s.textures=a),r.length>0&&(s.images=r)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new kn().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Be().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,s=null;if(t!==null){let i=t.length;s=new Array(i);for(let a=0;a!==i;++a)s[a]=t[a].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hs=new z,fc=new z,kr=new z,Or=new z,Na=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,s,i){fc.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),Or.copy(this.origin).sub(fc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(kr),l=Or.dot(this.direction),o=-Or.dot(kr),c=Or.lengthSq(),h=Math.abs(1-r*r),d,u,p,v;if(h>0)if(d=r*o-l,u=r*l-o,v=a*h,d>=0)if(u>=-v)if(u<=v){let b=1/h;d*=b,u*=b,p=d*(d+r*u+2*l)+u*(r*d+u+2*o)+c}else u=a,d=Math.max(0,-(r*u+l)),p=-d*d+u*(u+2*o)+c;else u=-a,d=Math.max(0,-(r*u+l)),p=-d*d+u*(u+2*o)+c;else u<=-v?(d=Math.max(0,-(-r*a+l)),u=d>0?-a:Math.min(Math.max(-a,-o),a),p=-d*d+u*(u+2*o)+c):u<=v?(d=0,u=Math.min(Math.max(-a,-o),a),p=u*(u+2*o)+c):(d=Math.max(0,-(r*a+l)),u=d>0?a:Math.min(Math.max(-a,-o),a),p=-d*d+u*(u+2*o)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+l)),p=-d*d+u*(u+2*o)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(fc).addScaledVector(kr,u),p}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let s=hs.dot(this.direction),i=hs.dot(hs)-s*s,a=e.radius*e.radius;if(i>a)return null;let r=Math.sqrt(a-i),l=s-r,o=s+r;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){let s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,i,a,r,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(s=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(s=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),s>r||a>i||((a>s||isNaN(s))&&(s=a),(r<i||isNaN(i))&&(i=r),d>=0?(l=(e.min.z-u.z)*d,o=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,o=(e.min.z-u.z)*d),s>o||l>i)||((l>s||s!==s)&&(s=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(s>=0?s:i,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,s,i,a){let r=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=e.x-r.x,u=e.y-r.y,p=e.z-r.z,v=t.x-r.x,b=t.y-r.y,m=t.z-r.z,f=s.x-r.x,A=s.y-r.y,C=s.z-r.z,y=Math.abs(o),x=Math.abs(c),M=Math.abs(h),S,g,w,R,I,P,O,L,B,j,K,N;if(y>=x&&y>=M?(w=o,P=d,B=v,N=f,o>=0?(S=c,g=h,R=u,I=p,O=b,L=m,j=A,K=C):(S=h,g=c,R=p,I=u,O=m,L=b,j=C,K=A)):x>=M?(w=c,P=u,B=b,N=A,c>=0?(S=h,g=o,R=p,I=d,O=m,L=v,j=C,K=f):(S=o,g=h,R=d,I=p,O=v,L=m,j=f,K=C)):(w=h,P=p,B=m,N=C,h>=0?(S=o,g=c,R=d,I=u,O=v,L=b,j=f,K=A):(S=c,g=o,R=u,I=d,O=b,L=v,j=A,K=f)),w===0)return null;let F=S/w,$=g/w,H=1/w,se=R-F*P,le=I-$*P,Ee=O-F*B,Ae=L-$*B,We=j-F*N,G=K-$*N,te=We*Ae-G*Ee,me=se*G-le*We,ke=Ee*le-Ae*se;if(i){if(te<0||me<0||ke<0)return null}else if((te<0||me<0||ke<0)&&(te>0||me>0||ke>0))return null;let Me=te+me+ke;if(Me===0)return null;let Xe=H*(te*P+me*B+ke*N);return(Me>0?Xe<0:Xe>0)?null:this.at(Xe/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends Fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yh=new wt,si=new Na,Br=new ri,_h=new z,zr=new z,Vr=new z,Hr=new z,mc=new z,Gr=new z,xh=new z,Wr=new z,ht=class extends gn{constructor(e=new kt,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let i=t[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let l=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){let s=this.geometry,i=s.attributes.position,a=s.morphAttributes.position,r=s.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(a&&l){Gr.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let h=l[o],d=a[o];h!==0&&(mc.fromBufferAttribute(d,e),r?Gr.addScaledVector(mc,h):Gr.addScaledVector(mc.sub(t),h))}t.add(Gr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Br.copy(s.boundingSphere),Br.applyMatrix4(a),si.copy(e.ray).recast(e.near),!(Br.containsPoint(si.origin)===!1&&(si.intersectSphere(Br,_h)===null||si.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(yh.copy(a).invert(),si.copy(e.ray).applyMatrix4(yh),!(s.boundingBox!==null&&si.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,s){let i,a=this.geometry,r=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(l!==null)if(Array.isArray(r))for(let v=0,b=u.length;v<b;v++){let m=u[v],f=r[m.materialIndex],A=Math.max(m.start,p.start),C=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,x=C;y<x;y+=3){let M=l.getX(y),S=l.getX(y+1),g=l.getX(y+2);i=$r(this,f,e,s,c,h,d,M,S,g),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=v,f=b;m<f;m+=3){let A=l.getX(m),C=l.getX(m+1),y=l.getX(m+2);i=$r(this,r,e,s,c,h,d,A,C,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let v=0,b=u.length;v<b;v++){let m=u[v],f=r[m.materialIndex],A=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,x=C;y<x;y+=3){let M=y,S=y+1,g=y+2;i=$r(this,f,e,s,c,h,d,M,S,g),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=v,f=b;m<f;m+=3){let A=m,C=m+1,y=m+2;i=$r(this,r,e,s,c,h,d,A,C,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Kf(n,e,t,s,i,a,r,l){let o;if(e.side===Zt?o=s.intersectTriangle(r,a,i,!0,l):o=s.intersectTriangle(i,a,r,e.side===Vs,l),o===null)return null;Wr.copy(l),Wr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Wr);return c<t.near||c>t.far?null:{distance:c,point:Wr.clone(),object:n}}function $r(n,e,t,s,i,a,r,l,o,c){n.getVertexPosition(l,zr),n.getVertexPosition(o,Vr),n.getVertexPosition(c,Hr);let h=Kf(n,e,t,s,zr,Vr,Hr,xh);if(h){let d=new z;Ns.getBarycoord(xh,zr,Vr,Hr,d),i&&(h.uv=Ns.getInterpolatedAttribute(i,l,o,c,d,new Be)),a&&(h.uv1=Ns.getInterpolatedAttribute(a,l,o,c,d,new Be)),r&&(h.normal=Ns.getInterpolatedAttribute(r,l,o,c,d,new z),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new z,materialIndex:0};Ns.getNormal(zr,Vr,Hr,u.normal),h.face=u,h.barycoord=d}return h}var po=class extends hn{constructor(e=null,t=1,s=1,i,a,r,l,o,c=Wt,h=Wt,d,u){super(null,r,l,o,c,h,i,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=new ri,jf=new Be(.5,.5),qr=new z,Da=class{constructor(e=new kn,t=new kn,s=new kn,i=new kn,a=new kn,r=new kn){this.planes=[e,t,s,i,a,r]}set(e,t,s,i,a,r){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(s),l[3].copy(i),l[4].copy(a),l[5].copy(r),this}copy(e){let t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=On,s=!1){let i=this.planes,a=e.elements,r=a[0],l=a[1],o=a[2],c=a[3],h=a[4],d=a[5],u=a[6],p=a[7],v=a[8],b=a[9],m=a[10],f=a[11],A=a[12],C=a[13],y=a[14],x=a[15];if(i[0].setComponents(c-r,p-h,f-v,x-A).normalize(),i[1].setComponents(c+r,p+h,f+v,x+A).normalize(),i[2].setComponents(c+l,p+d,f+b,x+C).normalize(),i[3].setComponents(c-l,p-d,f-b,x-C).normalize(),s)i[4].setComponents(o,u,m,y).normalize(),i[5].setComponents(c-o,p-u,f-m,x-y).normalize();else if(i[4].setComponents(c-o,p-u,f-m,x-y).normalize(),t===On)i[5].setComponents(c+o,p+u,f+m,x+y).normalize();else if(t===Ea)i[5].setComponents(o,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){ii.center.set(0,0,0);let t=jf.distanceTo(e.center);return ii.radius=.7071067811865476+t,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){let t=this.planes,s=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(s)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let s=0;s<6;s++){let i=t[s];if(qr.x=i.normal.x>0?e.max.x:e.min.x,qr.y=i.normal.y>0?e.max.y:e.min.y,qr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fo=class extends Fs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bh=new wt,bc=new Na,Zr=new ri,Xr=new z,Gi=class extends gn{constructor(e=new kt,t=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Zr.copy(s.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=a,e.ray.intersectsSphere(Zr)===!1)return;bh.copy(i).invert(),bc.copy(e.ray).applyMatrix4(bh);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=s.index,d=s.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let v=u,b=p;v<b;v++){let m=c.getX(v);Xr.fromBufferAttribute(d,m),Sh(Xr,m,o,i,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let v=u,b=p;v<b;v++)Xr.fromBufferAttribute(d,v),Sh(Xr,v,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let i=t[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let l=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}};function Sh(n,e,t,s,i,a,r){let l=bc.distanceSqToPoint(n);if(l<t){let o=new z;bc.closestPointToPoint(n,o),o.applyMatrix4(s);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Ua=class extends hn{constructor(e=[],t=Hs,s,i,a,r,l,o,c,h){super(e,t,s,i,a,r,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ks=class extends hn{constructor(e,t,s=Hn,i,a,r,l=Wt,o=Wt,c,h=jn,d=1){if(h!==jn&&h!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,a,r,l,o,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends ks{constructor(e,t=Hn,s=Hs,i,a,r=Wt,l=Wt,o,c=jn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,s,i,a,r,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fa=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wi=class n extends kt{constructor(e=1,t=1,s=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:i,heightSegments:a,depthSegments:r};let l=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);let o=[],c=[],h=[],d=[],u=0,p=0;v("z","y","x",-1,-1,s,t,e,r,a,0),v("z","y","x",1,-1,s,t,-e,r,a,1),v("x","z","y",1,1,e,s,t,i,r,2),v("x","z","y",1,-1,e,s,-t,i,r,3),v("x","y","z",1,-1,e,t,s,i,a,4),v("x","y","z",-1,-1,e,t,-s,i,a,5),this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function v(b,m,f,A,C,y,x,M,S,g,w){let R=y/S,I=x/g,P=y/2,O=x/2,L=M/2,B=S+1,j=g+1,K=0,N=0,F=new z;for(let $=0;$<j;$++){let H=$*I-O;for(let se=0;se<B;se++){let le=se*R-P;F[b]=le*A,F[m]=H*C,F[f]=L,c.push(F.x,F.y,F.z),F[b]=0,F[m]=0,F[f]=M>0?1:-1,h.push(F.x,F.y,F.z),d.push(se/S),d.push(1-$/g),K+=1}}for(let $=0;$<g;$++)for(let H=0;H<S;H++){let se=u+H+B*$,le=u+H+B*($+1),Ee=u+(H+1)+B*($+1),Ae=u+(H+1)+B*$;o.push(se,le,Ae),o.push(le,Ee,Ae),N+=6}l.addGroup(p,N,w),p+=N,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ka=class n extends kt{constructor(e=1,t=32,s=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:s,thetaLength:i},t=Math.max(3,t);let a=[],r=[],l=[],o=[],c=new z,h=new Be;r.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=s+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,o.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var fs=class n extends kt{constructor(e=1,t=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:i};let a=e/2,r=t/2,l=Math.floor(s),o=Math.floor(i),c=l+1,h=o+1,d=e/l,u=t/o,p=[],v=[],b=[],m=[];for(let f=0;f<h;f++){let A=f*u-r;for(let C=0;C<c;C++){let y=C*d-a;v.push(y,-A,0),b.push(0,0,1),m.push(C/l),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let A=0;A<l;A++){let C=A+c*f,y=A+c*(f+1),x=A+1+c*(f+1),M=A+1+c*f;p.push(C,y,M),p.push(y,x,M)}this.setIndex(p),this.setAttribute("position",new xt(v,3)),this.setAttribute("normal",new xt(b,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Oa=class n extends kt{constructor(e=.5,t=1,s=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:i,thetaStart:a,thetaLength:r},s=Math.max(3,s),i=Math.max(1,i);let l=[],o=[],c=[],h=[],d=e,u=(t-e)/i,p=new z,v=new Be;for(let b=0;b<=i;b++){for(let m=0;m<=s;m++){let f=a+m/s*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),o.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}d+=u}for(let b=0;b<i;b++){let m=b*(s+1);for(let f=0;f<s;f++){let A=f+m,C=A,y=A+s+1,x=A+s+2,M=A+1;l.push(C,y,M),l.push(y,x,M)}}this.setIndex(l),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bn=class n extends kt{constructor(e=1,t=32,s=16,i=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:i,phiLength:a,thetaStart:r,thetaLength:l},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));let o=Math.min(r+l,Math.PI),c=0,h=[],d=new z,u=new z,p=[],v=[],b=[],m=[];for(let f=0;f<=s;f++){let A=[],C=f/s,y=r+C*l,x=e*Math.cos(y),M=Math.sqrt(e*e-x*x),S=0;f===0&&r===0?S=.5/t:f===s&&o===Math.PI&&(S=-.5/t);for(let g=0;g<=t;g++){let w=g/t,R=i+w*a;d.x=-M*Math.cos(R),d.y=x,d.z=M*Math.sin(R),v.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),m.push(w+S,1-C),A.push(c++)}h.push(A)}for(let f=0;f<s;f++)for(let A=0;A<t;A++){let C=h[f][A+1],y=h[f][A],x=h[f+1][A],M=h[f+1][A+1];(f!==0||r>0)&&p.push(C,y,M),(f!==s-1||o<Math.PI)&&p.push(y,x,M)}this.setIndex(p),this.setAttribute("position",new xt(v,3)),this.setAttribute("normal",new xt(b,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ui(n){let e={};for(let t in n){e[t]={};for(let s in n[t]){let i=n[t][s];if(Mh(i))i.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=i.clone();else if(Array.isArray(i))if(Mh(i[0])){let a=[];for(let r=0,l=i.length;r<l;r++)a[r]=i[r].clone();e[t][s]=a}else e[t][s]=i.slice();else e[t][s]=i}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let s=ui(n[t]);for(let i in s)e[i]=s[i]}return e}function Mh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var vs={clone:ui,merge:tn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends Fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ui(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let s={};for(let i in this.extensions)this.extensions[i]===!0&&(s[i]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let s in e.uniforms){let i=e.uniforms[s];switch(this.uniforms[s]={},i.type){case"t":this.uniforms[s].value=t[i.value]||null;break;case"c":this.uniforms[s].value=new Fe().setHex(i.value);break;case"v2":this.uniforms[s].value=new Be().fromArray(i.value);break;case"v3":this.uniforms[s].value=new z().fromArray(i.value);break;case"v4":this.uniforms[s].value=new Mt().fromArray(i.value);break;case"m3":this.uniforms[s].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[s].value=new wt().fromArray(i.value);break;default:this.uniforms[s].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$i=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var go=class extends Fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends Fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Li(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Os=class{constructor(e,t,s,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(s),this.sampleValues=t,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,s=this._cachedIndex,i=t[s],a=t[s-1];n:{e:{let r;t:{s:if(!(e<i)){for(let l=s+2;;){if(i===void 0){if(e<a)break s;return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===l)break;if(a=i,i=t[++s],e<i)break e}r=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(s=2,a=l);for(let o=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===o)break;if(i=a,a=t[--s-1],e>=a)break e}r=s,s=0;break t}break n}for(;s<r;){let l=s+r>>>1;e<t[l]?r=l:s=l+1}if(i=t[s],a=t[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,i)}return this.interpolate_(s,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=s[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yo=class extends Os{constructor(e,t,s,i){super(e,t,s,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,s){let i=this.parameterPositions,a=e-2,r=e+1,l=i[a],o=i[r];if(l===void 0)switch(this.getSettings_().endingStart){case _c:a=e,l=2*t-s;break;case xc:a=i.length-2,l=t+i[a]-i[a+1];break;default:a=e,l=s}if(o===void 0)switch(this.getSettings_().endingEnd){case _c:r=e,o=2*s-t;break;case xc:r=1,o=s+i[1]-i[0];break;default:r=e-1,o=t}let c=(s-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-s),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(s-t)/(i-t),b=v*v,m=b*v,f=-u*m+2*u*b-u*v,A=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*v+1,C=(-1-p)*m+(1.5+p)*b+.5*v,y=p*m-p*b;for(let x=0;x!==l;++x)a[x]=f*r[h+x]+A*r[c+x]+C*r[o+x]+y*r[d+x];return a}},_o=class extends Os{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(s-t)/(i-t),d=1-h;for(let u=0;u!==l;++u)a[u]=r[c+u]*d+r[o+u]*h;return a}},xo=class extends Os{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends Os{interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(s-t)/(i-t),b=1-v;for(let m=0;m!==l;++m)a[m]=r[c+m]*b+r[o+m]*v;return a}let u=l*2,p=e-1;for(let v=0;v!==l;++v){let b=r[c+v],m=r[o+v],f=p*u+v*2,A=d[f],C=d[f+1],y=e*u+v*2,x=h[y],M=h[y+1],S=sm(s,t,A,x,i);a[v]=dd(S,b,C,M,m)}return a}};function dd(n,e,t,s,i){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*s+n*n*n*i}function nm(n,e,t,s,i){let a=1-n;return 3*a*a*(t-e)+6*a*n*(s-t)+3*n*n*(i-s)}function sm(n,e,t,s,i){let a=(n-e)/(i-e);for(let r=0;r<8;r++){let l=dd(a,e,t,s,i)-n;if(Math.abs(l)<1e-10)break;let o=nm(a,e,t,s,i);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var vn=class{constructor(e,t,s,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(t,this.TimeBufferType),this.values=Li(s,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,s;if(t.toJSON!==this.toJSON)s=t.toJSON(e);else{s={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(s.interpolation=i),gc(e.settings)&&(s.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)})}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case Kr:t=this.InterpolantFactoryMethodSmooth;break;case vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return He("KeyframeTrack:",s),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Kr;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]*=e;gc(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}trim(e,t){let s=this.times,i=s.length,a=0,r=i-1;for(;a!==i&&s[a]<e;)++a;for(;r!==-1&&s[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);let l=this.getValueSize();this.times=s.slice(a,r),this.values=this.values.slice(a*l,r*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,i=this.values,a=s.length;a===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let l=0;l!==a;l++){let o=s[l];if(typeof o=="number"&&isNaN(o)){$e("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(r!==null&&r>o){$e("KeyframeTrack: Out of order keys.",this,l,o,r),e=!1;break}r=o}if(i!==void 0&&yf(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),s=this.getValueSize(),i=this.getInterpolation()===Kr,a=e.length-1,r=1;for(let l=1;l<a;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)o=!0;else{let d=l*s,u=d-s,p=d+s;for(let v=0;v!==s;++v){let b=t[d+v];if(b!==t[u+v]||b!==t[p+v]){o=!0;break}}}if(o){if(l!==r){e[r]=e[l];let d=l*s,u=r*s;for(let p=0;p!==s;++p)t[u+p]=t[d+p]}++r}}if(a>0){e[r]=e[a];for(let l=a*s,o=r*s,c=0;c!==s;++c)t[o+c]=t[l+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*s)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),s=this.constructor,i=new s(this.name,e,t);return i.createInterpolant=this.createInterpolant,gc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wh(n,e){for(let t=0,s=n.length;t!==s;t+=2)n[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=lo;var Bs=class extends vn{constructor(e,t,s){super(e,t,s)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=wa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends vn{constructor(e,t,s,i){super(e,t,s,i)}};So.prototype.ValueTypeName="color";var Mo=class extends vn{constructor(e,t,s,i){super(e,t,s,i)}};Mo.prototype.ValueTypeName="number";var wo=class extends Os{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,o=(s-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)es.slerpFlat(a,0,r,c-l,r,c,o);return a}},Ba=class extends vn{constructor(e,t,s,i){super(e,t,s,i)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends vn{constructor(e,t,s){super(e,t,s)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=wa;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends vn{constructor(e,t,s,i){super(e,t,s,i)}};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,s){let i=this,a=!1,r=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,l),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,l),r===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pd=new Ao,Eo=class{constructor(e){this.manager=e!==void 0?e:pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let s=this;return new Promise(function(i,a){s.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=new z,Jr=new es,Yn=new z,za=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yr,Jr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Jr,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){super.updateWorldMatrix(e,t,s),this.matrixWorld.decompose(Yr,Jr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Jr,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ls=new z,Th=new Be,Ah=new Be,en=class extends za{constructor(e=50,t=1,s=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,s,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,s=2*t,i=this.aspect*s,a=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/o,t-=r.offsetY*s/c,i*=r.width/o,s*=r.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ms=class extends za{constructor(e=-1,t=1,s=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=s-e,r=s+e,l=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ni=-90,Di=1,Co=class extends gn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(Ni,Di,e,t);i.layers=this.layers,this.add(i);let a=new en(Ni,Di,e,t);a.layers=this.layers,this.add(a);let r=new en(Ni,Di,e,t);r.layers=this.layers,this.add(r);let l=new en(Ni,Di,e,t);l.layers=this.layers,this.add(l);let o=new en(Ni,Di,e,t);o.layers=this.layers,this.add(o);let c=new en(Ni,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[s,i,a,r,l,o]=t;for(let c of t)this.remove(c);if(e===On)s.up.set(0,1,0),s.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ea)s.up.set(0,-1,0),s.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,l,o,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(s,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(s,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(s,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(s,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),s.texture.generateMipmaps=b,e.setRenderTarget(s,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=v,s.texture.needsPMREMUpdate=!0}},Ro=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Va=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=im.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function im(){this._document.hidden===!1&&this.reset()}var Gc="\\[\\]\\.:\\/",am=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",rm="[^"+Gc.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Wc),lm=/(WCOD+)?/.source.replace("WCOD",rm),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),hm=new RegExp("^"+om+lm+cm+um+"$"),dm=["material","materials","bones","map"],Sc=class{constructor(e,t,s){let i=s||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let s=this._targetGroup.nCachedObjects_,i=this._bindings[s];i!==void 0&&i.getValue(e,t)}setValue(e,t){let s=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=s.length;i!==a;++i)s[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].unbind()}},_t=class n{constructor(e,t,s){this.path=t,this.parsedPath=s||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,s){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,s):new n(e,t,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(am,"")}static parseTrackName(e){let t=hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=s.nodeName&&s.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=s.nodeName.substring(i+1);dm.indexOf(a)!==-1&&(s.nodeName=s.nodeName.substring(0,i),s.objectName=a)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(t);if(s!==void 0)return s}if(e.children){let s=function(a){for(let r=0;r<a.length;r++){let l=a[r];if(l.name===t||l.uuid===t)return l;let o=s(l.children);if(o)return o}return null},i=s(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)e[t++]=s[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,s=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=t.objectIndex;switch(s){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Sc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mx=new Float32Array(1);var Jc=class Jc{constructor(e,t,s,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=s,a[3]=i,this}};Jc.prototype.isMatrix2=!0;var Mc=Jc;function $c(n,e,t,s){let i=pm(s);switch(t){case Uc:return n*e;case kc:return n*e/i.components*i.byteLength;case ko:return n*e/i.components*i.byteLength;case $s:return n*e*2/i.components*i.byteLength;case Oo:return n*e*2/i.components*i.byteLength;case Fc:return n*e*3/i.components*i.byteLength;case En:return n*e*4/i.components*i.byteLength;case Bo:return n*e*4/i.components*i.byteLength;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case er:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Go:return Math.max(n,16)*Math.max(e,8)/4;case zo:case Ho:return Math.max(n,8)*Math.max(e,8)/2;case Wo:case $o:case Zo:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case tr:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ul:case hl:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pl:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nr:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(n){switch(n){case _n:case Pc:return{byteLength:1,components:1};case Xi:case Lc:case Ot:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Hn:case Do:case Gn:return{byteLength:4,components:1};case Nc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ud(){let n=null,e=!1,t=null,s=null;function i(a,r){s=n.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(s=n.requestAnimationFrame(i),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function mm(n){let e=new WeakMap;function t(l,o){let c=l.array,h=l.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(o,u),n.bufferData(o,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function s(l,o,c){let h=o.array,d=o.updateRanges;if(n.bindBuffer(c,l),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<d.length;p++){let v=d[u],b=d[p];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++u,d[u]=b)}d.length=u+1;for(let p=0,v=d.length;p<v;p++){let b=d[p];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=e.get(l);o&&(n.deleteBuffer(o.buffer),e.delete(l))}function r(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,l,o),c.version=l.version}}return{get:i,remove:a,update:r}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,fg=`uniform sampler2D dfgLUT;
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,w0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,G0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:gm,alphahash_pars_fragment:vm,alphamap_fragment:ym,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:Mm,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Em,bsdfs:Cm,iridescence_fragment:Rm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Dm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:km,color_vertex:Om,common:Bm,cube_uv_reflection_fragment:zm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:$m,colorspace_fragment:qm,colorspace_pars_fragment:Zm,envmap_fragment:Xm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:lg,envmap_vertex:jm,fog_vertex:Qm,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:sg,lightmap_pars_fragment:ig,lights_lambert_fragment:ag,lights_lambert_pars_fragment:rg,lights_pars_begin:og,lights_toon_fragment:cg,lights_toon_pars_fragment:ug,lights_phong_fragment:hg,lights_phong_pars_fragment:dg,lights_physical_fragment:pg,lights_physical_pars_fragment:fg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:vg,lightprobes_pars_fragment:yg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:Sg,map_fragment:Mg,map_pars_fragment:wg,map_particle_fragment:Tg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Rg,morphcolor_vertex:Ig,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ng,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:kg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Gg,opaque_fragment:Wg,packing:$g,premultiplied_alpha_fragment:qg,project_vertex:Zg,dithering_fragment:Xg,dithering_pars_fragment:Yg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:s0,skinning_vertex:i0,skinnormal_vertex:a0,specularmap_fragment:r0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:u0,transmission_pars_fragment:h0,uv_pars_fragment:d0,uv_pars_vertex:p0,uv_vertex:f0,worldpos_vertex:m0,background_vert:g0,background_frag:v0,backgroundCube_vert:y0,backgroundCube_frag:_0,cube_vert:x0,cube_frag:b0,depth_vert:S0,depth_frag:M0,distance_vert:w0,distance_frag:T0,equirect_vert:A0,equirect_frag:E0,linedashed_vert:C0,linedashed_frag:R0,meshbasic_vert:I0,meshbasic_frag:P0,meshlambert_vert:L0,meshlambert_frag:N0,meshmatcap_vert:D0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:k0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:V0,meshtoon_vert:H0,meshtoon_frag:G0,points_vert:W0,points_frag:$0,shadow_vert:q0,shadow_frag:Z0,sprite_vert:X0,sprite_frag:Y0},_e={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ns={basic:{uniforms:tn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:tn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:tn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:tn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:tn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:tn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:tn([_e.points,_e.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:tn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:tn([_e.common,_e.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:tn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:tn([_e.sprite,_e.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:tn([_e.common,_e.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:tn([_e.lights,_e.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ns.physical={uniforms:tn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var yl={r:0,b:0,g:0},J0=new wt,Fd=new Ze;Fd.set(-1,0,0,0,1,0,0,0,1);function K0(n,e,t,s,i,a){let r=new Fe(0),l=i===!0?0:1,o,c,h=null,d=0,u=null;function p(A){let C=A.isScene===!0?A.background:null;if(C&&C.isTexture){let y=A.backgroundBlurriness>0;C=e.get(C,y)}return C}function v(A){let C=!1,y=p(A);y===null?m(r,l):y&&y.isColor&&(m(y,1),C=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(A,C){let y=p(C);y&&(y.isCubeTexture||y.mapping===Ya)?(c===void 0&&(c=new ht(new Wi(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:ui(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fd),c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==ot,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new ht(new fs(2,2),new it({name:"BackgroundMaterial",uniforms:ui(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.toneMapped=Ke.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function m(A,C){A.getRGB(yl,Hc(n)),t.buffers.color.setClear(yl.r,yl.g,yl.b,C,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(A,C=1){r.set(A),l=C,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(r,l)},render:v,addToRenderList:b,dispose:f}}function j0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},i=u(null),a=i,r=!1;function l(I,P,O,L,B){let j=!1,K=d(I,L,O,P);a!==K&&(a=K,c(a.object)),j=p(I,L,O,B),j&&v(I,L,O,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(I,P,O,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function o(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,P,O,L){let B=L.wireframe===!0,j=s[P.id];j===void 0&&(j={},s[P.id]=j);let K=I.isInstancedMesh===!0?I.id:0,N=j[K];N===void 0&&(N={},j[K]=N);let F=N[O.id];F===void 0&&(F={},N[O.id]=F);let $=F[B];return $===void 0&&($=u(o()),F[B]=$),$}function u(I){let P=[],O=[],L=[];for(let B=0;B<t;B++)P[B]=0,O[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,P,O,L){let B=a.attributes,j=P.attributes,K=0,N=O.getAttributes();for(let F in N)if(N[F].location>=0){let H=B[F],se=j[F];if(se===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(se=I.instanceColor)),H===void 0||H.attribute!==se||se&&H.data!==se.data)return!0;K++}return a.attributesNum!==K||a.index!==L}function v(I,P,O,L){let B={},j=P.attributes,K=0,N=O.getAttributes();for(let F in N)if(N[F].location>=0){let H=j[F];H===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));let se={};se.attribute=H,H&&H.data&&(se.data=H.data),B[F]=se,K++}a.attributes=B,a.attributesNum=K,a.index=L}function b(){let I=a.newAttributes;for(let P=0,O=I.length;P<O;P++)I[P]=0}function m(I){f(I,0)}function f(I,P){let O=a.newAttributes,L=a.enabledAttributes,B=a.attributeDivisors;O[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),B[I]!==P&&(n.vertexAttribDivisor(I,P),B[I]=P)}function A(){let I=a.newAttributes,P=a.enabledAttributes;for(let O=0,L=P.length;O<L;O++)P[O]!==I[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function C(I,P,O,L,B,j,K){K===!0?n.vertexAttribIPointer(I,P,O,B,j):n.vertexAttribPointer(I,P,O,L,B,j)}function y(I,P,O,L){b();let B=L.attributes,j=O.getAttributes(),K=P.defaultAttributeValues;for(let N in j){let F=j[N];if(F.location>=0){let $=B[N];if($===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let H=$.normalized,se=$.itemSize,le=e.get($);if(le===void 0)continue;let Ee=le.buffer,Ae=le.type,We=le.bytesPerElement,G=Ae===n.INT||Ae===n.UNSIGNED_INT||$.gpuType===Do;if($.isInterleavedBufferAttribute){let te=$.data,me=te.stride,ke=$.offset;if(te.isInstancedInterleavedBuffer){for(let Me=0;Me<F.locationSize;Me++)f(F.location+Me,te.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<F.locationSize;Me++)m(F.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let Me=0;Me<F.locationSize;Me++)C(F.location+Me,se/F.locationSize,Ae,H,me*We,(ke+se/F.locationSize*Me)*We,G)}else{if($.isInstancedBufferAttribute){for(let te=0;te<F.locationSize;te++)f(F.location+te,$.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<F.locationSize;te++)m(F.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let te=0;te<F.locationSize;te++)C(F.location+te,se/F.locationSize,Ae,H,se*We,se/F.locationSize*te*We,G)}}else if(K!==void 0){let H=K[N];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(F.location,H);break;case 3:n.vertexAttrib3fv(F.location,H);break;case 4:n.vertexAttrib4fv(F.location,H);break;default:n.vertexAttrib1fv(F.location,H)}}}}A()}function x(){w();for(let I in s){let P=s[I];for(let O in P){let L=P[O];for(let B in L){let j=L[B];for(let K in j)h(j[K].object),delete j[K];delete L[B]}}delete s[I]}}function M(I){if(s[I.id]===void 0)return;let P=s[I.id];for(let O in P){let L=P[O];for(let B in L){let j=L[B];for(let K in j)h(j[K].object),delete j[K];delete L[B]}}delete s[I.id]}function S(I){for(let P in s){let O=s[P];for(let L in O){let B=O[L];if(B[I.id]===void 0)continue;let j=B[I.id];for(let K in j)h(j[K].object),delete j[K];delete B[I.id]}}}function g(I){for(let P in s){let O=s[P],L=I.isInstancedMesh===!0?I.id:0,B=O[L];if(B!==void 0){for(let j in B){let K=B[j];for(let N in K)h(K[N].object),delete K[N];delete B[j]}delete O[L],Object.keys(O).length===0&&delete s[P]}}}function w(){R(),r=!0,a!==i&&(a=i,c(a.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:w,resetDefaultState:R,dispose:x,releaseStatesOfGeometry:M,releaseStatesOfObject:g,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:m,disableUnusedAttributes:A}}function Q0(n,e,t){let s;function i(o){s=o}function a(o,c){n.drawArrays(s,o,c),t.update(c,s,1)}function r(o,c,h){h!==0&&(n.drawArraysInstanced(s,o,c,h),t.update(c,s,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=l}function ev(n,e,t,s){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){return!(S!==En&&s.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let g=S===Ot&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==_n&&S!==Gn&&!g&&s.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:y,maxSamples:x,samples:M}}function tv(n){let e=this,t=null,s=0,i=!1,a=!1,r=new kn,l=new Ze,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||s!==0||i;return i=u,s=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!i||v===null||v.length===0||a&&!m)a?h(null):c();else{let A=a?0:s,C=A*4,y=f.clippingState||null;o.value=y,y=h(v,u,C,p);for(let x=0;x!==C;++x)y[x]=t[x];f.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function h(d,u,p,v){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=o.value,v!==!0||m===null){let f=p+b*4,A=u.matrixWorldInverse;l.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let C=0,y=p;C!==b;++C,y+=4)r.copy(d[C]).applyMatrix4(A,l),r.normal.toArray(m,y),m[y+3]=r.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var ji=4,nv=6,sv=20,iv=256,sr=new ms,fd=new Fe,Kc=null,jc=0,Qc=0,eu=!1,av=new z,hi=new z,xl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,s=.1,i=100,a={}){let{size:r=256,position:l=av}=a;Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,s,i,o,l),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,jc,Qc),this._renderer.xr.enabled=eu,e.scissorTest=!1,Ki(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Ot,format:En,colorSpace:Ta,depthBuffer:!1},i=md(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(e,t,s);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=rv(a)),this._blurMaterial=lv(a,e,t),this._ggxMaterial=ov(a,e,t)}return i}_compileMaterial(e){let t=new ht(new kt,e);this._renderer.compile(t,sr)}_sceneToCubeUV(e,t,s,i,a){let o=new en(90,1,t,s),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(fd),d.toneMapping=Vn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new Wi,new ps({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,f=!1,A=e.background;A?A.isColor&&(m.color.copy(A),e.background=null,f=!0):(m.color.copy(fd),f=!0);for(let C=0;C<6;C++){let y=C%3;y===0?(o.up.set(0,c[C],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x+h[C],a.y,a.z)):y===1?(o.up.set(0,0,c[C]),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y+h[C],a.z)):(o.up.set(0,c[C],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y,a.z+h[C]));let x=this._cubeSize;Ki(i,y*x,C>2?x:0,x,x),d.setRenderTarget(i),f&&d.render(b,o),d.render(e,o)}d.toneMapping=p,d.autoClear=u,e.background=A}_textureToCubeUV(e,t){let s=this._renderer,i=e.mapping===Hs||e.mapping===ci;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());let a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let l=a.uniforms;l.envMap.value=e;let o=this._cubeSize;Ki(t,0,0,3*o,2*o),s.setRenderTarget(t),s.render(r,sr)}_applyPMREM(e){let t=this._renderer,s=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=s}_applyGGXFilter(e,t,s){let i=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,l=this._lodMeshes[s];l.material=r;let o=r.uniforms,c=s/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:v}=this,b=this._sizeLods[s],m=3*b*(s>v-ji?s-v+ji:0),f=4*(this._cubeSize-b);o.envMap.value=e.texture,o.roughness.value=p,o.mipInt.value=v-t,Ki(a,m,f,3*b,2*b),i.setRenderTarget(a),i.render(l,sr),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=v-s,Ki(e,m,f,3*b,2*b),i.setRenderTarget(e),i.render(l,sr)}_blur(e,t,s,i){let a=this._pingPongRenderTarget,r=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,s,r),this._blurPass(a,e,s,s,r)}_blurPass(e,t,s,i,a){let r=this._renderer,l=this._blurMaterial,o=this._lodMeshes[i];o.material=l;let c=l.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-s;let h=this._sizeLods[i],d=3*h*(i>this._lodMax-ji?i-this._lodMax+ji:0),u=4*(this._cubeSize-h);Ki(t,d,u,3*h,2*h),r.setRenderTarget(t),r.render(o,sr)}};function rv(n){let e=[],t=[],s=n,i=n-ji+1+nv;for(let a=0;a<i;a++){let r=Math.pow(2,s);e.push(r);let l=1/(r-2),o=-l,c=1+l,h=[o,o,c,o,c,c,o,o,c,c,o,c],d=6,u=6,p=3,v=new Float32Array(p*u*d),b=new Float32Array(p*u*d);for(let f=0;f<d;f++){let A=f%3*2/3-1,C=f>2?0:-1,y=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(y,p*u*f);for(let x=0;x<u;x++){let M=h[x*2]*2-1,S=h[x*2+1]*2-1;f===0?hi.set(1,S,M):f===1?hi.set(-M,1,-S):f===2?hi.set(-M,S,1):f===3?hi.set(-1,S,-M):f===4?hi.set(-M,-1,S):hi.set(M,S,-1),hi.toArray(b,(f*u+x)*p)}}let m=new kt;m.setAttribute("position",new It(v,p)),m.setAttribute("outputDirection",new It(b,p)),t.push(new ht(m,null)),s>ji&&s--}return{lodMeshes:t,sizeLods:e}}function md(n,e,t){let s=new Tt(n,e,t);return s.texture.mapping=Ya,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ki(n,e,t,s,i){n.viewport.set(e,t,s,i),n.scissor.set(e,t,s,i)}function ov(n,e,t){return new it({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:iv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function lv(n,e,t){return new it({name:"SphericalGaussianBlur",defines:{SAMPLES:sv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function gd(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function vd(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ml(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var bl=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let s={width:e,height:e,depth:1},i=[s,s,s,s,s,s];this.texture=new Ua(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wi(5,5,5),a=new it({name:"CubemapFromEquirect",uniforms:ui(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Zt,blending:An});a.uniforms.tEquirect.value=t;let r=new ht(i,a),l=t.minFilter;return t.minFilter===Gs&&(t.minFilter=qt),new Co(1,10,this).update(e,r),t.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,s=!0,i=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,s,i);e.setRenderTarget(a)}};function cv(n){let e=new WeakMap,t=new WeakMap,s=null;function i(u,p=!1){return u==null?null:p?r(u):a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===Po||p===Lo)if(e.has(u)){let v=e.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let b=new bl(v.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),l(b.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){let p=u.mapping,v=p===Po||p===Lo,b=p===Hs||p===ci;if(v||b){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return s===null&&(s=new xl(n)),m=v?s.fromEquirectangular(u,m):s.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let A=u.image;return v&&A&&A.height>0||b&&A&&o(A)?(s===null&&(s=new xl(n)),m=v?s.fromEquirectangular(u):s.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,p){return p===Po?u.mapping=Hs:p===Lo&&(u.mapping=ci),u}function o(u){let p=0,v=6;for(let b=0;b<v;b++)u[b]!==void 0&&p++;return p===v}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:i,dispose:d}}function uv(n){let e={};function t(s){if(e[s]!==void 0)return e[s];let i=n.getExtension(s);return e[s]=i,i}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){let i=t(s);return i===null&&ai("WebGLRenderer: "+s+" extension not supported."),i}}}function hv(n,e,t,s){let i={},a=new WeakMap;function r(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",r),delete i[u.id];let p=a.get(u);p&&(e.remove(p),a.delete(u)),s.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function o(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,v=d.attributes.position,b=0;if(v===void 0)return;if(p!==null){let A=p.array;b=p.version;for(let C=0,y=A.length;C<y;C+=3){let x=A[C+0],M=A[C+1],S=A[C+2];u.push(x,M,M,S,S,x)}}else{let A=v.array;b=v.version;for(let C=0,y=A.length/3-1;C<y;C+=3){let x=C+0,M=C+1,S=C+2;u.push(x,M,M,S,S,x)}}let m=new(v.count>=65535?La:Pa)(u,1);m.version=b;let f=a.get(d);f&&e.remove(f),a.set(d,m)}function h(d){let u=a.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:l,update:o,getWireframeAttribute:h}}function dv(n,e,t){let s;function i(d){s=d}let a,r;function l(d){a=d.type,r=d.bytesPerElement}function o(d,u){n.drawElements(s,u,a,d*r),t.update(u,s,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(s,u,a,d*r,p),t.update(u,s,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,u,0,a,d,0,p);let b=0;for(let m=0;m<p;m++)b+=u[m];t.update(b,s,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function pv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,r,l){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=l*(a/3);break;case n.LINES:t.lines+=l*(a/2);break;case n.LINE_STRIP:t.lines+=l*(a-1);break;case n.LINE_LOOP:t.lines+=l*a;break;case n.POINTS:t.points+=l*a;break;default:$e("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:s}}function fv(n,e,t){let s=new WeakMap,i=new Mt;function a(r,l,o){let c=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=s.get(l);if(u===void 0||u.count!==d){let w=function(){S.dispose(),s.delete(l),l.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],C=0;p===!0&&(C=1),v===!0&&(C=2),b===!0&&(C=3);let y=l.attributes.position.count*C,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*x*4*d),S=new Ra(M,y,x,d);S.type=Gn,S.needsUpdate=!0;let g=C*4;for(let R=0;R<d;R++){let I=m[R],P=f[R],O=A[R],L=y*x*4*R;for(let B=0;B<I.count;B++){let j=B*g;p===!0&&(i.fromBufferAttribute(I,B),M[L+j+0]=i.x,M[L+j+1]=i.y,M[L+j+2]=i.z,M[L+j+3]=0),v===!0&&(i.fromBufferAttribute(P,B),M[L+j+4]=i.x,M[L+j+5]=i.y,M[L+j+6]=i.z,M[L+j+7]=0),b===!0&&(i.fromBufferAttribute(O,B),M[L+j+8]=i.x,M[L+j+9]=i.y,M[L+j+10]=i.z,M[L+j+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:S,size:new Be(y,x)},s.set(l,u),l.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let v=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",v),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function mv(n,e,t,s,i){let a=new WeakMap;function r(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function l(){a=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),s.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:l}}var gv={[Ga]:"LINEAR_TONE_MAPPING",[Wa]:"REINHARD_TONE_MAPPING",[$a]:"CINEON_TONE_MAPPING",[li]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[Xa]:"NEUTRAL_TONE_MAPPING",[qa]:"CUSTOM_TONE_MAPPING"};function vv(n,e,t,s,i,a){let r=new Tt(e,t,{type:n,depthBuffer:i,stencilBuffer:a,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=new kt;c.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new $i({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(c,h),u=new ms(-1,1,1,-1,0,1),p=null,v=null,b=!1,m,f=null,A=[],C=!1;this.setSize=function(y,x){r.setSize(y,x),l!==null&&l.setSize(y,x),o!==null&&o.setSize(y,x);for(let M=0;M<A.length;M++){let S=A[M];S.setSize&&S.setSize(y,x)}},this.setEffects=function(y){A=y,C=A.length>0&&A[0].isRenderPass===!0;let x=r.width,M=r.height;A.length>0&&l===null&&(l=new Tt(x,M,{type:Ot,depthBuffer:!1,stencilBuffer:!1}),o=new Tt(x,M,{type:Ot,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<A.length;S++){let g=A[S];g.setSize&&g.setSize(x,M)}},this.begin=function(y,x){if(b||y.toneMapping===Vn&&A.length===0)return!1;if(f=x,x!==null){let M=x.width,S=x.height;(r.width!==M||r.height!==S)&&this.setSize(M,S)}return C===!1&&y.setRenderTarget(r),m=y.toneMapping,y.toneMapping=Vn,!0},this.hasRenderPass=function(){return C},this.end=function(y,x){y.toneMapping=m,b=!0;let M=r,S=l;for(let g=0;g<A.length;g++){let w=A[g];w.enabled!==!1&&(w.render(y,S,M,x),w.needsSwap!==!1&&(M=S,S=S===l?o:l))}if(p!==y.outputColorSpace||v!==y.toneMapping){p=y.outputColorSpace,v=y.toneMapping,h.defines={},Ke.getTransfer(p)===ot&&(h.defines.SRGB_TRANSFER="");let g=gv[v];g&&(h.defines[g]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(f),y.render(d,u),f=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c.dispose(),h.dispose()}}var kd=new hn,su=new ks(1,1),Od=new Ra,Bd=new ho,zd=new Ua,yd=[],_d=[],xd=new Float32Array(16),bd=new Float32Array(9),Sd=new Float32Array(4);function ea(n,e,t){let s=n[0];if(s<=0||s>0)return n;let i=e*t,a=yd[i];if(a===void 0&&(a=new Float32Array(i),yd[i]=a),e!==0){s.toArray(a,0);for(let r=1,l=0;r!==e;++r)l+=t,n[r].toArray(a,l)}return a}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,s=n.length;t<s;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,s=e.length;t<s;t++)n[t]=e[t]}function wl(n,e){let t=_d[e];t===void 0&&(t=new Int32Array(e),_d[e]=t);for(let s=0;s!==e;++s)t[s]=n.allocateTextureUnit();return t}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function Sv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,s))return;Sd.set(s),n.uniformMatrix2fv(this.addr,!1,Sd),zt(t,s)}}function Mv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,s))return;bd.set(s),n.uniformMatrix3fv(this.addr,!1,bd),zt(t,s)}}function wv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,s))return;xd.set(s),n.uniformMatrix4fv(this.addr,!1,xd),zt(t,s)}}function Tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function Nv(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i);let a;this.type===n.SAMPLER_2D_SHADOW?(su.compareFunction=t.isReversedDepthBuffer()?vl:gl,a=su):a=kd,t.setTexture2D(e||a,i)}function Dv(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture3D(e||Bd,i)}function Uv(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTextureCube(e||zd,i)}function Fv(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture2DArray(e||Od,i)}function kv(n){switch(n){case 5126:return yv;case 35664:return _v;case 35665:return xv;case 35666:return bv;case 35674:return Sv;case 35675:return Mv;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Ev;case 35669:case 35673:return Cv;case 5125:return Rv;case 36294:return Iv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Ov(n,e){n.uniform1fv(this.addr,e)}function Bv(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function zv(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function Vv(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function Hv(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gv(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wv(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $v(n,e){n.uniform1iv(this.addr,e)}function qv(n,e){n.uniform2iv(this.addr,e)}function Zv(n,e){n.uniform3iv(this.addr,e)}function Xv(n,e){n.uniform4iv(this.addr,e)}function Yv(n,e){n.uniform1uiv(this.addr,e)}function Jv(n,e){n.uniform2uiv(this.addr,e)}function Kv(n,e){n.uniform3uiv(this.addr,e)}function jv(n,e){n.uniform4uiv(this.addr,e)}function Qv(n,e,t){let s=this.cache,i=e.length,a=wl(t,i);Bt(s,a)||(n.uniform1iv(this.addr,a),zt(s,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=su:r=kd;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||r,a[l])}function ey(n,e,t){let s=this.cache,i=e.length,a=wl(t,i);Bt(s,a)||(n.uniform1iv(this.addr,a),zt(s,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Bd,a[r])}function ty(n,e,t){let s=this.cache,i=e.length,a=wl(t,i);Bt(s,a)||(n.uniform1iv(this.addr,a),zt(s,a));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||zd,a[r])}function ny(n,e,t){let s=this.cache,i=e.length,a=wl(t,i);Bt(s,a)||(n.uniform1iv(this.addr,a),zt(s,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Od,a[r])}function sy(n){switch(n){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return Vv;case 35674:return Hv;case 35675:return Gv;case 35676:return Wv;case 5124:case 35670:return $v;case 35667:case 35671:return qv;case 35668:case 35672:return Zv;case 35669:case 35673:return Xv;case 5125:return Yv;case 36294:return Jv;case 36295:return Kv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}var iu=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},au=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sy(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){let i=this.seq;for(let a=0,r=i.length;a!==r;++a){let l=i[a];l.setValue(e,t[l.id],s)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Md(n,e){n.seq.push(e),n.map[e.id]=e}function iy(n,e,t){let s=n.name,i=s.length;for(tu.lastIndex=0;;){let a=tu.exec(s),r=tu.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===i){Md(t,c===void 0?new iu(l,n,e):new au(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new ru(l),Md(t,d)),t=d}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let l=e.getActiveUniform(t,r),o=e.getUniformLocation(t,l.name);iy(l,o,this)}let i=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,s,i){let a=this.map[t];a!==void 0&&a.setValue(e,s,i)}setOptional(e,t,s){let i=t[s];i!==void 0&&this.setValue(e,s,i)}static upload(e,t,s,i){for(let a=0,r=t.length;a!==r;++a){let l=t[a],o=s[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,i)}}static seqWithValue(e,t){let s=[];for(let i=0,a=e.length;i!==a;++i){let r=e[i];r.id in t&&s.push(r)}return s}};function wd(n,e,t){let s=n.createShader(e);return n.shaderSource(s,t),n.compileShader(s),s}var ay=37297,ry=0;function oy(n,e){let t=n.split(`
`),s=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){let l=r+1;s.push(`${l===e?">":" "} ${l}: ${t[r]}`)}return s.join(`
`)}var Td=new Ze;function ly(n){Ke._getMatrix(Td,Ke.workingColorSpace,n);let e=`mat3( ${Td.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ad(n,e,t){let s=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(s&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let l=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+oy(n.getShaderSource(e),l)}else return a}function cy(n,e){let t=ly(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var uy={[Ga]:"Linear",[Wa]:"Reinhard",[$a]:"Cineon",[li]:"ACESFilmic",[Za]:"AgX",[Xa]:"Neutral",[qa]:"Custom"};function hy(n,e){let t=uy[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new z;function dy(){Ke.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function fy(n){let e=[];for(let t in n){let s=n[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function my(n,e){let t={},s=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<s;i++){let a=n.getActiveAttrib(e,i),r=a.name,l=1;a.type===n.FLOAT_MAT2&&(l=2),a.type===n.FLOAT_MAT3&&(l=3),a.type===n.FLOAT_MAT4&&(l=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:l}}return t}function ar(n){return n!==""}function Ed(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(n){return n.replace(gy,yy)}var vy=new Map;function yy(n,e){let t=Je[e];if(t===void 0){let s=vy.get(e);if(s!==void 0)t=Je[s],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ou(t)}var _y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(n){return n.replace(_y,xy)}function xy(n,e,t,s){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Id(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var by={[Ha]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function Sy(n){return by[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var My={[Hs]:"ENVMAP_TYPE_CUBE",[ci]:"ENVMAP_TYPE_CUBE",[Ya]:"ENVMAP_TYPE_CUBE_UV"};function wy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":My[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ty={[ci]:"ENVMAP_MODE_REFRACTION"};function Ay(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ty[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ey={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Xh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function Cy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ey[n.combine]||"ENVMAP_BLENDING_NONE"}function Ry(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function Iy(n,e,t,s){let i=n.getContext(),a=t.defines,r=t.vertexShader,l=t.fragmentShader,o=Sy(t),c=wy(t),h=Ay(t),d=Cy(t),u=Ry(t),p=py(t),v=fy(a),b=i.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ar).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ar).join(`
`),f.length>0&&(f+=`
`)):(m=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),f=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Vn?hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,cy("linearToOutputTexel",t.outputColorSpace),dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),r=ou(r),r=Ed(r,t),r=Cd(r,t),l=ou(l),l=Ed(l,t),l=Cd(l,t),r=Rd(r),l=Rd(l),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let C=A+m+r,y=A+f+l,x=wd(i,i.VERTEX_SHADER,C),M=wd(i,i.FRAGMENT_SHADER,y);i.attachShader(b,x),i.attachShader(b,M),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function S(I){if(n.debug.checkShaderErrors){let P=i.getProgramInfoLog(b)||"",O=i.getShaderInfoLog(x)||"",L=i.getShaderInfoLog(M)||"",B=P.trim(),j=O.trim(),K=L.trim(),N=!0,F=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,b,x,M);else{let $=Ad(i,x,"vertex"),H=Ad(i,M,"fragment");$e("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+$+`
`+H)}else B!==""?He("WebGLProgram: Program Info Log:",B):(j===""||K==="")&&(F=!1);F&&(I.diagnostics={runnable:N,programLog:B,vertexShader:{log:j,prefix:m},fragmentShader:{log:K,prefix:f}})}i.deleteShader(x),i.deleteShader(M),g=new Qi(i,b),w=my(i,b)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(b,ay)),R},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ry++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=M,this}var Py=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(s)===!1&&(i.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){let t=this.shaderCache,s=t.get(e);return s===void 0&&(s=new cu(e),t.set(e,s)),s}},cu=class{constructor(e){this.id=Py++,this.code=e,this.usedTimes=0}};function Ly(n){return n===$s||n===tr||n===nr}function Ny(n,e,t,s,i,a){let r=new Ia,l=new lu,o=new Set,c=[],h=new Map,d=s.logarithmicDepthBuffer,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(g){return o.add(g),g===0?"uv":`uv${g}`}function b(g,w,R,I,P,O){let L=I.fog,B=P.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||j,K),F=N&&N.mapping===Ya?N.image.height:null,$=p[g.type];g.precision!==null&&(u=s.getMaxPrecision(g.precision),u!==g.precision&&He("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let H=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,se=H!==void 0?H.length:0,le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let Ee,Ae,We,G;if($){let nt=ns[$];Ee=nt.vertexShader,Ae=nt.fragmentShader}else{Ee=g.vertexShader,Ae=g.fragmentShader;let nt=l.getVertexShaderStage(g),st=l.getFragmentShaderStage(g);l.update(g,nt,st),We=nt.id,G=st.id}let te=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,Me=P.isBatchedMesh===!0,Xe=!!g.map,Et=!!g.matcap,ze=!!N,Qe=!!g.aoMap,rt=!!g.lightMap,qe=!!g.bumpMap&&g.wireframe===!1,ft=!!g.normalMap,Ct=!!g.displacementMap,Ie=!!g.emissiveMap,tt=!!g.metalnessMap,St=!!g.roughnessMap,k=g.anisotropy>0,Nt=g.clearcoat>0,lt=g.dispersion>0,E=g.retroreflectivity>0,_=g.iridescence>0,V=g.sheen>0,J=g.transmission>0,ee=k&&!!g.anisotropyMap,he=Nt&&!!g.clearcoatMap,ge=Nt&&!!g.clearcoatNormalMap,q=Nt&&!!g.clearcoatRoughnessMap,Y=_&&!!g.iridescenceMap,ae=_&&!!g.iridescenceThicknessMap,xe=V&&!!g.sheenColorMap,ue=V&&!!g.sheenRoughnessMap,re=!!g.specularMap,Te=!!g.specularColorMap,Pe=!!g.specularIntensityMap,Oe=J&&!!g.transmissionMap,D=J&&!!g.thicknessMap,de=!!g.gradientMap,ne=!!g.alphaMap,pe=g.alphaTest>0,ve=!!g.alphaHash,ie=!!g.extensions,ce=Vn;g.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ce=n.toneMapping);let ye={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:Ee,fragmentShader:Ae,defines:g.defines,customVertexShaderID:We,customFragmentShaderID:G,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:Me,batchingColor:Me&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Xe,matcap:Et,envMap:ze,envMapMode:ze&&N.mapping,envMapCubeUVHeight:F,aoMap:Qe,lightMap:rt,bumpMap:qe,normalMap:ft,displacementMap:Ct,emissiveMap:Ie,normalMapObjectSpace:ft&&g.normalMapType===jh,normalMapTangentSpace:ft&&g.normalMapType===Oc,packedNormalMap:ft&&g.normalMapType===Oc&&Ly(g.normalMap.format),metalnessMap:tt,roughnessMap:St,anisotropy:k,anisotropyMap:ee,clearcoat:Nt,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:q,dispersion:lt,retroreflection:E,iridescence:_,iridescenceMap:Y,iridescenceThicknessMap:ae,sheen:V,sheenColorMap:xe,sheenRoughnessMap:ue,specularMap:re,specularColorMap:Te,specularIntensityMap:Pe,transmission:J,transmissionMap:Oe,thicknessMap:D,gradientMap:de,opaque:g.transparent===!1&&g.blending===Zi&&g.alphaToCoverage===!1,alphaMap:ne,alphaTest:pe,alphaHash:ve,combine:g.combine,mapUv:Xe&&v(g.map.channel),aoMapUv:Qe&&v(g.aoMap.channel),lightMapUv:rt&&v(g.lightMap.channel),bumpMapUv:qe&&v(g.bumpMap.channel),normalMapUv:ft&&v(g.normalMap.channel),displacementMapUv:Ct&&v(g.displacementMap.channel),emissiveMapUv:Ie&&v(g.emissiveMap.channel),metalnessMapUv:tt&&v(g.metalnessMap.channel),roughnessMapUv:St&&v(g.roughnessMap.channel),anisotropyMapUv:ee&&v(g.anisotropyMap.channel),clearcoatMapUv:he&&v(g.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&v(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&v(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(g.sheenColorMap.channel),sheenRoughnessMapUv:ue&&v(g.sheenRoughnessMap.channel),specularMapUv:re&&v(g.specularMap.channel),specularColorMapUv:Te&&v(g.specularColorMap.channel),specularIntensityMapUv:Pe&&v(g.specularIntensityMap.channel),transmissionMapUv:Oe&&v(g.transmissionMap.channel),thicknessMapUv:D&&v(g.thicknessMap.channel),alphaMapUv:ne&&v(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ft||k),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(Xe||ne),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&g.map.isVideoTexture===!0&&Ke.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:Ie&&g.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===yn,flipSided:g.side===Zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ie&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&g.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ye.vertexUv1s=o.has(1),ye.vertexUv2s=o.has(2),ye.vertexUv3s=o.has(3),o.clear(),ye}function m(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)w.push(R),w.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(f(w,g),A(w,g),w.push(n.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function f(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapCubeUVHeight),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.morphAttributeCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function A(g,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function C(g){let w=p[g.type],R;if(w){let I=ns[w];R=vs.clone(I.uniforms)}else R=g.uniforms;return R}function y(g,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Iy(n,w,g,i),c.push(R),h.set(w,R)),R}function x(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){l.remove(g)}function S(){l.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:C,acquireProgram:y,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:S}}function Dy(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let l=n.get(r);return l===void 0&&(l={},n.set(r,l)),l}function s(r){n.delete(r)}function i(r,l,o){n.get(r)[l]=o}function a(){n=new WeakMap}return{has:e,get:t,remove:s,update:i,dispose:a}}function Uy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Pd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ld(){let n=[],e=0,t=[],s=[],i=[];function a(){e=0,t.length=0,s.length=0,i.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,v,b,m,f){let A=n[e];return A===void 0?(A={id:u.id,object:u,geometry:p,material:v,materialVariant:r(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:f},n[e]=A):(A.id=u.id,A.object=u,A.geometry=p,A.material=v,A.materialVariant=r(u),A.groupOrder=b,A.renderOrder=u.renderOrder,A.z=m,A.group=f),e++,A}function o(u,p,v,b,m,f,A){A.reversedDepth===!0&&(m=-m);let C=l(u,p,v,b,m,f);v.transmission>0?s.push(C):v.transparent===!0?i.push(C):t.push(C)}function c(u,p,v,b,m,f){let A=l(u,p,v,b,m,f);v.transmission>0?s.unshift(A):v.transparent===!0?i.unshift(A):t.unshift(A)}function h(u,p){t.length>1&&t.sort(u||Uy),s.length>1&&s.sort(p||Pd),i.length>1&&i.sort(p||Pd)}function d(){for(let u=e,p=n.length;u<p;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:s,transparent:i,init:a,push:o,unshift:c,finish:d,sort:h}}function Fy(){let n=new WeakMap;function e(s,i){let a=n.get(s),r;return a===void 0?(r=new Ld,n.set(s,[r])):i>=a.length?(r=new Ld,a.push(r)):r=a[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function ky(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Oy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var By=0;function zy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vy(n){let e=new ky,t=Oy(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new z);let i=new z,a=new wt,r=new wt;function l(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let p=0,v=0,b=0,m=0,f=0,A=0,C=0,y=0,x=0,M=0,S=0,g=0,w=0,R=0;c.sort(zy);for(let P=0,O=c.length;P<O;P++){let L=c[P],B=L.color,j=L.intensity,K=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$s?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*j,d+=B.g*j,u+=B.b*j;else if(L.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(L.sh.coefficients[F],j);R++}else if(L.isSunLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,H=t.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),s.sunShadow[v]=H,s.sunShadowMap[v]=N;let se=$.getViewportCount();for(let le=0;le<se;le++)s.sunShadowMatrix[b+le]=$.getMatrix(le),s.sunShadowCascade[b+le]=$._cascadeData[le];b+=se,v++}s.sun[p]=F,p++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,H=t.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,s.directionalShadow[m]=H,s.directionalShadowMap[m]=N,s.directionalShadowMatrix[m]=L.shadow.matrix,x++}s.directional[m]=F,m++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(B).multiplyScalar(j),F.distance=K,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,s.spot[A]=F;let $=L.shadow;if(L.map&&(s.spotLightMap[g]=L.map,g++,$.updateMatrices(L),L.castShadow&&w++),s.spotLightMatrix[A]=$.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,s.spotShadow[A]=H,s.spotShadowMap[A]=N,S++}A++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(B).multiplyScalar(j),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),s.rectArea[C]=F,C++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let $=L.shadow,H=t.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,s.pointShadow[f]=H,s.pointShadowMap[f]=N,s.pointShadowMatrix[f]=L.shadow.matrix,M++}s.point[f]=F,f++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(j),F.groundColor.copy(L.groundColor).multiplyScalar(j),s.hemi[y]=F,y++}}C>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_e.LTC_FLOAT_1,s.rectAreaLTC2=_e.LTC_FLOAT_2):(s.rectAreaLTC1=_e.LTC_HALF_1,s.rectAreaLTC2=_e.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=d,s.ambient[2]=u;let I=s.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==f||I.spotLength!==A||I.rectAreaLength!==C||I.hemiLength!==y||I.numSunShadows!==v||I.numDirectionalShadows!==x||I.numPointShadows!==M||I.numSpotShadows!==S||I.numSpotMaps!==g||I.numLightProbes!==R)&&(s.sun.length=p,s.directional.length=m,s.spot.length=A,s.rectArea.length=C,s.point.length=f,s.hemi.length=y,s.sunShadow.length=v,s.sunShadowMap.length=v,s.sunShadowMatrix.length=b,s.sunShadowCascade.length=b,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.directionalShadowMatrix.length=x,s.pointShadow.length=M,s.pointShadowMap.length=M,s.pointShadowMatrix.length=M,s.spotShadow.length=S,s.spotShadowMap.length=S,s.spotLightMatrix.length=S+g-w,s.spotLightMap.length=g,s.numSpotLightShadowsWithMaps=w,s.numLightProbes=R,I.sunLength=p,I.directionalLength=m,I.pointLength=f,I.spotLength=A,I.rectAreaLength=C,I.hemiLength=y,I.numSunShadows=v,I.numDirectionalShadows=x,I.numPointShadows=M,I.numSpotShadows=S,I.numSpotMaps=g,I.numLightProbes=R,s.version=By++)}function o(c,h){let d=0,u=0,p=0,v=0,b=0,m=0,f=h.matrixWorldInverse;for(let A=0,C=c.length;A<C;A++){let y=c[A];if(y.isSunLight){let x=s.sun[d];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let x=s.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),u++}else if(y.isSpotLight){let x=s.spot[v];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),v++}else if(y.isRectAreaLight){let x=s.rectArea[b];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),r.identity(),a.copy(y.matrixWorld),a.premultiply(f),r.extractRotation(a),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),b++}else if(y.isPointLight){let x=s.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let x=s.hemi[m];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(f),m++}}}return{setup:l,setupView:o,state:s}}function Nd(n){let e=new Vy(n),t=[],s=[],i=[];function a(u){d.camera=u,t.length=0,s.length=0,i.length=0}function r(u){t.push(u)}function l(u){s.push(u)}function o(u){i.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:s,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:l,pushLightProbeGrid:o}}function Hy(n){let e=new WeakMap;function t(i,a=0){let r=e.get(i),l;return r===void 0?(l=new Nd(n),e.set(i,[l])):a>=r.length?(l=new Nd(n),r.push(l)):l=r[a],l}function s(){e=new WeakMap}return{get:t,dispose:s}}var Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`,$y=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],qy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Dd=new wt,ir=new z,nu=new z;function Zy(n,e,t){let s=new Da,i=new Be,a=new Be,r=new Mt,l=new go,o=new vo,c={},h=t.maxTextureSize,d={[Vs]:Zt,[Zt]:Vs,[yn]:yn},u=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Gy,fragmentShader:Wy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new kt;v.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ht(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let f=this.type;this.render=function(M,S,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Rh&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let w=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(An),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=f!==this.type;O&&S.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=M.length;L<B;L++){let j=M[L],K=j.shadow;if(K===void 0){He("WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let N=K.getFrameExtents();i.multiply(N),a.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/N.x),i.x=a.x*N.x,K.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/N.y),i.y=a.y*N.y,K.mapSize.y=a.y));let F=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=F,K.map===null||O===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===qi){if(j.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Tt(i.x,i.y,{format:$s,type:Ot,minFilter:qt,magFilter:qt,generateMipmaps:!1}),K.map.texture.name=j.name+".shadowMap",K.map.depthTexture=new ks(i.x,i.y,Gn),K.map.depthTexture.name=j.name+".shadowMapDepth",K.map.depthTexture.format=jn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Wt,K.map.depthTexture.magFilter=Wt}else j.isPointLight?(K.map=new bl(i.x),K.map.depthTexture=new mo(i.x,Hn)):(K.map=new Tt(i.x,i.y),K.map.depthTexture=new ks(i.x,i.y,Hn)),K.map.depthTexture.name=j.name+".shadowMap",K.map.depthTexture.format=jn,this.type===Ha?(K.map.depthTexture.compareFunction=F?vl:gl,K.map.depthTexture.minFilter=qt,K.map.depthTexture.magFilter=qt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Wt,K.map.depthTexture.magFilter=Wt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==i.x||K.map.height!==i.y)&&K.map.setSize(i.x,i.y);let $=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();j.isPointLight!==!0&&K.updateMatrices(j,g);for(let H=0;H<$;H++){let se=K.getCamera(H);if(j.isPointLight){let le=K.camera,Ee=K.matrix,Ae=j.distance||le.far;Ae!==le.far&&(le.far=Ae,le.updateProjectionMatrix()),ir.setFromMatrixPosition(j.matrixWorld),le.position.copy(ir),nu.copy(le.position),nu.add($y[H]),le.up.copy(qy[H]),le.lookAt(nu),le.updateMatrixWorld(),Ee.makeTranslation(-ir.x,-ir.y,-ir.z),Dd.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Dd,le.coordinateSystem,le.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,H),n.clear();else{H===0&&(n.setRenderTarget(K.map),n.clear());let le=K.getViewport(H);r.set(a.x*le.x,a.y*le.y,a.x*le.z,a.y*le.w),P.viewport(r)}s=K.getFrustum(H),y(S,g,se,j,this.type)}K.isPointLightShadow!==!0&&this.type===qi&&A(K,g),K.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(w,R,I)};function A(M,S){let g=e.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Tt(i.x,i.y,{format:$s,type:Ot}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,g,u,b,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,g,p,b,null)}function C(M,S,g,w){let R=null,I=g.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=g.isPointLight===!0?o:l,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=R.uuid,O=S.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let B=L[O];B===void 0&&(B=R.clone(),L[O]=B,S.addEventListener("dispose",x)),R=B}if(R.visible=S.visible,R.wireframe=S.wireframe,w===qi?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:d[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,g.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=n.properties.get(R);P.light=g}return R}function y(M,S,g,w,R){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===qi)&&(!M.frustumCulled||M.intersectsFrustum(s))){M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld);let O=e.update(M),L=M.material;if(Array.isArray(L)){let B=O.groups;for(let j=0,K=B.length;j<K;j++){let N=B[j],F=L[N.materialIndex];if(F&&F.visible){let $=C(M,F,w,R);M.onBeforeShadow(n,M,S,g,O,$,N),n.renderBufferDirect(g,null,O,$,M,N),M.onAfterShadow(n,M,S,g,O,$,N)}}}else if(L.visible){let B=C(M,L,w,R);M.onBeforeShadow(n,M,S,g,O,B,null),n.renderBufferDirect(g,null,O,B,M,null),M.onAfterShadow(n,M,S,g,O,B,null)}}let P=M.children;for(let O=0,L=P.length;O<L;O++)y(P[O],S,g,w,R)}function x(M){M.target.removeEventListener("dispose",x);for(let g in c){let w=c[g],R=M.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function Xy(n,e){function t(){let D=!1,de=new Mt,ne=null,pe=new Mt(0,0,0,0);return{setMask:function(ve){ne!==ve&&!D&&(n.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){D=ve},setClear:function(ve,ie,ce,ye,nt){nt===!0&&(ve*=ye,ie*=ye,ce*=ye),de.set(ve,ie,ce,ye),pe.equals(de)===!1&&(n.clearColor(ve,ie,ce,ye),pe.copy(de))},reset:function(){D=!1,ne=null,pe.set(-1,0,0,0)}}}function s(){let D=!1,de=!1,ne=null,pe=null,ve=null;return{setReversed:function(ie){if(de!==ie){let ce=e.get("EXT_clip_control");ie?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),de=ie;let ye=ve;ve=null,this.setClear(ye)}},getReversed:function(){return de},setTest:function(ie){ie?te(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(ie){ne!==ie&&!D&&(n.depthMask(ie),ne=ie)},setFunc:function(ie){if(de&&(ie=ud[ie]),pe!==ie){switch(ie){case Qr:n.depthFunc(n.NEVER);break;case eo:n.depthFunc(n.ALWAYS);break;case to:n.depthFunc(n.LESS);break;case ki:n.depthFunc(n.LEQUAL);break;case no:n.depthFunc(n.EQUAL);break;case so:n.depthFunc(n.GEQUAL);break;case io:n.depthFunc(n.GREATER);break;case ao:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=ie}},setLocked:function(ie){D=ie},setClear:function(ie){ve!==ie&&(ve=ie,de&&(ie=1-ie),n.clearDepth(ie))},reset:function(){D=!1,ne=null,pe=null,ve=null,de=!1}}}function i(){let D=!1,de=null,ne=null,pe=null,ve=null,ie=null,ce=null,ye=null,nt=null;return{setTest:function(st){D||(st?te(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(st){de!==st&&!D&&(n.stencilMask(st),de=st)},setFunc:function(st,Nn,Zn){(ne!==st||pe!==Nn||ve!==Zn)&&(n.stencilFunc(st,Nn,Zn),ne=st,pe=Nn,ve=Zn)},setOp:function(st,Nn,Zn){(ie!==st||ce!==Nn||ye!==Zn)&&(n.stencilOp(st,Nn,Zn),ie=st,ce=Nn,ye=Zn)},setLocked:function(st){D=st},setClear:function(st){nt!==st&&(n.clearStencil(st),nt=st)},reset:function(){D=!1,de=null,ne=null,pe=null,ve=null,ie=null,ce=null,ye=null,nt=null}}}let a=new t,r=new s,l=new i,o=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,v=[],b=null,m=!1,f=null,A=null,C=null,y=null,x=null,M=null,S=null,g=new Fe(0,0,0),w=0,R=!1,I=null,P=null,O=null,L=null,B=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,N=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),K=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),K=N>=2);let $=null,H={},se=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),Ee=new Mt().fromArray(se),Ae=new Mt().fromArray(le);function We(D,de,ne,pe){let ve=new Uint8Array(4),ie=n.createTexture();n.bindTexture(D,ie),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<ne;ce++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(de+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ie}let G={};G[n.TEXTURE_2D]=We(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=We(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=We(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=We(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),te(n.DEPTH_TEST),r.setFunc(ki),qe(!1),ft(wc),te(n.CULL_FACE),Qe(An);function te(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function me(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function ke(D,de){return u[D]!==de?(n.bindFramebuffer(D,de),u[D]=de,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=de),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Me(D,de){let ne=v,pe=!1;if(D){ne=p.get(de),ne===void 0&&(ne=[],p.set(de,ne));let ve=D.textures;if(ne.length!==ve.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,ce=ve.length;ie<ce;ie++)ne[ie]=n.COLOR_ATTACHMENT0+ie;ne.length=ve.length,pe=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ne)}function Xe(D){return b!==D?(n.useProgram(D),b=D,!0):!1}let Et={[oi]:n.FUNC_ADD,[Ph]:n.FUNC_SUBTRACT,[Lh]:n.FUNC_REVERSE_SUBTRACT};Et[Nh]=n.MIN,Et[Dh]=n.MAX;let ze={[Uh]:n.ZERO,[Fh]:n.ONE,[kh]:n.SRC_COLOR,[Ec]:n.SRC_ALPHA,[Gh]:n.SRC_ALPHA_SATURATE,[Vh]:n.DST_COLOR,[Bh]:n.DST_ALPHA,[Oh]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[Hh]:n.ONE_MINUS_DST_COLOR,[zh]:n.ONE_MINUS_DST_ALPHA,[Wh]:n.CONSTANT_COLOR,[$h]:n.ONE_MINUS_CONSTANT_COLOR,[qh]:n.CONSTANT_ALPHA,[Zh]:n.ONE_MINUS_CONSTANT_ALPHA};function Qe(D,de,ne,pe,ve,ie,ce,ye,nt,st){if(D===An){m===!0&&(me(n.BLEND),m=!1);return}if(m===!1&&(te(n.BLEND),m=!0),D!==Ih){if(D!==f||st!==R){if((A!==oi||x!==oi)&&(n.blendEquation(n.FUNC_ADD),A=oi,x=oi),st)switch(D){case Zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zn:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",D);break}else switch(D){case Zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",D);break}C=null,y=null,M=null,S=null,g.set(0,0,0),w=0,f=D,R=st}return}ve=ve||de,ie=ie||ne,ce=ce||pe,(de!==A||ve!==x)&&(n.blendEquationSeparate(Et[de],Et[ve]),A=de,x=ve),(ne!==C||pe!==y||ie!==M||ce!==S)&&(n.blendFuncSeparate(ze[ne],ze[pe],ze[ie],ze[ce]),C=ne,y=pe,M=ie,S=ce),(ye.equals(g)===!1||nt!==w)&&(n.blendColor(ye.r,ye.g,ye.b,nt),g.copy(ye),w=nt),f=D,R=!1}function rt(D,de){D.side===yn?me(n.CULL_FACE):te(n.CULL_FACE);let ne=D.side===Zt;de&&(ne=!ne),qe(ne),D.blending===Zi&&D.transparent===!1?Qe(An):Qe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let pe=D.stencilWrite;l.setTest(pe),pe&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function ft(D){D!==Eh?(te(n.CULL_FACE),D!==P&&(D===wc?n.cullFace(n.BACK):D===Ch?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),P=D}function Ct(D){D!==O&&(K&&n.lineWidth(D),O=D)}function Ie(D,de,ne){D?(te(n.POLYGON_OFFSET_FILL),(L!==de||B!==ne)&&(L=de,B=ne,r.getReversed()&&(de=-de),n.polygonOffset(de,ne))):me(n.POLYGON_OFFSET_FILL)}function tt(D){D?te(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function St(D){D===void 0&&(D=n.TEXTURE0+j-1),$!==D&&(n.activeTexture(D),$=D)}function k(D,de,ne){ne===void 0&&($===null?ne=n.TEXTURE0+j-1:ne=$);let pe=H[ne];pe===void 0&&(pe={type:void 0,texture:void 0},H[ne]=pe),(pe.type!==D||pe.texture!==de)&&($!==ne&&(n.activeTexture(ne),$=ne),n.bindTexture(D,de||G[D]),pe.type=D,pe.texture=de)}function Nt(){let D=H[$];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function E(){try{n.compressedTexImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function _(){try{n.texSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function V(){try{n.texSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function he(){try{n.texStorage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function ge(){try{n.texStorage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function q(){try{n.texImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function Y(){try{n.texImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function ae(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function xe(D,de){d[D]!==de&&(n.pixelStorei(D,de),d[D]=de)}function ue(D){Ee.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ee.copy(D))}function re(D){Ae.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ae.copy(D))}function Te(D,de){let ne=c.get(de);ne===void 0&&(ne=new WeakMap,c.set(de,ne));let pe=ne.get(D);pe===void 0&&(pe=n.getUniformBlockIndex(de,D.name),ne.set(D,pe))}function Pe(D,de){let pe=c.get(de).get(D);o.get(de)!==pe&&(n.uniformBlockBinding(de,pe,D.__bindingPointIndex),o.set(de,pe))}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,H={},u={},p=new WeakMap,v=[],b=null,m=!1,f=null,A=null,C=null,y=null,x=null,M=null,S=null,g=new Fe(0,0,0),w=0,R=!1,I=null,P=null,O=null,L=null,B=null,Ee.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:te,disable:me,bindFramebuffer:ke,drawBuffers:Me,useProgram:Xe,setBlending:Qe,setMaterial:rt,setFlipSided:qe,setCullFace:ft,setLineWidth:Ct,setPolygonOffset:Ie,setScissorTest:tt,activeTexture:St,bindTexture:k,unbindTexture:Nt,compressedTexImage2D:lt,compressedTexImage3D:E,texImage2D:q,texImage3D:Y,pixelStorei:xe,getParameter:ae,updateUBOMapping:Te,uniformBlockBinding:Pe,texStorage2D:he,texStorage3D:ge,texSubImage2D:_,texSubImage3D:V,compressedTexSubImage2D:J,compressedTexSubImage3D:ee,scissor:ue,viewport:re,reset:Oe}}function Yy(n,e,t,s,i,a,r){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,d=new Set,u,p=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(E,_){return v?new OffscreenCanvas(E,_):Ca("canvas")}function m(E,_,V){let J=1,ee=lt(E);if((ee.width>V||ee.height>V)&&(J=V/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let he=Math.floor(J*ee.width),ge=Math.floor(J*ee.height);u===void 0&&(u=b(he,ge));let q=_?b(he,ge):u;return q.width=he,q.height=ge,q.getContext("2d").drawImage(E,0,0,he,ge),He("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+ge+")."),q}else return"data"in E&&He("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function f(E){return E.generateMipmaps}function A(E){n.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,_,V,J,ee,he=!1){if(E!==null){if(n[E]!==void 0)return n[E];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ge;J&&(ge=e.get("EXT_texture_norm16"),ge||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=_;if(_===n.RED&&(V===n.FLOAT&&(q=n.R32F),V===n.HALF_FLOAT&&(q=n.R16F),V===n.UNSIGNED_BYTE&&(q=n.R8),V===n.UNSIGNED_SHORT&&ge&&(q=ge.R16_EXT),V===n.SHORT&&ge&&(q=ge.R16_SNORM_EXT)),_===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.R8UI),V===n.UNSIGNED_SHORT&&(q=n.R16UI),V===n.UNSIGNED_INT&&(q=n.R32UI),V===n.BYTE&&(q=n.R8I),V===n.SHORT&&(q=n.R16I),V===n.INT&&(q=n.R32I)),_===n.RG&&(V===n.FLOAT&&(q=n.RG32F),V===n.HALF_FLOAT&&(q=n.RG16F),V===n.UNSIGNED_BYTE&&(q=n.RG8),V===n.UNSIGNED_SHORT&&ge&&(q=ge.RG16_EXT),V===n.SHORT&&ge&&(q=ge.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RG8UI),V===n.UNSIGNED_SHORT&&(q=n.RG16UI),V===n.UNSIGNED_INT&&(q=n.RG32UI),V===n.BYTE&&(q=n.RG8I),V===n.SHORT&&(q=n.RG16I),V===n.INT&&(q=n.RG32I)),_===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(q=n.RGB16UI),V===n.UNSIGNED_INT&&(q=n.RGB32UI),V===n.BYTE&&(q=n.RGB8I),V===n.SHORT&&(q=n.RGB16I),V===n.INT&&(q=n.RGB32I)),_===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),V===n.UNSIGNED_INT&&(q=n.RGBA32UI),V===n.BYTE&&(q=n.RGBA8I),V===n.SHORT&&(q=n.RGBA16I),V===n.INT&&(q=n.RGBA32I)),_===n.RGB&&(V===n.UNSIGNED_SHORT&&ge&&(q=ge.RGB16_EXT),V===n.SHORT&&ge&&(q=ge.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),_===n.RGBA){let Y=he?Aa:Ke.getTransfer(ee);V===n.FLOAT&&(q=n.RGBA32F),V===n.HALF_FLOAT&&(q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(q=Y===ot?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ge&&(q=ge.RGBA16_EXT),V===n.SHORT&&ge&&(q=ge.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(E,_){let V;return E?_===null||_===Hn||_===Yi?V=n.DEPTH24_STENCIL8:_===Gn?V=n.DEPTH32F_STENCIL8:_===Xi&&(V=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hn||_===Yi?V=n.DEPTH_COMPONENT24:_===Gn?V=n.DEPTH_COMPONENT32F:_===Xi&&(V=n.DEPTH_COMPONENT16),V}function M(E,_){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==Wt&&E.minFilter!==qt?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function S(E){let _=E.target;_.removeEventListener("dispose",S),w(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&d.delete(_)}function g(E){let _=E.target;_.removeEventListener("dispose",g),I(_)}function w(E){let _=s.get(E);if(_.__webglInit===void 0)return;let V=E.source,J=p.get(V);if(J){let ee=J[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(E),Object.keys(J).length===0&&p.delete(V)}s.remove(E)}function R(E){let _=s.get(E);n.deleteTexture(_.__webglTexture);let V=E.source,J=p.get(V);delete J[_.__cacheKey],r.memory.textures--}function I(E){let _=s.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),s.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ee=0;ee<_.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(_.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)n.deleteFramebuffer(_.__webglFramebuffer[J]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=E.textures;for(let J=0,ee=V.length;J<ee;J++){let he=s.get(V[J]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),r.memory.textures--),s.remove(V[J])}s.remove(E)}let P=0;function O(){P=0}function L(){return P}function B(E){P=E}function j(){let E=P;return E>=i.maxTextures&&He("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),P+=1,E}function K(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function N(E,_){let V=s.get(E);if(E.isVideoTexture&&k(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let J=E.image;if(J===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{me(V,E,_);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+_)}function F(E,_){let V=s.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){me(V,E,_);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+_)}function $(E,_){let V=s.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){me(V,E,_);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+_)}function H(E,_){let V=s.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&V.__version!==E.version){ke(V,E,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+_)}let se={[ro]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[oo]:n.MIRRORED_REPEAT},le={[Wt]:n.NEAREST,[Jh]:n.NEAREST_MIPMAP_NEAREST,[Ja]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[Gs]:n.LINEAR_MIPMAP_LINEAR},Ee={[ed]:n.NEVER,[ad]:n.ALWAYS,[td]:n.LESS,[gl]:n.LEQUAL,[nd]:n.EQUAL,[vl]:n.GEQUAL,[sd]:n.GREATER,[id]:n.NOTEQUAL};function Ae(E,_){if(_.type===Gn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===qt||_.magFilter===No||_.magFilter===Ja||_.magFilter===Gs||_.minFilter===qt||_.minFilter===No||_.minFilter===Ja||_.minFilter===Gs)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,se[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,se[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,se[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,le[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,le[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Wt||_.minFilter!==Ja&&_.minFilter!==Gs||_.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||s.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),s.get(_).__currentAnisotropy=_.anisotropy}}}function We(E,_){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",S));let J=_.source,ee=p.get(J);ee===void 0&&(ee={},p.set(J,ee));let he=K(_);if(he!==E.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,V=!0),ee[he].usedTimes++;let ge=ee[E.__cacheKey];ge!==void 0&&(ee[E.__cacheKey].usedTimes--,ge.usedTimes===0&&R(_)),E.__cacheKey=he,E.__webglTexture=ee[he].texture}return V}function G(E,_,V){return Math.floor(Math.floor(E/V)/_)}function te(E,_,V,J){let he=E.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,V,J,_.data);else{he.sort((xe,ue)=>xe.start-ue.start);let ge=0;for(let xe=1;xe<he.length;xe++){let ue=he[ge],re=he[xe],Te=ue.start+ue.count,Pe=G(re.start,_.width,4),Oe=G(ue.start,_.width,4);re.start<=Te+1&&Pe===Oe&&G(re.start+re.count-1,_.width,4)===Pe?ue.count=Math.max(ue.count,re.start+re.count-ue.start):(++ge,he[ge]=re)}he.length=ge+1;let q=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let xe=0,ue=he.length;xe<ue;xe++){let re=he[xe],Te=Math.floor(re.start/4),Pe=Math.ceil(re.count/4),Oe=Te%_.width,D=Math.floor(Te/_.width),de=Pe,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Oe,D,de,ne,V,J,_.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function me(E,_,V){let J=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=n.TEXTURE_3D);let ee=We(E,_),he=_.source;t.bindTexture(J,E.__webglTexture,n.TEXTURE0+V);let ge=s.get(he);if(he.version!==ge.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ne=Ke.getPrimaries(Ke.workingColorSpace),pe=_.colorSpace===gs?null:Ke.getPrimaries(_.colorSpace),ve=_.colorSpace===gs||ne===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=m(_.image,!1,i.maxTextureSize);Y=Nt(_,Y);let ae=a.convert(_.format,_.colorSpace),xe=a.convert(_.type),ue=y(_.internalFormat,ae,xe,_.normalized,_.colorSpace,_.isVideoTexture);Ae(J,_);let re,Te=_.mipmaps,Pe=_.isVideoTexture!==!0,Oe=ge.__version===void 0||ee===!0,D=he.dataReady,de=M(_,Y);if(_.isDepthTexture)ue=x(_.format===Ws,_.type),Oe&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,ue,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,ue,Y.width,Y.height,0,ae,xe,null));else if(_.isDataTexture)if(Te.length>0){Pe&&Oe&&t.texStorage2D(n.TEXTURE_2D,de,ue,Te[0].width,Te[0].height);for(let ne=0,pe=Te.length;ne<pe;ne++)re=Te[ne],Pe?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re.width,re.height,ae,xe,re.data):t.texImage2D(n.TEXTURE_2D,ne,ue,re.width,re.height,0,ae,xe,re.data);_.generateMipmaps=!1}else Pe?(Oe&&t.texStorage2D(n.TEXTURE_2D,de,ue,Y.width,Y.height),D&&te(_,Y,ae,xe)):t.texImage2D(n.TEXTURE_2D,0,ue,Y.width,Y.height,0,ae,xe,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Pe&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ue,Te[0].width,Te[0].height,Y.depth);for(let ne=0,pe=Te.length;ne<pe;ne++)if(re=Te[ne],_.format!==En)if(ae!==null)if(Pe){if(D)if(_.layerUpdates.size>0){let ve=$c(re.width,re.height,_.format,_.type);for(let ie of _.layerUpdates){let ce=re.data.subarray(ie*ve/re.data.BYTES_PER_ELEMENT,(ie+1)*ve/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ie,re.width,re.height,1,ae,ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,re.width,re.height,Y.depth,ae,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,ue,re.width,re.height,Y.depth,0,re.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,re.width,re.height,Y.depth,ae,xe,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,ue,re.width,re.height,Y.depth,0,ae,xe,re.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Pe&&Oe&&t.texStorage2D(n.TEXTURE_2D,de,ue,Te[0].width,Te[0].height);for(let ne=0,pe=Te.length;ne<pe;ne++)re=Te[ne],_.format!==En?ae!==null?Pe?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,re.width,re.height,ae,re.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,ue,re.width,re.height,0,re.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re.width,re.height,ae,xe,re.data):t.texImage2D(n.TEXTURE_2D,ne,ue,re.width,re.height,0,ae,xe,re.data)}else if(_.isDataArrayTexture)if(Pe){if(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ue,Y.width,Y.height,Y.depth),D)if(_.layerUpdates.size>0){let ne=$c(Y.width,Y.height,_.format,_.type);for(let pe of _.layerUpdates){let ve=Y.data.subarray(pe*ne/Y.data.BYTES_PER_ELEMENT,(pe+1)*ne/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,Y.width,Y.height,1,ae,xe,ve)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ae,xe,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,Y.width,Y.height,Y.depth,0,ae,xe,Y.data);else if(_.isData3DTexture)Pe?(Oe&&t.texStorage3D(n.TEXTURE_3D,de,ue,Y.width,Y.height,Y.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ae,xe,Y.data)):t.texImage3D(n.TEXTURE_3D,0,ue,Y.width,Y.height,Y.depth,0,ae,xe,Y.data);else if(_.isFramebufferTexture){if(Oe)if(Pe)t.texStorage2D(n.TEXTURE_2D,de,ue,Y.width,Y.height);else{let ne=Y.width,pe=Y.height;for(let ve=0;ve<de;ve++)t.texImage2D(n.TEXTURE_2D,ve,ue,ne,pe,0,ae,xe,null),ne>>=1,pe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let ne=n.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),Y.parentNode!==ne){ne.appendChild(Y),d.add(_),ne.onpaint=pe=>{let ve=pe.changedElements;for(let ie of d)ve.includes(ie.image)&&(ie.needsUpdate=!0)},ne.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{let ve=n.RGBA,ie=n.RGBA,ce=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ve,ie,ce,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Pe&&Oe){let ne=lt(Te[0]);t.texStorage2D(n.TEXTURE_2D,de,ue,ne.width,ne.height)}for(let ne=0,pe=Te.length;ne<pe;ne++)re=Te[ne],Pe?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ae,xe,re):t.texImage2D(n.TEXTURE_2D,ne,ue,ae,xe,re);_.generateMipmaps=!1}else if(Pe){if(Oe){let ne=lt(Y);t.texStorage2D(n.TEXTURE_2D,de,ue,ne.width,ne.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,xe,Y)}else t.texImage2D(n.TEXTURE_2D,0,ue,ae,xe,Y);f(_)&&A(J),ge.__version=he.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ke(E,_,V){if(_.image.length!==6)return;let J=We(E,_),ee=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+V);let he=s.get(ee);if(ee.version!==he.__version||J===!0){t.activeTexture(n.TEXTURE0+V);let ge=Ke.getPrimaries(Ke.workingColorSpace),q=_.colorSpace===gs?null:Ke.getPrimaries(_.colorSpace),Y=_.colorSpace===gs||ge===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ae=_.isCompressedTexture||_.image[0].isCompressedTexture,xe=_.image[0]&&_.image[0].isDataTexture,ue=[];for(let ie=0;ie<6;ie++)!ae&&!xe?ue[ie]=m(_.image[ie],!0,i.maxCubemapSize):ue[ie]=xe?_.image[ie].image:_.image[ie],ue[ie]=Nt(_,ue[ie]);let re=ue[0],Te=a.convert(_.format,_.colorSpace),Pe=a.convert(_.type),Oe=y(_.internalFormat,Te,Pe,_.normalized,_.colorSpace),D=_.isVideoTexture!==!0,de=he.__version===void 0||J===!0,ne=ee.dataReady,pe=M(_,re);Ae(n.TEXTURE_CUBE_MAP,_);let ve;if(ae){D&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Oe,re.width,re.height);for(let ie=0;ie<6;ie++){ve=ue[ie].mipmaps;for(let ce=0;ce<ve.length;ce++){let ye=ve[ce];_.format!==En?Te!==null?D?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce,0,0,ye.width,ye.height,Te,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce,Oe,ye.width,ye.height,0,ye.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce,0,0,ye.width,ye.height,Te,Pe,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce,Oe,ye.width,ye.height,0,Te,Pe,ye.data)}}}else{if(ve=_.mipmaps,D&&de){ve.length>0&&pe++;let ie=lt(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Oe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(xe){D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ue[ie].width,ue[ie].height,Te,Pe,ue[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Oe,ue[ie].width,ue[ie].height,0,Te,Pe,ue[ie].data);for(let ce=0;ce<ve.length;ce++){let nt=ve[ce].image[ie].image;D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce+1,0,0,nt.width,nt.height,Te,Pe,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce+1,Oe,nt.width,nt.height,0,Te,Pe,nt.data)}}else{D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Te,Pe,ue[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Oe,Te,Pe,ue[ie]);for(let ce=0;ce<ve.length;ce++){let ye=ve[ce];D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce+1,0,0,Te,Pe,ye.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce+1,Oe,Te,Pe,ye.image[ie])}}}f(_)&&A(n.TEXTURE_CUBE_MAP),he.__version=ee.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Me(E,_,V,J,ee,he){let ge=a.convert(V.format,V.colorSpace),q=a.convert(V.type),Y=y(V.internalFormat,ge,q,V.normalized,V.colorSpace),ae=s.get(_),xe=s.get(V);if(xe.__renderTarget=_,!ae.__hasExternalTextures){let ue=Math.max(1,_.width>>he),re=Math.max(1,_.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,Y,ue,re,_.depth,0,ge,q,null):t.texImage2D(ee,he,Y,ue,re,0,ge,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ee,xe.__webglTexture,0,tt(_)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ee,xe.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(E,_,V){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){let J=_.depthTexture,ee=J&&J.isDepthTexture?J.type:null,he=x(_.stencilBuffer,ee),ge=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(_),he,_.width,_.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(_),he,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,he,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,E)}else{let J=_.textures;for(let ee=0;ee<J.length;ee++){let he=J[ee],ge=a.convert(he.format,he.colorSpace),q=a.convert(he.type),Y=y(he.internalFormat,ge,q,he.normalized,he.colorSpace);St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(_),Y,_.width,_.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(_),Y,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Y,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(E,_,V){let J=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=s.get(_.depthTexture);if(ee.__renderTarget=_,(!ee.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,_.depthTexture.addEventListener("dispose",S)),ee.__webglTexture===void 0){ee.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,_.depthTexture);let ae=a.convert(_.depthTexture.format),xe=a.convert(_.depthTexture.type),ue;_.depthTexture.format===jn?ue=n.DEPTH_COMPONENT24:_.depthTexture.format===Ws&&(ue=n.DEPTH24_STENCIL8);for(let re=0;re<6;re++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ue,_.width,_.height,0,ae,xe,null)}}else N(_.depthTexture,0);let he=ee.__webglTexture,ge=tt(_),q=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,Y=_.depthTexture.format===Ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===jn)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,q,he,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,Y,q,he,0);else if(_.depthTexture.format===Ws)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,q,he,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,Y,q,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(E){let _=s.get(E),V=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=J}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(V)for(let J=0;J<6;J++)Et(_.__webglFramebuffer[J],E,J);else{let J=E.texture.mipmaps;J&&J.length>0?Et(_.__webglFramebuffer[0],E,0):Et(_.__webglFramebuffer,E,0)}else if(V){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=n.createRenderbuffer(),Xe(_.__webglDepthbuffer[J],E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else{let J=E.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Xe(_.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(E,_,V){let J=s.get(E);_!==void 0&&Me(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ze(E)}function rt(E){let _=E.texture,V=s.get(E),J=s.get(_);E.addEventListener("dispose",g);let ee=E.textures,he=E.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=_.version,r.memory.textures++),he){V.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[q]=[];for(let Y=0;Y<_.mipmaps.length;Y++)V.__webglFramebuffer[q][Y]=n.createFramebuffer()}else V.__webglFramebuffer[q]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)V.__webglFramebuffer[q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ge)for(let q=0,Y=ee.length;q<Y;q++){let ae=s.get(ee[q]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),r.memory.textures++)}if(E.samples>0&&St(E)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let q=0;q<ee.length;q++){let Y=ee[q];V.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[q]);let ae=a.convert(Y.format,Y.colorSpace),xe=a.convert(Y.type),ue=y(Y.internalFormat,ae,xe,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),re=tt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ue,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,V.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps&&_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)Me(V.__webglFramebuffer[q][Y],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else Me(V.__webglFramebuffer[q],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);f(_)&&A(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let q=0,Y=ee.length;q<Y;q++){let ae=ee[q],xe=s.get(ae),ue=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,xe.__webglTexture),Ae(ue,ae),Me(V.__webglFramebuffer,E,ae,n.COLOR_ATTACHMENT0+q,ue,0),f(ae)&&A(ue)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,J.__webglTexture),Ae(q,_),_.mipmaps&&_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)Me(V.__webglFramebuffer[Y],E,_,n.COLOR_ATTACHMENT0,q,Y);else Me(V.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,q,0);f(_)&&A(q),t.unbindTexture()}E.depthBuffer&&ze(E)}function qe(E){let _=E.textures;for(let V=0,J=_.length;V<J;V++){let ee=_[V];if(f(ee)){let he=C(E),ge=s.get(ee).__webglTexture;t.bindTexture(he,ge),A(he),t.unbindTexture()}}}let ft=[],Ct=[];function Ie(E){if(E.samples>0){if(St(E)===!1){let _=E.textures,V=E.width,J=E.height,ee=n.COLOR_BUFFER_BIT,he=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=s.get(E),q=_.length>1;if(q)for(let ae=0;ae<_.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let Y=E.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ae=0;ae<_.length;ae++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ae]);let xe=s.get(_[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,ee,n.NEAREST),o===!0&&(ft.length=0,Ct.length=0,ft.push(n.COLOR_ATTACHMENT0+ae),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(ft.push(he),Ct.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ct)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let ae=0;ae<_.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ae]);let xe=s.get(_[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function tt(E){return Math.min(i.maxSamples,E.samples)}function St(E){let _=s.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function k(E){let _=r.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Nt(E,_){let V=E.colorSpace,J=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Ta&&V!==gs&&(Ke.getTransfer(V)===ot?(J!==En||ee!==_n)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",V)),_}function lt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=O,this.getTextureUnits=L,this.setTextureUnits=B,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Qe,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=St,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Jy(n,e){function t(s,i=gs){let a,r=Ke.getTransfer(i);if(s===_n)return n.UNSIGNED_BYTE;if(s===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Fo)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===Dc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===Pc)return n.BYTE;if(s===Lc)return n.SHORT;if(s===Xi)return n.UNSIGNED_SHORT;if(s===Do)return n.INT;if(s===Hn)return n.UNSIGNED_INT;if(s===Gn)return n.FLOAT;if(s===Ot)return n.HALF_FLOAT;if(s===Uc)return n.ALPHA;if(s===Fc)return n.RGB;if(s===En)return n.RGBA;if(s===jn)return n.DEPTH_COMPONENT;if(s===Ws)return n.DEPTH_STENCIL;if(s===kc)return n.RED;if(s===ko)return n.RED_INTEGER;if(s===$s)return n.RG;if(s===Oo)return n.RG_INTEGER;if(s===Bo)return n.RGBA_INTEGER;if(s===Ka||s===ja||s===Qa||s===er)if(r===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Ka)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===er)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Ka)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Qa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===er)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===zo||s===Vo||s===Ho||s===Go)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===zo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Vo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ho)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Go)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Wo||s===$o||s===qo||s===Zo||s===Xo||s===tr||s===Yo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Wo||s===$o)return r===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===qo)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(s===Zo)return a.COMPRESSED_R11_EAC;if(s===Xo)return a.COMPRESSED_SIGNED_R11_EAC;if(s===tr)return a.COMPRESSED_RG11_EAC;if(s===Yo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Jo||s===Ko||s===jo||s===Qo||s===el||s===tl||s===nl||s===sl||s===il||s===al||s===rl||s===ol||s===ll||s===cl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Jo)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ko)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===jo)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Qo)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===el)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===tl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===nl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===sl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===il)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===al)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===rl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ol)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ll)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===cl)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ul||s===hl||s===dl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===ul)return r===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===hl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===dl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===pl||s===fl||s===nr||s===ml)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===pl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===fl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===nr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===ml)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Yi?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:t}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let s=new Fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,s=new it({vertexShader:Ky,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new fs(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Qn{constructor(e,t){super();let s=this,i=null,a=1,r=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,p=null,v=null,b=typeof XRWebGLBinding<"u",m=new uu,f={},A=t.getContextAttributes(),C=null,y=null,x=[],M=[],S=new Be,g=null,w=null,R=new en;R.viewport=new Mt;let I=new en;I.viewport=new Mt;let P=[R,I],O=new Ro,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let te=x[G];return te===void 0&&(te=new Vi,x[G]=te),te.getTargetRaySpace()},this.getControllerGrip=function(G){let te=x[G];return te===void 0&&(te=new Vi,x[G]=te),te.getGripSpace()},this.getHand=function(G){let te=x[G];return te===void 0&&(te=new Vi,x[G]=te),te.getHandSpace()};function j(G){let te=M.indexOf(G.inputSource);if(te===-1)return;let me=x[te];me!==void 0&&(me.update(G.inputSource,G.frame,c||r),me.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",N);for(let G=0;G<x.length;G++){let te=M[G];te!==null&&(M[G]=null,x[G].disconnect(te))}L=null,B=null,m.reset();for(let G in f)delete f[G];if(e.setRenderTarget(C),p=null,u=null,d=null,i=null,y=null,We.stop(),s.isPresenting=!1,e.setPixelRatio(g),e.setSize(S.width,S.height,!1),w!==null){let G=w.camera;G.fov=w.fov,G.zoom=w.zoom,G.updateProjectionMatrix(),w=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,s.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,s.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(C=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",K),i.addEventListener("inputsourceschange",N),A.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ke=null,Me=null;A.depth&&(Me=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=A.stencil?Ws:jn,ke=A.stencil?Yi:Hn);let Xe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Xe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Tt(u.textureWidth,u.textureHeight,{format:En,type:_n,depthTexture:new ks(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Tt(p.framebufferWidth,p.framebufferHeight,{format:En,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(l),We.setContext(i),We.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(G){for(let te=0;te<G.removed.length;te++){let me=G.removed[te],ke=M.indexOf(me);ke>=0&&(M[ke]=null,x[ke].disconnect(me))}for(let te=0;te<G.added.length;te++){let me=G.added[te],ke=M.indexOf(me);if(ke===-1){for(let Xe=0;Xe<x.length;Xe++)if(Xe>=M.length){M.push(me),ke=Xe;break}else if(M[Xe]===null){M[Xe]=me,ke=Xe;break}if(ke===-1)break}let Me=x[ke];Me&&Me.connect(me)}}let F=new z,$=new z;function H(G,te,me){F.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(me.matrixWorld);let ke=F.distanceTo($),Me=te.projectionMatrix.elements,Xe=me.projectionMatrix.elements,Et=Me[14]/(Me[10]-1),ze=Me[14]/(Me[10]+1),Qe=(Me[9]+1)/Me[5],rt=(Me[9]-1)/Me[5],qe=(Me[8]-1)/Me[0],ft=(Xe[8]+1)/Xe[0],Ct=Et*qe,Ie=Et*ft,tt=ke/(-qe+ft),St=tt*-qe;if(te.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(St),G.translateZ(tt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Me[10]===-1)G.projectionMatrix.copy(te.projectionMatrix),G.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let k=Et+tt,Nt=ze+tt,lt=Ct-St,E=Ie+(ke-St),_=Qe*ze/Nt*k,V=rt*ze/Nt*k;G.projectionMatrix.makePerspective(lt,E,_,V,k,Nt),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function se(G,te){te===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(te.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let te=G.near,me=G.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(me=m.depthFar)),O.near=I.near=R.near=te,O.far=I.far=R.far=me,(L!==O.near||B!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,B=O.far),O.layers.mask=G.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let ke=G.parent,Me=O.cameras;se(O,ke);for(let Xe=0;Xe<Me.length;Xe++)se(Me[Xe],ke);Me.length===2?H(O,R,I):O.projectionMatrix.copy(R.projectionMatrix),w===null&&G.isPerspectiveCamera&&(w={camera:G,fov:G.fov,zoom:G.zoom}),le(G,O,ke)};function le(G,te,me){me===null?G.matrix.copy(te.matrixWorld):(G.matrix.copy(me.matrixWorld),G.matrix.invert(),G.matrix.multiply(te.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(te.projectionMatrix),G.projectionMatrixInverse.copy(te.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Bi*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(G){o=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(G){return f[G]};let Ee=null;function Ae(G,te){if(h=te.getViewerPose(c||r),v=te,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ke=!1;me.length!==O.cameras.length&&(O.cameras.length=0,ke=!0);for(let ze=0;ze<me.length;ze++){let Qe=me[ze],rt=null;if(p!==null)rt=p.getViewport(Qe);else{let ft=d.getViewSubImage(u,Qe);rt=ft.viewport,ze===0&&(e.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(y))}let qe=P[ze];qe===void 0&&(qe=new en,qe.layers.enable(ze),qe.viewport=new Mt,P[ze]=qe),qe.matrix.fromArray(Qe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Qe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(rt.x,rt.y,rt.width,rt.height),ze===0&&(O.matrix.copy(qe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ke===!0&&O.cameras.push(qe)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){d=s.getBinding();let ze=d.getDepthInformation(me[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,i.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),d=s.getBinding();for(let ze=0;ze<me.length;ze++){let Qe=me[ze].camera;if(Qe){let rt=f[Qe];rt||(rt=new Fa,f[Qe]=rt);let qe=d.getCameraImage(Qe);rt.sourceTexture=qe}}}}for(let me=0;me<x.length;me++){let ke=M[me],Me=x[me];ke!==null&&Me!==void 0&&Me.update(ke,te,c||r)}Ee&&Ee(G,te),te.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:te}),v=null}let We=new Ud;We.setAnimationLoop(Ae),this.setAnimationLoop=function(G){Ee=G},this.dispose=function(){}}},Qy=new wt,Vd=new Ze;Vd.set(-1,0,0,0,1,0,0,0,1);function e_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function s(m,f){f.color.getRGB(m.fogColor.value,Hc(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,A,C,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),d(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(a(m,f),v(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),b(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?o(m,f,A,C):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),C=A.envMap,y=A.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,A,C){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=C*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:i}}function t_(n,e,t,s){let i={},a={},r=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(y,x){let M=x.program;s.uniformBlockBinding(y,M)}function c(y,x){let M=i[y.id];M===void 0&&(m(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",A));let S=x.program;s.updateUBOMapping(y,S);let g=e.render.frame;a[y.id]!==g&&(u(y),a[y.id]=g)}function h(y){let x=d();y.__bindingPointIndex=x;let M=n.createBuffer(),S=y.__size,g=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function d(){for(let y=0;y<l;y++)if(r.indexOf(y)===-1)return r.push(y),y;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let x=i[y.id],M=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let g=0,w=M.length;g<w;g++){let R=M[g];if(Array.isArray(R))for(let I=0,P=R.length;I<P;I++)p(R[I],g,I,S);else p(R,g,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,x,M,S){if(b(y,x,M,S)===!0){let g=y.__offset,w=y.value;if(Array.isArray(w)){let R=0;for(let I=0;I<w.length;I++){let P=w[I],O=f(P);v(P,y.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(w,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,y.__data)}}function v(y,x,M){typeof y=="number"||typeof y=="boolean"?x[0]=y:y.isMatrix3?(x[0]=y.elements[0],x[1]=y.elements[1],x[2]=y.elements[2],x[3]=0,x[4]=y.elements[3],x[5]=y.elements[4],x[6]=y.elements[5],x[7]=0,x[8]=y.elements[6],x[9]=y.elements[7],x[10]=y.elements[8],x[11]=0):ArrayBuffer.isView(y)?x.set(new y.constructor(y.buffer,y.byteOffset,x.length)):y.toArray(x,M)}function b(y,x,M,S){let g=y.value,w=x+"_"+M;if(S[w]===void 0)return typeof g=="number"||typeof g=="boolean"?S[w]=g:ArrayBuffer.isView(g)?S[w]=g.slice():S[w]=g.clone(),!0;{let R=S[w];if(typeof g=="number"||typeof g=="boolean"){if(R!==g)return S[w]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(R.equals(g)===!1)return R.copy(g),!0}}return!1}function m(y){let x=y.uniforms,M=0,S=16;for(let w=0,R=x.length;w<R;w++){let I=Array.isArray(x[w])?x[w]:[x[w]];for(let P=0,O=I.length;P<O;P++){let L=I[P],B=Array.isArray(L.value)?L.value:[L.value];for(let j=0,K=B.length;j<K;j++){let N=B[j],F=f(N),$=M%S,H=$%F.boundary,se=$+H;M+=H,se!==0&&S-se<F.storage&&(M+=S-se),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=F.storage}}}let g=M%S;return g>0&&(M+=S-g),y.__size=M,y.__cache={},this}function f(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),x}function A(y){let x=y.target;x.removeEventListener("dispose",A);let M=r.indexOf(x.__bindingPointIndex);r.splice(M,1),n.deleteBuffer(i[x.id]),delete i[x.id],delete a[x.id]}function C(){for(let y in i)n.deleteBuffer(i[y]);r=[],i={},a={}}return{bind:o,update:c,dispose:C}}var n_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function s_(){return ts===null&&(ts=new po(n_,16,16,$s,Ot),ts.name="DFG_LUT",ts.minFilter=qt,ts.magFilter=qt,ts.wrapS=Jn,ts.wrapT=Jn,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Sl=class{constructor(e={}){let{canvas:t=od(),context:s=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=_n}=e;this.isWebGLRenderer=!0;let v;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=s.getContextAttributes().alpha}else v=r;let b=p,m=new Set([Bo,Oo,ko]),f=new Set([_n,Hn,Xi,Yi,Uo,Fo]),A=new Uint32Array(4),C=new Int32Array(4),y=new z,x=null,M=null,S=[],g=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,P=null,O=null,L=null,B=null;this._outputColorSpace=un;let j=0,K=0,N=null,F=-1,$=null,H=new Mt,se=new Mt,le=null,Ee=new Fe(0),Ae=0,We=t.width,G=t.height,te=1,me=null,ke=null,Me=new Mt(0,0,We,G),Xe=new Mt(0,0,We,G),Et=!1,ze=new Da,Qe=!1,rt=!1,qe=new wt,ft=new z,Ct=new Mt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function St(){return N===null?te:1}let k=s;function Nt(T,U){return t.getContext(T,U)}let lt,E,_,V,J,ee,he,ge,q,Y,ae,xe,ue,re,Te,Pe,Oe,D,de,ne,pe,ve,ie;try{let T={alpha:!0,depth:i,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Nn,!1),k===null){let U="webgl2";if(k=Nt(U,T),k===null)throw Nt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Nn,!1),$e("WebGLRenderer: "+T.message),T}function ce(){lt=new uv(k),lt.init(),pe=new Jy(k,lt),E=new ev(k,lt,e,pe),_=new Xy(k,lt),E.reversedDepthBuffer&&u&&_.buffers.depth.setReversed(!0),O=k.createFramebuffer(),L=k.createFramebuffer(),B=k.createFramebuffer(),V=new pv(k),J=new Dy,ee=new Yy(k,lt,_,J,E,pe,V),he=new cv(R),ge=new mm(k),ve=new j0(k,ge),q=new hv(k,ge,V,ve),Y=new mv(k,q,ge,ve,V),D=new fv(k,E,ee),Te=new tv(J),ae=new Ny(R,he,lt,E,ve,Te),xe=new e_(R,J),ue=new Fy,re=new Hy(lt),Oe=new K0(R,he,_,Y,v,o),Pe=new Zy(R,Y,E),ie=new t_(k,V,E,_),de=new Q0(k,lt,V),ne=new dv(k,lt,V),V.programs=ae.programs,R.capabilities=E,R.extensions=lt,R.properties=J,R.renderLists=ue,R.shadowMap=Pe,R.state=_,R.info=V}b!==_n&&(w=new vv(b,t.width,t.height,l,i,a));let ye=new hu(R,k);this.xr=ye,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(T){T!==void 0&&(te=T,this.setSize(We,G,!1))},this.getSize=function(T){return T.set(We,G)},this.setSize=function(T,U,Q=!0){if(ye.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}We=T,G=U,t.width=Math.floor(T*te),t.height=Math.floor(U*te),Q===!0&&(t.style.width=T+"px",t.style.height=U+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(We*te,G*te).floor()},this.setDrawingBufferSize=function(T,U,Q){We=T,G=U,te=Q,t.width=Math.floor(T*Q),t.height=Math.floor(U*Q),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(b===_n){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(H)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,U,Q,Z){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,U,Q,Z),_.viewport(H.copy(Me).multiplyScalar(te).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,U,Q,Z){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,U,Q,Z),_.scissor(se.copy(Xe).multiplyScalar(te).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(T){_.setScissorTest(Et=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){ke=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,Q=!0){let Z=0;if(T){let X=!1;if(N!==null){let we=N.texture.format;X=m.has(we)}if(X){let we=N.texture.type,Re=f.has(we),be=Oe.getClearColor(),Le=Oe.getClearAlpha(),De=be.r,Ye=be.g,je=be.b;Re?(A[0]=De,A[1]=Ye,A[2]=je,A[3]=Le,k.clearBufferuiv(k.COLOR,0,A)):(C[0]=De,C[1]=Ye,C[2]=je,C[3]=Le,k.clearBufferiv(k.COLOR,0,C))}else Z|=k.COLOR_BUFFER_BIT}U&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Nn,!1),Oe.dispose(),ue.dispose(),re.dispose(),J.dispose(),he.dispose(),Y.dispose(),ve.dispose(),ie.dispose(),ae.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Ju),ye.removeEventListener("sessionend",Ku),ei.stop()};function nt(T){T.preventDefault(),zc("WebGLRenderer: Context Lost."),I=!0}function st(){zc("WebGLRenderer: Context Restored."),I=!1;let T=V.autoReset,U=Pe.enabled,Q=Pe.autoUpdate,Z=Pe.needsUpdate,X=Pe.type;ce(),V.autoReset=T,Pe.enabled=U,Pe.autoUpdate=Q,Pe.needsUpdate=Z,Pe.type=X}function Nn(T){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zn(T){let U=T.target;U.removeEventListener("dispose",Zn),uf(U)}function uf(T){hf(T),J.remove(T)}function hf(T){let U=J.get(T).programs;U!==void 0&&(U.forEach(function(Q){ae.releaseProgram(Q)}),T.isShaderMaterial&&ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,Q,Z,X,we){U===null&&(U=Ie);let Re=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=ff(T,U,Q,Z,X);_.setMaterial(Z,Re);let Le=Q.index,De=1;if(Z.wireframe===!0){if(Le=q.getWireframeAttribute(Q),Le===void 0)return;De=2}let Ye=Q.drawRange,je=Q.attributes.position,Ne=Ye.start*De,ct=(Ye.start+Ye.count)*De;we!==null&&(Ne=Math.max(Ne,we.start*De),ct=Math.min(ct,(we.start+we.count)*De)),Le!==null?(Ne=Math.max(Ne,0),ct=Math.min(ct,Le.count)):je!=null&&(Ne=Math.max(Ne,0),ct=Math.min(ct,je.count));let Dt=ct-Ne;if(Dt<0||Dt===1/0)return;ve.setup(X,Z,be,Q,Le);let yt,dt=de;if(Le!==null&&(yt=ge.get(Le),dt=ne,dt.setIndex(yt)),X.isMesh)Z.wireframe===!0?(_.setLineWidth(Z.wireframeLinewidth*St()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(X.isLine){let Kt=Z.linewidth;Kt===void 0&&(Kt=1),_.setLineWidth(Kt*St()),X.isLineSegments?dt.setMode(k.LINES):X.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else X.isPoints?dt.setMode(k.POINTS):X.isSprite&&dt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Kt=X._multiDrawStarts,Ce=X._multiDrawCounts,ln=X._multiDrawCount,at=Le?ge.get(Le).bytesPerElement:1,wn=J.get(Z).currentProgram.getUniforms();for(let Xn=0;Xn<ln;Xn++)wn.setValue(k,"_gl_DrawID",Xn),dt.render(Kt[Xn]/at,Ce[Xn])}else if(X.isInstancedMesh)dt.renderInstances(Ne,Dt,X.count);else if(Q.isInstancedBufferGeometry){let Kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ce=Math.min(Q.instanceCount,Kt);dt.renderInstances(Ne,Dt,Ce)}else dt.render(Ne,Dt)};function Yu(T,U,Q,Z){P!==null&&T.isNodeMaterial&&P.setObject(Z,T),Qe===!0&&Te.setState(T,Q,!1),T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,Rr(T,U,Z),T.side=Vs,T.needsUpdate=!0,Rr(T,U,Z),T.side=yn):Rr(T,U,Z)}this.compile=function(T,U,Q=null){Q===null&&(Q=T),P!==null&&P.renderStart(T,U,Q),M=re.get(Q),M.init(U),g.push(M),Q.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==Q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,Qe=Te.init(this.clippingPlanes,rt),Qe===!0&&Te.setGlobalState(this.clippingPlanes,U),P!==null&&Pe.render(M.state.shadowsArray,Q,U);let Z=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let we=X.material;if(we)if(Array.isArray(we))for(let Re=0;Re<we.length;Re++){let be=we[Re];Yu(be,Q,U,X),Z.add(be)}else Yu(we,Q,U,X),Z.add(we)}),M=g.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(T,U,Q=null){let Z=this.compile(T,U,Q);return new Promise(X=>{function we(){if(Z.forEach(function(Re){let Le=J.get(Re).currentProgram;(Le===void 0||Le.isReady())&&Z.delete(Re)}),Z.size===0){X(T);return}setTimeout(we,10)}lt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Yl=null;function df(T){Yl&&Yl(T)}function Ju(){ei.stop()}function Ku(){ei.start()}let ei=new Ud;ei.setAnimationLoop(df),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(T){Yl=T,ye.setAnimationLoop(T),T===null?ei.stop():ei.start()},ye.addEventListener("sessionstart",Ju),ye.addEventListener("sessionend",Ku),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(T,U);let Q=ye.enabled===!0&&ye.isPresenting===!0,Z=w!==null&&(N===null||Q)&&w.begin(R,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(U),U=ye.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,N),M=re.get(T,g.length),M.init(U),M.state.textureUnits=ee.getTextureUnits(),g.push(M),qe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ze.setFromProjectionMatrix(qe,On,U.reversedDepth),rt=this.localClippingEnabled,Qe=Te.init(this.clippingPlanes,rt),x=ue.get(T,S.length),x.init(),S.push(x),ye.enabled===!0&&ye.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&Jl(Re,U,-1/0,R.sortObjects)}Jl(T,U,0,R.sortObjects),x.finish(),P!==null&&P.updateLights(M.state.lightsArray),R.sortObjects===!0&&x.sort(me,ke),tt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,tt&&Oe.addToRenderList(x,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Qe===!0&&Te.beginShadows();let X=M.state.shadowsArray;if(Pe.render(X,T,U),Qe===!0&&Te.endShadows(),(Z&&w.hasRenderPass())===!1){let Re=x.opaque,be=x.transmissive;if(M.setupLights(),U.isArrayCamera){let Le=U.cameras;if(be.length>0)for(let De=0,Ye=Le.length;De<Ye;De++){let je=Le[De];Qu(Re,be,T,je)}tt&&Oe.render(T);for(let De=0,Ye=Le.length;De<Ye;De++){let je=Le[De];ju(x,T,je,je.viewport)}}else be.length>0&&Qu(Re,be,T,U),tt&&Oe.render(T),ju(x,T,U)}N!==null&&K===0&&(ee.updateMultisampleRenderTarget(N),ee.updateRenderTargetMipmap(N)),Z&&w.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),ve.resetDefaultState(),F=-1,$=null,g.pop(),g.length>0?(M=g[g.length-1],ee.setTextureUnits(M.state.textureUnits),Qe===!0&&Te.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?x=S[S.length-1]:x=null,P!==null&&P.renderEnd()};function Jl(T,U,Q,Z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLightProbeGrid)M.pushLightProbeGrid(T);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(ze)){Z&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);let Re=Y.update(T),be=T.material;be.visible&&x.push(T,Re,be,Q,Ct.z,null,U)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(ze))){let Re=Y.update(T),be=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ct.copy(Re.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(be)){let Le=Re.groups;for(let De=0,Ye=Le.length;De<Ye;De++){let je=Le[De],Ne=be[je.materialIndex];Ne&&Ne.visible&&x.push(T,Re,Ne,Q,Ct.z,je,U)}}else be.visible&&x.push(T,Re,be,Q,Ct.z,null,U)}}let we=T.children;for(let Re=0,be=we.length;Re<be;Re++)Jl(we[Re],U,Q,Z)}function ju(T,U,Q,Z){let{opaque:X,transmissive:we,transparent:Re}=T;M.setupLightsView(Q),Qe===!0&&Te.setGlobalState(R.clippingPlanes,Q),Z&&_.viewport(H.copy(Z)),X.length>0&&Cr(X,U,Q),we.length>0&&Cr(we,U,Q),Re.length>0&&Cr(Re,U,Q),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Qu(T,U,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ne=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new Tt(1,1,{generateMipmaps:!0,type:Ne?Ot:_n,minFilter:Gs,samples:Math.max(4,E.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let we=M.state.transmissionRenderTarget[Z.id],Re=Z.viewport||H;we.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Le=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(Ee),Ae=R.getClearAlpha(),Ae<1&&R.setClearColor(16777215,.5),R.clear(),tt&&Oe.render(Q);let Ye=R.toneMapping;R.toneMapping=Vn;let je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),Qe===!0&&Te.setGlobalState(R.clippingPlanes,Z),Cr(T,Q,Z),ee.updateMultisampleRenderTarget(we),ee.updateRenderTargetMipmap(we),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ct=0,Dt=U.length;ct<Dt;ct++){let yt=U[ct],{object:dt,geometry:Kt,material:Ce,group:ln}=yt;if(Ce.side===yn&&dt.layers.test(Z.layers)){let at=Ce.side;Ce.side=Zt,Ce.needsUpdate=!0,eh(dt,Q,Z,Kt,Ce,ln),Ce.side=at,Ce.needsUpdate=!0,Ne=!0}}Ne===!0&&(ee.updateMultisampleRenderTarget(we),ee.updateRenderTargetMipmap(we))}R.setRenderTarget(be,Le,De),R.setClearColor(Ee,Ae),je!==void 0&&(Z.viewport=je),R.toneMapping=Ye}function Cr(T,U,Q){let Z=U.isScene===!0?U.overrideMaterial:null;for(let X=0,we=T.length;X<we;X++){let Re=T[X],{object:be,geometry:Le,group:De}=Re,Ye=Re.material;Ye.allowOverride===!0&&Z!==null&&(Ye=Z),be.layers.test(Q.layers)&&eh(be,U,Q,Le,Ye,De)}}function eh(T,U,Q,Z,X,we){P!==null&&X.isNodeMaterial&&P.setObject(T,X),T.onBeforeRender(R,U,Q,Z,X,we),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,U,Q,Z,T,we),X.transparent===!0&&X.side===yn&&X.forceSinglePass===!1?(X.side=Zt,X.needsUpdate=!0,R.renderBufferDirect(Q,U,Z,X,T,we),X.side=Vs,X.needsUpdate=!0,R.renderBufferDirect(Q,U,Z,X,T,we),X.side=yn):R.renderBufferDirect(Q,U,Z,X,T,we),T.onAfterRender(R,U,Q,Z,X,we)}function Rr(T,U,Q){U.isScene!==!0&&(U=Ie);let Z=J.get(T),X=M.state.lights,we=M.state.shadowsArray,Re=X.state.version,be=ae.getParameters(T,X.state,we,U,Q,M.state.lightProbeGridArray),Le=ae.getProgramCacheKey(be),De=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,Z.fog=U.fog;let Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=he.get(T.envMap||Z.environment,Ye),Z.envMapRotation=Z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",Zn),De=new Map,Z.programs=De);let je=De.get(Le);if(je!==void 0){if(Z.currentProgram===je&&Z.lightsStateVersion===Re)return nh(T,be),je}else be.uniforms=ae.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,Q,be),T.onBeforeCompile(be,R),je=ae.acquireProgram(be,Le),De.set(Le,je),Z.uniforms=be.uniforms;let Ne=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=Te.uniform),nh(T,be),Z.needsLights=gf(T),Z.lightsStateVersion=Re,Z.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.lightProbeGrid=M.state.lightProbeGridArray.length>0,Z.currentProgram=je,Z.uniformsList=null,je}function th(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Qi.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function nh(T,U){let Q=J.get(T);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function pf(T,U){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;y.setFromMatrixPosition(U.matrixWorld);for(let Q=0,Z=T.length;Q<Z;Q++){let X=T[Q];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function ff(T,U,Q,Z,X){U.isScene!==!0&&(U=Ie),ee.resetTextureUnits();let we=U.fog,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?U.environment:null,be=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ke.workingColorSpace,Le=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,De=he.get(Z.envMap||Re,Le),Ye=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!Q.morphAttributes.position,ct=!!Q.morphAttributes.normal,Dt=!!Q.morphAttributes.color,yt=Vn;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(yt=R.toneMapping);let dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Kt=dt!==void 0?dt.length:0,Ce=J.get(Z),ln=M.state.lights;if(Qe===!0&&(rt===!0||T!==$)){let mt=T===$&&Z.id===F;Te.setState(Z,T,mt)}let at=!1;Z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==ln.state.version||Ce.outputColorSpace!==be||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==De||Z.fog===!0&&Ce.fog!==we||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Te.numPlanes||Ce.numIntersection!==Te.numIntersection)||Ce.vertexAlphas!==Ye||Ce.vertexTangents!==je||Ce.morphTargets!==Ne||Ce.morphNormals!==ct||Ce.morphColors!==Dt||Ce.toneMapping!==yt||Ce.morphTargetsCount!==Kt||!!Ce.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,Ce.__version=Z.version);let wn=Ce.currentProgram;at===!0&&(wn=Rr(Z,U,X),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,wn,Ce));let Xn=!1,Ts=!1,xi=!1,ut=wn.getUniforms(),Rt=Ce.uniforms;if(_.useProgram(wn.program)&&(Xn=!0,Ts=!0,xi=!0),Z.id!==F&&(F=Z.id,Ts=!0),Ce.needsLights){let mt=pf(M.state.lightProbeGridArray,X);Ce.lightProbeGrid!==mt&&(Ce.lightProbeGrid=mt,Ts=!0)}if(Xn||$!==T){_.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ut.setValue(k,"projectionMatrix",T.projectionMatrix),ut.setValue(k,"viewMatrix",T.matrixWorldInverse);let Es=ut.map.cameraPosition;Es!==void 0&&Es.setValue(k,ft.setFromMatrixPosition(T.matrixWorld)),E.logarithmicDepthBuffer&&ut.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ut.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Ts=!0,xi=!0)}if(Ce.needsLights&&(ln.state.sunShadowMap.length>0&&ut.setValue(k,"sunShadowMap",ln.state.sunShadowMap,ee),ln.state.directionalShadowMap.length>0&&ut.setValue(k,"directionalShadowMap",ln.state.directionalShadowMap,ee),ln.state.spotShadowMap.length>0&&ut.setValue(k,"spotShadowMap",ln.state.spotShadowMap,ee),ln.state.pointShadowMap.length>0&&ut.setValue(k,"pointShadowMap",ln.state.pointShadowMap,ee)),X.isSkinnedMesh){ut.setOptional(k,X,"bindMatrix"),ut.setOptional(k,X,"bindMatrixInverse");let mt=X.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),ut.setValue(k,"boneTexture",mt.boneTexture,ee))}X.isBatchedMesh&&(ut.setOptional(k,X,"batchingTexture"),ut.setValue(k,"batchingTexture",X._matricesTexture,ee),ut.setOptional(k,X,"batchingIdTexture"),ut.setValue(k,"batchingIdTexture",X._indirectTexture,ee),ut.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(k,"batchingColorTexture",X._colorsTexture,ee));let As=Q.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&D.update(X,Q,wn),(Ts||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,ut.setValue(k,"receiveShadow",X.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&U.environment!==null&&(Rt.envMapIntensity.value=U.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=s_()),Ts){if(ut.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&mf(Rt,xi),we&&Z.fog===!0&&xe.refreshFogUniforms(Rt,we),xe.refreshMaterialUniforms(Rt,Z,te,G,M.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.lightProbeGrid){let mt=Ce.lightProbeGrid;Rt.probesSH.value=mt.texture,Rt.probesMin.value.copy(mt.boundingBox.min),Rt.probesMax.value.copy(mt.boundingBox.max),Rt.probesResolution.value.copy(mt.resolution)}Qi.upload(k,th(Ce),Rt,ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qi.upload(k,th(Ce),Rt,ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ut.setValue(k,"center",X.center),ut.setValue(k,"modelViewMatrix",X.modelViewMatrix),ut.setValue(k,"normalMatrix",X.normalMatrix),ut.setValue(k,"modelMatrix",X.matrixWorld),Z.uniformsGroups!==void 0){let mt=Z.uniformsGroups;for(let Es=0,bi=mt.length;Es<bi;Es++){let ih=mt[Es];ie.update(ih,wn),ie.bind(ih,wn)}}return wn}function mf(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function gf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,U,Q){let Z=J.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),J.get(T.texture).__webglTexture=U,J.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let Q=J.get(T);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Q=0){N=T,j=U,K=Q;let Z=null,X=!1,we=!1;if(T){let be=J.get(T);if(be.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),H.copy(T.viewport),se.copy(T.scissor),le=T.scissorTest,_.viewport(H),_.scissor(se),_.setScissorTest(le),F=-1;return}else if(be.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(be.__hasExternalTextures)ee.rebindTextures(T,J.get(T.texture).__webglTexture,J.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(be.__boundDepthTexture!==Ye){if(Ye!==null&&J.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let De=J.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[U])?Z=De[U][Q]:Z=De[U],X=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?Z=J.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?Z=De[Q]:Z=De,H.copy(T.viewport),se.copy(T.scissor),le=T.scissorTest}else H.copy(Me).multiplyScalar(te).floor(),se.copy(Xe).multiplyScalar(te).floor(),le=Et;if(Q!==0&&(Z=O),_.bindFramebuffer(k.FRAMEBUFFER,Z)&&_.drawBuffers(T,Z),_.viewport(H),_.scissor(se),_.setScissorTest(le),X){let be=J.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Q)}else if(we){let be=U;for(let Le=0;Le<T.textures.length;Le++){let De=J.get(T.textures[Le]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Le,De.__webglTexture,Q,be)}}else if(T!==null&&Q!==0){let be=J.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Q)}F=-1};function sh(T){let U=J.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=E.textureFormatReadable(T.format),U.__typeReadable=E.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,Q,Z,X,we,Re,be=0){if(!(T&&T.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le){_.bindFramebuffer(k.FRAMEBUFFER,Le);try{let De=T.textures[be],Ye=De.format,je=De.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let Ne=sh(De);if(Ne.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Z&&Q>=0&&Q<=T.height-X&&k.readPixels(U,Q,Z,X,pe.convert(Ye),pe.convert(je),we)}finally{let De=N!==null?J.get(N).__webglFramebuffer:null;_.bindFramebuffer(k.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,U,Q,Z,X,we,Re,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le)if(U>=0&&U<=T.width-Z&&Q>=0&&Q<=T.height-X){_.bindFramebuffer(k.FRAMEBUFFER,Le);let De=T.textures[be],Ye=De.format,je=De.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let Ne=sh(De);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ct),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),k.readPixels(U,Q,Z,X,pe.convert(Ye),pe.convert(je),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Dt=N!==null?J.get(N).__webglFramebuffer:null;_.bindFramebuffer(k.FRAMEBUFFER,Dt);let yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await cd(k,yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ct),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ct),k.deleteSync(yt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,Q=0){let Z=Math.pow(2,-Q),X=Math.floor(T.image.width*Z),we=Math.floor(T.image.height*Z),Re=U!==null?U.x:0,be=U!==null?U.y:0;ee.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Re,be,X,we),_.unbindTexture()},this.copyTextureToTexture=function(T,U,Q=null,Z=null,X=0,we=0){let Re,be,Le,De,Ye,je,Ne,ct,Dt,yt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(Q!==null)Re=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,De=Q.min.x,Ye=Q.min.y,je=Q.isBox3?Q.min.z:0;else{let Rt=Math.pow(2,-X);Re=Math.floor(yt.width*Rt),be=Math.floor(yt.height*Rt),T.isDataArrayTexture?Le=yt.depth:T.isData3DTexture?Le=Math.floor(yt.depth*Rt):Le=1,De=0,Ye=0,je=0}Z!==null?(Ne=Z.x,ct=Z.y,Dt=Z.z):(Ne=0,ct=0,Dt=0);let dt=pe.convert(U.format),Kt=pe.convert(U.type),Ce;U.isData3DTexture?(ee.setTexture3D(U,0),Ce=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ee.setTexture2DArray(U,0),Ce=k.TEXTURE_2D_ARRAY):(ee.setTexture2D(U,0),Ce=k.TEXTURE_2D),_.activeTexture(k.TEXTURE0),_.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),_.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let ln=_.getParameter(k.UNPACK_ROW_LENGTH),at=_.getParameter(k.UNPACK_IMAGE_HEIGHT),wn=_.getParameter(k.UNPACK_SKIP_PIXELS),Xn=_.getParameter(k.UNPACK_SKIP_ROWS),Ts=_.getParameter(k.UNPACK_SKIP_IMAGES);_.pixelStorei(k.UNPACK_ROW_LENGTH,yt.width),_.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt.height),_.pixelStorei(k.UNPACK_SKIP_PIXELS,De),_.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),_.pixelStorei(k.UNPACK_SKIP_IMAGES,je);let xi=T.isDataArrayTexture||T.isData3DTexture,ut=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Rt=J.get(T),As=J.get(U),mt=J.get(Rt.__renderTarget),Es=J.get(As.__renderTarget);_.bindFramebuffer(k.READ_FRAMEBUFFER,mt.__webglFramebuffer),_.bindFramebuffer(k.DRAW_FRAMEBUFFER,Es.__webglFramebuffer);for(let bi=0;bi<Le;bi++)xi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,J.get(T).__webglTexture,X,je+bi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,J.get(U).__webglTexture,we,Dt+bi)),k.blitFramebuffer(De,Ye,Re,be,Ne,ct,Re,be,k.DEPTH_BUFFER_BIT,k.NEAREST);_.bindFramebuffer(k.READ_FRAMEBUFFER,null),_.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||J.has(T)){let Rt=J.get(T),As=J.get(U);_.bindFramebuffer(k.READ_FRAMEBUFFER,L),_.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let mt=0;mt<Le;mt++)xi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.__webglTexture,X,je+mt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rt.__webglTexture,X),ut?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,As.__webglTexture,we,Dt+mt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,As.__webglTexture,we),X!==0?k.blitFramebuffer(De,Ye,Re,be,Ne,ct,Re,be,k.COLOR_BUFFER_BIT,k.NEAREST):ut?k.copyTexSubImage3D(Ce,we,Ne,ct,Dt+mt,De,Ye,Re,be):k.copyTexSubImage2D(Ce,we,Ne,ct,De,Ye,Re,be);_.bindFramebuffer(k.READ_FRAMEBUFFER,null),_.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ut?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Ce,we,Ne,ct,Dt,Re,be,Le,dt,Kt,yt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,we,Ne,ct,Dt,Re,be,Le,dt,yt.data):k.texSubImage3D(Ce,we,Ne,ct,Dt,Re,be,Le,dt,Kt,yt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,Ne,ct,Re,be,dt,Kt,yt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,Ne,ct,yt.width,yt.height,dt,yt.data):k.texSubImage2D(k.TEXTURE_2D,we,Ne,ct,Re,be,dt,Kt,yt);_.pixelStorei(k.UNPACK_ROW_LENGTH,ln),_.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at),_.pixelStorei(k.UNPACK_SKIP_PIXELS,wn),_.pixelStorei(k.UNPACK_SKIP_ROWS,Xn),_.pixelStorei(k.UNPACK_SKIP_IMAGES,Ts),we===0&&U.generateMipmaps&&k.generateMipmap(Ce),_.unbindTexture()},this.initRenderTarget=function(T){J.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),_.unbindTexture()},this.resetState=function(){j=0,K=0,N=null,_.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var nn={high:{label:"High",scale:1,minScale:.75,maxDpr:2,surface:5,spots:!0,particles:9e3,glow:2,rays:!0,lens:{res:1,taps:4},stars:7e3,bloom:{strength:.42,radius:.32,threshold:.9,res:1},cells:!0},medium:{label:"Medium",scale:.85,minScale:.7,maxDpr:1.5,surface:3,spots:!0,particles:4e3,glow:1,rays:!1,lens:{res:.75,taps:1},stars:4e3,bloom:{strength:.35,radius:.3,threshold:.92,res:.5},cells:!1},low:{label:"Low",scale:.65,minScale:.5,maxDpr:1,surface:1,spots:!1,particles:1500,glow:1,rays:!1,lens:{res:.5,taps:1},stars:1600,bloom:null,cells:!1}},Tl=["low","medium","high"],qs={frames:90,fast:18.5,keepHigh:19.5,slow:34,timeout:6e3},rr={fps:30,seconds:4,step:.1};function Hd(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}function Gd(n){let e=new Sl({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});return e.toneMapping=li,e.toneMappingExposure=1,e.outputColorSpace=un,e.setClearColor(66055,1),e}var ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},i_=new ms(-1,1,1,-1,0,1),pu=class extends kt{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},a_=new pu,Zs=class{constructor(e){this._mesh=new ht(a_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,i_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var na=class extends xn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof it?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vs.clone(e.uniforms),this.material=new it({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zs(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var or=class extends xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},Al=class extends xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var El=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let s=e.getSize(new Be);this._width=s.width,this._height=s.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ot}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new na(ta),this.copyPass.material.blending=An,this.timer=new Va}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),s=!1;for(let i=0,a=this.passes.length;i<a;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),r.needsSwap){if(s){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}or!==void 0&&(r instanceof or?s=!0:r instanceof Al&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cl=class extends xn{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,s){let i=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var Wd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var sa=class n extends xn{constructor(e,t=1,s,i){super(),this.strength=t,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(a,r,{type:Ot,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Tt(a,r,{type:Ot,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Tt(a,r,{type:Ot,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}let l=Wd;this.highPassUniforms=vs.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new it({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Be(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vs.clone(ta.uniforms),this.blendMaterial=new it({uniforms:this.copyUniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,premultipliedAlpha:!0,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new ps,this._fsQuad=new Zs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Be(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],s=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(s*s))/s);let i=[],a=[];for(let r=1;r<e;r+=2){let l=t[r],o=r+1<e?t[r+1]:0,c=l+o;i.push((r*l+(r+1)*o)/c),a.push(c)}return new it({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}};sa.BlurDirectionX=new Be(1,0);sa.BlurDirectionY=new Be(0,1);var lr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Rl=class extends xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=vs.clone(lr.uniforms),this.material=new $i({name:lr.name,uniforms:this.uniforms,vertexShader:lr.vertexShader,fragmentShader:lr.fragmentShader}),this._fsQuad=new Zs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ga?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===li?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var cr=`
  float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0, n = 0.0; for (int i = 0; i < OCTAVES; i++){ s += a * noise3(p); n += a; p = p * 2.03 + 19.1; a *= 0.5; } return s / n; }
`;function r_(n){let e=new Float32Array(n*3),t=new Float32Array(n),s=new Float32Array(n*3),i=12345,a=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let c=0;c<n;c++){let h=a()*2-1,d=a()*Math.PI*2,u=Math.sqrt(1-h*h);e[c*3]=u*Math.cos(d)*9e3,e[c*3+1]=h*9e3,e[c*3+2]=u*Math.sin(d)*9e3;let p=a();t[c]=.9+2.6*p*p*p+(a()<.006?2.2:0);let v=a(),b=v<.12?[.7,.8,1]:v<.3?[1,.78,.55]:v<.55?[1,.93,.82]:[.93,.95,1],m=.85+.15*a();s[c*3]=b[0]*m,s[c*3+1]=b[1]*m,s[c*3+2]=b[2]*m}let r=new kt;r.setAttribute("position",new It(e,3)),r.setAttribute("aSize",new It(t,1)),r.setAttribute("aTint",new It(s,3));let l=new it({uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a, a); }`,blending:zn,depthWrite:!1,transparent:!0}),o=new Gi(r,l);return o.frustumCulled=!1,o.renderOrder=-3,o}var o_=`
  uniform vec3 uBand; uniform float uGain; varying vec3 vDir;
  ${cr}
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
  }`,fu=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,l_=`
  float worley(vec3 p){ vec3 i = floor(p), f = fract(p); float d = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 g = vec3(float(x), float(y), float(z));
      vec3 o = vec3(hash3(i + g), hash3(i + g + 17.13), hash3(i + g + 31.71));
      vec3 r = g + o - f; d = min(d, dot(r, r));
    }
    return sqrt(d); }
`,mu=`
  uniform vec3 uColor; uniform float uTime; uniform float uCut; uniform float uBright; uniform float uSpots; uniform float uCells; uniform float uConv;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${cr}
  #ifdef CELLS
  ${l_}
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
  }`,ys=8,c_=`
  uniform float uOuter[${ys}]; uniform vec3 uCol[${ys}]; uniform float uBurn[${ys}]; uniform int uN; uniform float uTime; uniform float uBright;
  varying vec3 vP;
  ${cr}
  void main(){
    float r = length(vP.xy);
    if (r > 1.0) discard;
    vec3 col = vec3(0.0); float edge = 1.0, outer = 1.0, inner = 0.0, burn = 0.0; int k = -1;
    for (int i = 0; i < ${ys}; i++) {
      if (i >= uN) break;
      if (r <= uOuter[i]) { k = i; col = uCol[i]; outer = uOuter[i]; burn = uBurn[i]; }
    }
    for (int i = 0; i < ${ys}; i++) { if (i == k + 1 && i < uN) inner = uOuter[i]; }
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
  }`,$d="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",qd=`
  uniform vec3 uColor; uniform float uStrength; uniform float uFall; uniform float uTime; uniform float uRays;
  varying vec2 vUv;
  void main(){
    vec2 p = (vUv - 0.5) * 2.0; float d = length(p);
    float a = exp(-max(d - 0.18, 0.0) * uFall) * smoothstep(1.0, 0.7, d);
    float ang = atan(p.y, p.x);
    a *= 1.0 + uRays * (0.35 * sin(ang * 7.0 + uTime * 0.2) * sin(ang * 3.0 - uTime * 0.13));
    gl_FragColor = vec4(uColor * a * uStrength, 1.0);
  }`,u_=`
  attribute vec3 aDir; attribute float aR; attribute vec3 aCol; attribute float aSize;
  uniform float uRadius; uniform float uPx; varying vec3 vCol;
  void main(){
    vec3 p = aDir * uRadius * aR;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vCol = aCol;
    gl_PointSize = clamp(aSize * uRadius * 0.2 * uPx / max(-mv.z, 0.1), 1.5, 14.0);
    gl_Position = projectionMatrix * mv;
  }`,h_=`
  uniform float uAlpha; varying vec3 vCol;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * uAlpha * 0.7; gl_FragColor = vec4(vCol * a, a); }`;function Zd(n,e){let t=e==="nebula"?777:4242,s=()=>(t=t*16807%2147483647)/2147483647,i=new Float32Array(n*3),a=new Float32Array(n),r=new Float32Array(n*3),l=new Float32Array(n),o=new z;for(let u=0;u<n;u++){let p=s()*2-1,v=s()*Math.PI*2,b=Math.sqrt(1-p*p);o.set(b*Math.cos(v),p,b*Math.sin(v));let m;if(e==="nebula"){m=(.75+.55*o.y*o.y)*(.92+.16*s()),s()<.35&&(m*=.55+.35*s());let A=Math.min(1,Math.max(0,(m-.4)/.9));r[u*3]=.35+.65*A,r[u*3+1]=.85-.55*A,r[u*3+2]=.8-.45*A,l[u]=.05+.08*s()}else{m=(.9+.12*(Math.sin(o.x*9+1.3)*Math.sin(o.y*7+.4)*Math.sin(o.z*8+2.1)))*(.94+.12*s());let A=s();r[u*3]=1,r[u*3+1]=.55+.4*A,r[u*3+2]=.3+.5*A*A,l[u]=.05+.1*s()}i[u*3]=o.x,i[u*3+1]=o.y,i[u*3+2]=o.z,a[u]=m}let c=new kt;c.setAttribute("position",new It(new Float32Array(n*3),3)),c.setAttribute("aDir",new It(i,3)),c.setAttribute("aR",new It(a,1)),c.setAttribute("aCol",new It(r,3)),c.setAttribute("aSize",new It(l,1));let h=new it({uniforms:{uRadius:{value:1},uAlpha:{value:0},uPx:{value:400}},vertexShader:u_,fragmentShader:h_,blending:zn,depthWrite:!1,transparent:!0}),d=new Gi(c,h);return d.frustumCulled=!1,d.visible=!1,d}var d_=`
  uniform float uStretch; varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vec3 p = position * vec3(1.0, uStretch, 1.0); vObj = position; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * (normal * vec3(1.0, 1.0 / uStretch, 1.0))); gl_Position = projectionMatrix * viewMatrix * w; }`,p_=`
  uniform vec3 uIn; uniform vec3 uOut; uniform float uAlpha; uniform float uTime; uniform float uSeed; uniform float uRing;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${cr}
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
  }`,f_=`
  uniform vec3 uColor; uniform float uBright; uniform float uTime; varying vec3 vN; varying vec3 vW; varying vec3 vObj;
  ${cr}
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    float n = fbm(vObj * 6.0 + vec3(uTime * 0.05, 0.0, 0.0));
    vec3 c = uColor * (0.5 + 0.5 * pow(mu, 0.5)) * (0.85 + 0.3 * n) * uBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,m_=`
  varying vec3 vN; varying vec3 vW;
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    vec3 c = mix(vec3(0.05, 0.10, 0.22), vec3(0.16, 0.32, 0.6), mu);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`,Xd="varying vec3 vN; varying vec3 vW; varying vec3 vObj; void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",g_=`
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
  }`,v_={uniforms:{tDiffuse:{value:null},uRes:{value:new Be(1,1)},uCenter:{value:new Be},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Yd(n){let e=new Hi,t=new en(40,16/10,.01,4e4),s=null,i=null,a=new z(-Math.SQRT1_2,-.3,-Math.SQRT1_2).normalize(),r=new z().crossVectors(a,new z(.25,1,0)).normalize(),l=new it({uniforms:{uBand:{value:r},uGain:{value:1}},defines:{OCTAVES:3},side:Zt,depthWrite:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:o_}),o=new ht(new Bn(12e3,48,24),l);o.renderOrder=-4,o.frustumCulled=!1,e.add(o);let c=new Kn;e.add(c);let h={uColor:{value:new Fe(1,1,1)},uTime:{value:0},uCut:{value:0},uBright:{value:1.15},uSpots:{value:1},uCells:{value:12},uConv:{value:1}},d=new it({uniforms:h,vertexShader:fu,fragmentShader:mu,defines:{OCTAVES:3}}),u=new ht(new Bn(1,96,64),d);c.add(u);let p={uOuter:{value:new Array(ys).fill(0)},uCol:{value:Array.from({length:ys},()=>new Fe)},uBurn:{value:new Array(ys).fill(0)},uN:{value:0},uTime:{value:0},uBright:{value:1}},v=new it({uniforms:p,side:yn,defines:{OCTAVES:2},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:c_}),b=new ka(1,96,-Math.PI/2,Math.PI),m=new ht(b,v);m.rotation.y=-Math.PI/2;let f=new ht(b,v),A=new Kn;A.add(m,f),A.visible=!1,c.add(A);let C=q=>{let Y=new it({uniforms:{uColor:{value:new Fe},uStrength:{value:0},uFall:{value:q},uTime:{value:0},uRays:{value:0}},vertexShader:$d,fragmentShader:qd,blending:zn,transparent:!0,depthWrite:!1}),ae=new ht(new fs(1,1),Y);return ae.renderOrder=2,ae.visible=!1,e.add(ae),ae},y=[C(5.5),C(2.2)],x=new it({uniforms:{...h,uCut:{value:0}},vertexShader:fu,fragmentShader:mu,defines:{OCTAVES:3}}),M=new ht(new Bn(1,64,40),x);M.visible=!1,e.add(M);let S=C(5.5),g={uColor:{value:new Fe(1,1,1)},uTime:h.uTime,uCut:{value:0},uBright:{value:1.1},uSpots:{value:.5},uCells:{value:12},uConv:{value:1}},w=new it({uniforms:g,vertexShader:fu,fragmentShader:mu,defines:{OCTAVES:2}}),R=new ht(new Bn(1,32,20),w);R.visible=!1,e.add(R);let I=C(5.5),P=new z,O=new z,L=null;function B(q,Y,ae,xe){O.copy(Y).sub(t.position);let ue=O.length(),re=Math.min(ae,ue*.5);O.normalize().multiplyScalar(re).add(Y),Nt(q,ae*xe*((ue+re)/ue),O)}let j=null,K=null,N=(q,Y,ae,xe,ue)=>{let re=new it({uniforms:{uIn:{value:new Fe(...q)},uOut:{value:new Fe(...Y)},uAlpha:{value:0},uTime:{value:0},uSeed:{value:xe},uStretch:{value:ae},uRing:{value:ue}},vertexShader:d_,fragmentShader:p_,defines:{OCTAVES:3},blending:zn,transparent:!0,depthWrite:!1,side:yn}),Te=new ht(new Bn(1,64,48),re);return Te.visible=!1,Te.renderOrder=3,e.add(Te),Te},F=N([.2,.75,.7],[.95,.25,.3],1.3,3,1),$=N([1,.85,.55],[1,.35,.12],1,11,0),H=[new Fe(.85,.92,1),new Fe(1,.75,.45)],se=[new Fe(1,.55,.25),new Fe(.85,.18,.1)],le={uColor:{value:new Fe(.85,.9,1)},uBright:{value:2.2},uTime:{value:0}},Ee=new it({uniforms:le,vertexShader:Xd,fragmentShader:f_,defines:{OCTAVES:2}}),Ae=new ht(new Bn(1,48,32),Ee);Ae.visible=!1,e.add(Ae);let We=new ht(new fs(1,1),new it({uniforms:{uColor:{value:new Fe(.7,.8,1)},uStrength:{value:.8},uFall:{value:4.5},uTime:{value:0},uRays:{value:0}},vertexShader:$d,fragmentShader:qd,blending:zn,transparent:!0,depthWrite:!1}));We.visible=!1,We.renderOrder=2,e.add(We);let G=new ht(new Bn(1,48,32),new it({vertexShader:Xd,fragmentShader:m_}));G.visible=!1,e.add(G);let te=new ht(new Oa(1,1.03,96),new ps({color:9416920,transparent:!0,depthWrite:!1,toneMapped:!1}));te.visible=!1,e.add(te);let me=null,ke=new it({uniforms:{tScene:{value:null},uRes:{value:new Be(1,1)},uCenter:{value:new Be},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:g_,depthTest:!1,depthWrite:!1}),Me=new Hi,Xe=new ht(new fs(2,2),ke);Xe.frustumCulled=!1,Me.add(Xe);let Et=new ms(-1,1,1,-1,0,1),ze=null,Qe=null,rt=null,qe={w:1,h:1,pr:1};function ft(){ze&&(ze.dispose(),ze=null),s.bloom&&(ze=new El(n),ze.addPass(new Cl(e,t)),rt=new na(v_),rt.enabled=!1,ze.addPass(rt),Qe=new sa(new Be(qe.w*s.bloom.res,qe.h*s.bloom.res),s.bloom.strength,s.bloom.radius,s.bloom.threshold),ze.addPass(Qe),ze.addPass(new Rl),Ct(qe.w,qe.h,qe.pr))}function Ct(q,Y,ae){qe={w:q,h:Y,pr:ae},ze&&(ze.setPixelRatio(ae),ze.setSize(q,Y),Qe.resolution.set(q*ae*s.bloom.res,Y*ae*s.bloom.res))}let Ie={kmPerUnit:1,starRadius:1,starVisible:!0,cut:0,layers:[],temp:5772,bright:1,glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0},tt=new z,St=new z;function k(q){s=q,i&&(e.remove(i),i.geometry.dispose(),i.material.dispose()),i=r_(s.stars),e.add(i),l.defines={OCTAVES:Math.min(4,s.surface)},s.surface<=1&&(l.defines.SKY_PLAIN=1),l.needsUpdate=!0,v.defines={OCTAVES:s.surface<=1?1:2},v.needsUpdate=!0,d.defines={OCTAVES:s.surface},s.spots&&(d.defines.SPOTS=1),s.cells&&(d.defines.CELLS=1),d.needsUpdate=!0,x.defines={...d.defines},x.needsUpdate=!0,w.defines={OCTAVES:Math.min(2,s.surface)},s.spots&&(w.defines.SPOTS=1),w.needsUpdate=!0;for(let Y of[j,K])Y&&(e.remove(Y),Y.geometry.dispose(),Y.material.dispose());j=Zd(s.particles,"nebula"),e.add(j);for(let Y of[F,$,Ae])Y.material.defines={OCTAVES:Math.max(2,Math.min(4,s.surface-1))},s.surface<=1&&(Y.material.defines.NO_RIDGE=1),Y.material.needsUpdate=!0;K=Zd(s.particles,"sn"),e.add(K),me&&(me.dispose(),me=null),ft()}function Nt(q,Y,ae){ae?q.position.copy(ae):q.position.set(0,0,0),q.quaternion.copy(t.quaternion),q.scale.set(Y,Y,Y)}function lt(q,Y,ae){Object.assign(Ie,ae);let xe=Ie.kmPerUnit,ue=Ie.starRadius/xe,re=ae.layout||null;L=re,P.set(1,0,0).applyQuaternion(t.quaternion),c.position.copy(P).multiplyScalar(re?re.main:0),c.visible=Ie.starVisible&&ue>1e-4,c.scale.setScalar(Math.max(ue,1e-4)),h.uTime.value=Y,h.uCut.value=Ie.cut>.5?1:0,h.uBright.value=(s.bloom?1:1.12)*Ie.bright,h.uSpots.value=Math.max(0,Math.min(1,(6500-(Ie.temp||6e3))/1500)),h.uConv.value=Math.max(.15,Math.min(1,(12e3-(Ie.temp||6e3))/6e3)),h.uCells.value=Ie.cellScale||12,A.visible=Ie.cut>.5&&c.visible,p.uTime.value=Y,p.uBright.value=Math.max(.4,Ie.bright);let Te=Ie.layers.slice(0,ys);p.uN.value=Te.length,Te.forEach((ce,ye)=>{p.uOuter.value[ye]=ce.outer,p.uCol.value[ye].setRGB(ce.color[0],ce.color[1],ce.color[2]),p.uBurn.value[ye]=ce.role==="core"||ce.role==="shell"?1:0});let Pe=Ie.rgb||[1,1,1];h.uColor.value.setRGB(Pe[0],Pe[1],Pe[2]);let Oe=Ie.glow*(c.visible?1:0);if(y.forEach((ce,ye)=>{let nt=Oe>.01&&ye<s.glow;if(ce.visible=nt,!nt)return;B(ce,c.position,ue,ye?5.2:2.7);let st=ce.material.uniforms;st.uColor.value.setRGB(Pe[0],Pe[1],Pe[2]),st.uStrength.value=Oe*(s.bloom?ye?.07:.45:ye?.3:.8)*Ie.bright,st.uTime.value=Y,st.uRays.value=s.rays?.55:0}),M.visible=!!(re&&re.twin!==null)&&c.visible,S.visible=M.visible&&s.glow>1,M.visible){M.position.copy(P).multiplyScalar(re.twin),M.scale.setScalar(Math.max(ue,1e-4)),M.quaternion.copy(c.quaternion),B(S,M.position,ue,2.7);let ce=S.material.uniforms;ce.uColor.value.setRGB(Pe[0],Pe[1],Pe[2]),ce.uStrength.value=Oe*(s.bloom?.45:.8)*Ie.bright,ce.uTime.value=Y,ce.uRays.value=s.rays?.55:0}let D=re&&re.sun!==null?re.sunR:0;if(R.visible=!!(re&&re.sun!==null&&re.sunDraw)&&c.visible,I.visible=R.visible&&s.glow>1,R.visible){R.position.copy(P).multiplyScalar(re.sun),R.scale.setScalar(Math.max(D,1e-5)),g.uColor.value.setRGB(re.sunRgb[0],re.sunRgb[1],re.sunRgb[2]),g.uBright.value=s.bloom?1:1.12,B(I,R.position,D,2.7);let ce=I.material.uniforms;ce.uColor.value.setRGB(re.sunRgb[0],re.sunRgb[1],re.sunRgb[2]),ce.uStrength.value=s.bloom?.45:.8,ce.uTime.value=Y,ce.uRays.value=0}let de=n.domElement.height/(2*Math.tan(Wn.degToRad(t.fov/2))),ne=Math.max(0,Math.min(1,Ie.snHeat===void 0?.5:Ie.snHeat));$.material.uniforms.uIn.value.copy(se[0]).lerp(H[0],ne),$.material.uniforms.uOut.value.copy(se[1]).lerp(H[1],ne);for(let[ce,ye,nt]of[[F,Ie.nebula,Ie.nebulaAlpha],[$,Ie.sn,Ie.snAlpha]])ce.visible=nt>.005,ce.scale.setScalar(Math.max(ye,1e-4)*.97),ce.material.uniforms.uAlpha.value=nt*(ce===F?s.bloom?.42:.75:s.bloom?.55:.7),ce.material.uniforms.uTime.value=Y;for(let[ce,ye,nt]of[[j,Ie.nebula,Ie.nebulaAlpha],[K,Ie.sn,Ie.snAlpha]])ce.visible=nt>.005,ce.material.uniforms.uRadius.value=ye,ce.material.uniforms.uAlpha.value=nt*(ce===j?.45:.8),ce.material.uniforms.uPx.value=de;let pe=Ie.remnantRadius/xe;Ae.visible=!!Ie.remnant&&Ie.remnantAlpha>.01,Ae.scale.setScalar(Math.max(pe,1e-5)),le.uBright.value=(Ie.remnant==="ns"?1.5:1.35)*Ie.remnantAlpha,Ie.remnant==="ns"?le.uColor.value.setRGB(.5,.66,1):le.uColor.value.setRGB(.88,.93,1),le.uTime.value=Y;let ve=7/(n.domElement.height/(2*Math.tan(Wn.degToRad(t.fov/2))*t.position.length())),ie=!!Ie.remnant&&Ie.remnantPoint;if(We.visible=Ae.visible||ie,We.visible&&(Nt(We,Math.max(pe*4,ve*n.getPixelRatio()*6)),We.material.uniforms.uStrength.value=.8*Math.max(Ie.remnantAlpha,ie?1:0)),G.visible=Ie.earth,te.visible=Ie.earth,Ie.earth){let ce=Ie.earthRadius/xe,ye=Ie.earthOffset/xe;G.scale.setScalar(ce),G.position.set(0,0,0),St.set(1,0,0).applyQuaternion(t.quaternion),G.position.copy(St).multiplyScalar(ye),Nt(te,ce*1.04,G.position)}i&&(i.material.uniforms.uScale.value=n.getPixelRatio()),l.uniforms.uGain.value+=((Ie.bh?4:1)-l.uniforms.uGain.value)*Math.min(1,q*2)}function E(q){let Y=t.position.length();return q/2/(Math.tan(Wn.degToRad(t.fov/2))*Y)}function _(q,Y,ae){return tt.copy(q).project(t),tt.z>-1&&tt.z<1?{x:(tt.x*.5+.5)*Y,y:(-tt.y*.5+.5)*ae}:null}function V(q,Y,ae,xe=new z){let ue=Ie.starRadius/Ie.kmPerUnit,re=(Y+ae)/2*ue,Te=Wn.degToRad(62-q*19);return xe.set(re*Math.cos(Te),re*Math.sin(Te),0).add(c.position)}let J=(q=new z)=>q.copy(c.position),ee=(q=new z)=>q.copy(M.position),he=(q=new z)=>q.copy(P).multiplyScalar(L&&L.sun!==null?L.sun:0);function ge(){if(ze){if(rt.enabled=!!Ie.bh,Ie.bh){let D=qe.w*qe.pr,de=qe.h*qe.pr;tt.set(0,0,0).project(t);let ne=de/2/(Math.tan(Wn.degToRad(t.fov/2))*t.position.length()),pe=Ie.bhRadius/Ie.kmPerUnit*ne,ve=rt.uniforms;ve.uRes.value.set(D,de),ve.uCenter.value.set((tt.x*.5+.5)*D,(tt.y*.5+.5)*de),ve.uDisc.value=pe,ve.uThetaE.value=pe*1.7,ve.uTaps.value=s.lens.taps}ze.render();return}if(!Ie.bh){n.setRenderTarget(null),n.render(e,t);return}let q=n.getDrawingBufferSize(new Be),Y=s.lens.res,ae=Math.max(2,Math.round(q.x*Y)),xe=Math.max(2,Math.round(q.y*Y));(!me||me.width!==ae||me.height!==xe)&&(me&&me.dispose(),me=new Tt(ae,xe,{type:Ot,depthBuffer:!0})),n.setRenderTarget(me),n.render(e,t),n.setRenderTarget(null),tt.set(0,0,0).project(t);let ue=(tt.x*.5+.5)*ae,re=(tt.y*.5+.5)*xe,Te=xe/2/(Math.tan(Wn.degToRad(t.fov/2))*t.position.length()),Pe=Ie.bhRadius/Ie.kmPerUnit*Te,Oe=ke.uniforms;Oe.tScene.value=me.texture,Oe.uRes.value.set(ae,xe),Oe.uCenter.value.set(ue,re),Oe.uDisc.value=Pe,Oe.uThetaE.value=Pe*1.7,Oe.uTaps.value=s.lens.taps,n.render(Me,Et)}return{scene:e,camera:t,setTier:k,update:lt,render:ge,resize:Ct,pixelsPerUnit:E,project:_,layerAnchor:V,starCenter:J,twinCenter:ee,sunCenter:he,get tier(){return s}}}var Jd={_about:{what:"The stars of the tool. Every duration and temperature carries its own source and status. The first build had three stars (1, 15 and 25 solar masses); the 5 solar mass star was added later, and on 30 November 2026 a 60 solar mass star took over the black-hole ending, so the 25 solar mass star now ends as a neutron star, as OpenStax Astronomy 2e gives for 10 to 40 solar masses. The 5 and 25 solar mass stars are optional: the completion code needs the 1, 15 and 60 solar mass stars.",added:"radius and surface_temperature of each stage were added during the first build (status to-verify); see REVIEW.md.",optional:'A star with "optional": true can be run like any other but is not needed for the completion code. Remove the flag to make it required.',checked:"Source check of 2026-11-30: a value marked sourced or calculated was checked against the source named in its own source field; a value still marked to-verify carries a note where a search found something but not enough. REVIEW.md, section 1, lists them."},stars:[{id:"m1",label:"1 solar mass",mass_solar:1,like:"a star like the Sun",origin_category:"lowmass",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["pp1","pp2","pp3","ppnet"],core_temperature:{value:15e6,unit:"K",source:"NASA, Sun facts (science.nasa.gov/sun/facts): the core is about 15 million degrees Celsius; OpenStax Astronomy 2e, Table 22.2: core temperature 15,000,000 K; checked 2026-11-30",status:"sourced"},duration:{value:1e10,unit:"years",source:"OpenStax Astronomy 2e, section 22.1: a star of 1 solar mass remains on the main sequence for roughly 10 billion years; NASA, Sun facts: formed 4.6 billion years ago, a little less than halfway through its life; checked 2026-11-30",status:"sourced"},radius:{value:1,unit:"solar radii",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674): radius 6.957 \xD7 10^8 m, effective temperature 5772 K; checked 2026-11-30",status:"sourced"},surface_temperature:{value:5772,unit:"K",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674): radius 6.957 \xD7 10^8 m, effective temperature 5772 K; checked 2026-11-30",status:"sourced"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:1e8,unit:"K",source:"OpenStax Astronomy 2e, section 22.4: helium fusion begins once the core reaches a temperature of 100 million K; checked 2026-11-30",status:"sourced"},duration:{value:1e8,unit:"years",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30",status:"sourced"},note:"The star never gets hot enough to burn carbon.",radius:{value:10,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30",status:"sourced"},surface_temperature:{value:4800,unit:"K",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30. The earlier figure was 4700 K.",status:"sourced"}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.6,unit:"solar masses",source:"typical textbook figure, unchecked",status:"to-verify",note:"Checked 2026-11-30: no source giving 0.6 solar masses was found among the sources consulted."},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m5",label:"5 solar masses",mass_solar:5,like:"a blue-white star",origin_category:"lowmass",optional:!0,stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:27e6,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},duration:{value:1e8,unit:"years",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},radius:{value:3,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},surface_temperature:{value:16e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:13e7,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},duration:{value:2e7,unit:"years",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},note:"Like the Sun, this star never gets hot enough to burn carbon.",radius:{value:40,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."},surface_temperature:{value:5e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3."}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.9,unit:"solar masses",source:"typical value for the white dwarf left by a star of about 5 solar masses, as remembered during the build; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source found yet for the white dwarf mass left by a star of 5 solar masses."},remnant_radius:{value:6e3,unit:"km",source:"estimated during the build from the Nauenberg (1972) approximation to the white dwarf mass-radius relation, as remembered; to be checked against a table of white dwarf radii",status:"to-verify",note:"Checked 2026-11-30: OpenStax Astronomy 2e (section 23.1) confirms that a heavier white dwarf is smaller, but gives radii only in a graph."},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m15",label:"15 solar masses",mass_solar:15,like:"a blue giant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:35e6,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:11e6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:6,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 4.6 solar radii and a surface temperature of 32,600 K for this stage."},surface_temperature:{value:3e4,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: OpenStax Astronomy 2e, Table 22.1 gives 29,200 K for a B0 main-sequence star of 16 solar masses. Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 4.6 solar radii and a surface temperature of 32,600 K for this stage."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:18e7,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:2e6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:500,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 32 solar radii and a surface temperature of 15,900 K for this stage."},surface_temperature:{value:4e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 32 solar radii and a surface temperature of 15,900 K for this stage."}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:81e7,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30. The earlier figure was 830 million K.",status:"sourced"},duration:{value:2e3,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:16e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:.7,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:19e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:2.6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:33e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:18,unit:"days",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261): acceptable remnant neutron-star masses are about 1.4 solar masses; NICER measured 1.34 and 1.44 solar masses for PSR J0030+0451 (arXiv:1912.05702, 1912.05705); checked 2026-11-30",status:"sourced"},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses end in a supernova explosion that leaves a neutron star; checked 2026-11-30"}},{id:"m25",label:"25 solar masses",mass_solar:25,like:"a blue supergiant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (5 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:7e6,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:8,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage."},surface_temperature:{value:37e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (20 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:5e5,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage."},surface_temperature:{value:3800,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage."}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (80 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:600,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (150 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:1,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (200 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:6,unit:"months",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (350 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:1,unit:"days",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"the typical neutron star mass: Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261), about 1.4 solar masses; checked 2026-11-30",status:"to-verify",note:"A typical figure, as for the 15 solar mass star; a 25 solar mass star may leave a somewhat heavier neutron star."},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses end in a supernova explosion that leaves a neutron star; checked 2026-11-30",note:"Changed on 30 November 2026 from a black hole (a placeholder of 5 solar masses), so the tool agrees with the textbook; the black hole now comes from the 60 solar mass star."},optional:!0},{id:"m60",label:"60 solar masses",mass_solar:60,like:"a very massive blue star",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:382e4,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:9.7,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 4.69, log L/L_sun = 5.69 at the start of hydrogen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:49e3,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 4.69 at the start of hydrogen burning; checked 2026-11-30",status:"sourced"},note:"Near the end of this stage the star swells to about 450 solar radii and cools to about 8,100 K, and strong winds carry off much of its mass.",note_source:"Calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 3.91 and log L/L_sun = 5.90 at the end of hydrogen burning, mass 41.5 solar masses left of 60."},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:352e3,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:.86,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.23, log L/L_sun = 5.74 at the end of helium burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:17e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.23 at the end of helium burning; checked 2026-11-30",status:"sourced"},envelope:"He",remark:"The winds have now blown away all of the star's hydrogen. What is left is a Wolf-Rayet star: a small, very hot star made mostly of helium.",remark_source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: at the end of helium burning the hydrogen-rich envelope is gone (bare helium core, 17.0 solar masses left)."},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:180,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:.61,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.33, log L/L_sun = 5.84 at the end of carbon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:21e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.33 at the end of carbon burning; checked 2026-11-30",status:"sourced"},envelope:"He",note:"The star is now smaller than the Sun, yet it shines about 700,000 times as brightly.",note_source:"Calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log L/L_sun = 5.84 at the end of carbon burning."},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:39,unit:"days",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 0.106 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of neon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of neon burning; checked 2026-11-30",status:"sourced"},envelope:"He"},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:35,unit:"days",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 0.095 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of oxygen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of oxygen burning; checked 2026-11-30",status:"sourced"},envelope:"He"},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify"},duration:{value:6.4,unit:"hours",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 7.32 \xD7 10^-4 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of silicon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of silicon burning; checked 2026-11-30",status:"sourced"},envelope:"He"}],ending:{event:"core-collapse supernova",remnant:"black hole",remnant_mass:{value:17,unit:"solar masses",source:"the star's whole final mass, 17.0 solar masses, in Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"to-verify",note:"An upper limit: Limongi and Chieffi assume stars above 25 solar masses collapse whole into a black hole. If the star explodes, as the tool shows, the black hole is lighter. The reviewer sets this."},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of more than 40 solar masses end in a supernova explosion that leaves a black hole; checked 2026-11-30",note:"Models differ: Limongi and Chieffi 2018 (arXiv:1805.09640) assume that stars above 25 solar masses collapse whole into a black hole, without a supernova."}}]};var Il={_about:{what:"Every nuclear equation the tool shows. Terms with 's' are nuclides (symbol, mass number A, atomic number Z, coefficient n); terms with 'p' are particles. 'blank' names the term and the part hidden for the student in the nuclear-equation modes.",particles:{positron:{A:0,Z:1},electron:{A:0,Z:-1},neutrino:{A:0,Z:0},antineutrino:{A:0,Z:0},gamma:{A:0,Z:0}}},reactions:[{id:"pp1",stage:"hydrogen-pp",kind:"fusion",label:"Two protons fuse; one becomes a neutron by positron emission",lhs:[{s:"H",A:1,Z:1,n:2}],rhs:[{s:"H",A:2,Z:1,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:1.442,q_kJ_per_mol:1392e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"pp2",stage:"hydrogen-pp",kind:"fusion",label:"Deuterium captures a proton",lhs:[{s:"H",A:2,Z:1,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"He",A:3,Z:2,n:1},{p:"gamma",n:1}],q_MeV:5.493,q_kJ_per_mol:53e7,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"pp3",stage:"hydrogen-pp",kind:"fusion",label:"Two helium-3 nuclei make helium-4 and return two protons",lhs:[{s:"He",A:3,Z:2,n:2}],rhs:[{s:"He",A:4,Z:2,n:1},{s:"H",A:1,Z:1,n:2}],q_MeV:12.86,q_kJ_per_mol:1241e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"ppnet",stage:"hydrogen-pp",kind:"net",label:"Net result of hydrogen burning",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to 2 x pp1 + 2 x pp2 + pp3. The check script confirms the sum."},{id:"cno1",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-12 captures a proton",lhs:[{s:"C",A:12,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:13,Z:7,n:1},{p:"gamma",n:1}],q_MeV:1.943,q_kJ_per_mol:1875e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno2",stage:"hydrogen-cno",kind:"decay",label:"Nitrogen-13 decays by positron emission",lhs:[{s:"N",A:13,Z:7,n:1}],rhs:[{s:"C",A:13,Z:6,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.22,q_kJ_per_mol:2142e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno3",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-13 captures a proton",lhs:[{s:"C",A:13,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:14,Z:7,n:1},{p:"gamma",n:1}],q_MeV:7.551,q_kJ_per_mol:7285e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"cno4",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-14 captures a proton (the slowest step)",lhs:[{s:"N",A:14,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"O",A:15,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.297,q_kJ_per_mol:704e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno5",stage:"hydrogen-cno",kind:"decay",label:"Oxygen-15 decays by positron emission",lhs:[{s:"O",A:15,Z:8,n:1}],rhs:[{s:"N",A:15,Z:7,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.754,q_kJ_per_mol:2657e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno6",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-15 captures a proton and releases helium-4; carbon-12 is returned",lhs:[{s:"N",A:15,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.965,q_kJ_per_mol:4791e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:1,hide:"symbol"}},{id:"cnonet",stage:"hydrogen-cno",kind:"net",label:"Net result of the CNO cycle: carbon is a catalyst",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to the sum of cno1 to cno6. The check script confirms the sum."},{id:"he1",stage:"helium",kind:"fusion",label:"Two helium-4 nuclei form beryllium-8, which is unstable",lhs:[{s:"He",A:4,Z:2,n:2}],rhs:[{s:"Be",A:8,Z:4,n:1}],q_MeV:-.092,q_kJ_per_mol:-8861e3,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Slightly endothermic: beryllium-8 falls apart again unless a third helium-4 arrives first."},{id:"he2",stage:"helium",kind:"fusion",label:"Beryllium-8 captures a third helium-4",lhs:[{s:"Be",A:8,Z:4,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.367,q_kJ_per_mol:7108e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"henet",stage:"helium",kind:"net",label:"Net result: the triple-alpha process",lhs:[{s:"He",A:4,Z:2,n:3}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.275,q_kJ_per_mol:7019e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to he1 + he2."},{id:"he3",stage:"helium",kind:"fusion",label:"Carbon-12 captures helium-4",lhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.162,q_kJ_per_mol:691e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c1",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make neon-20 and helium-4",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.617,q_kJ_per_mol:4455e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c2",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make sodium-23 and a proton",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Na",A:23,Z:11,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:2.241,q_kJ_per_mol:2162e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"c3",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make magnesium-23 and a neutron",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Mg",A:23,Z:12,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:-2.598,q_kJ_per_mol:-2506e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic branch; optional in the tool."},{id:"ne1",stage:"neon",kind:"photodisintegration",label:"A gamma ray breaks neon-20 into oxygen-16 and helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{p:"gamma",n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:-4.73,q_kJ_per_mol:-4564e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Endothermic. The helium-4 released is captured by another neon-20 (ne2), and the pair together release energy."},{id:"ne2",stage:"neon",kind:"fusion",label:"Neon-20 captures helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Mg",A:24,Z:12,n:1},{p:"gamma",n:1}],q_MeV:9.317,q_kJ_per_mol:8989e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o1",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make silicon-28 and helium-4",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:9.594,q_kJ_per_mol:9257e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"o2",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make phosphorus-31 and a proton",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"P",A:31,Z:15,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:7.678,q_kJ_per_mol:7408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o3",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make sulfur-31 and a neutron",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"S",A:31,Z:16,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:1.497,q_kJ_per_mol:1445e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si1",stage:"silicon",kind:"fusion",label:"Silicon-28 captures helium-4",lhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"S",A:32,Z:16,n:1},{p:"gamma",n:1}],q_MeV:6.948,q_kJ_per_mol:6703e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Simplification: real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The ladder shows the net climb to nickel-56."},{id:"si2",stage:"silicon",kind:"fusion",label:"Sulfur-32 captures helium-4",lhs:[{s:"S",A:32,Z:16,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ar",A:36,Z:18,n:1},{p:"gamma",n:1}],q_MeV:6.641,q_kJ_per_mol:6408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si3",stage:"silicon",kind:"fusion",label:"Argon-36 captures helium-4",lhs:[{s:"Ar",A:36,Z:18,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ca",A:40,Z:20,n:1},{p:"gamma",n:1}],q_MeV:7.04,q_kJ_per_mol:6792e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si4",stage:"silicon",kind:"fusion",label:"Calcium-40 captures helium-4",lhs:[{s:"Ca",A:40,Z:20,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ti",A:44,Z:22,n:1},{p:"gamma",n:1}],q_MeV:5.127,q_kJ_per_mol:4947e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"si5",stage:"silicon",kind:"fusion",label:"Titanium-44 captures helium-4",lhs:[{s:"Ti",A:44,Z:22,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Cr",A:48,Z:24,n:1},{p:"gamma",n:1}],q_MeV:7.698,q_kJ_per_mol:7427e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si6",stage:"silicon",kind:"fusion",label:"Chromium-48 captures helium-4",lhs:[{s:"Cr",A:48,Z:24,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Fe",A:52,Z:26,n:1},{p:"gamma",n:1}],q_MeV:7.935,q_kJ_per_mol:7656e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si7",stage:"silicon",kind:"fusion",label:"Iron-52 captures helium-4",lhs:[{s:"Fe",A:52,Z:26,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ni",A:56,Z:28,n:1},{p:"gamma",n:1}],q_MeV:8,q_kJ_per_mol:7719e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"ec1",stage:"collapse",kind:"electron-capture",label:"Electrons are forced into protons, making neutrons",lhs:[{s:"H",A:1,Z:1,n:1},{p:"electron",n:1}],rhs:[{s:"n",A:1,Z:0,n:1},{p:"neutrino",n:1}],q_MeV:-.782,q_kJ_per_mol:-7549e4,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic for free protons; in the collapsing core the electrons have the energy to do it."},{id:"d1",stage:"supernova",kind:"decay",label:"Nickel-56 decays to cobalt-56 by electron capture",lhs:[{s:"Ni",A:56,Z:28,n:1},{p:"electron",n:1}],rhs:[{s:"Co",A:56,Z:27,n:1},{p:"neutrino",n:1}],q_MeV:2.133,q_kJ_per_mol:2058e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Electron capture is the main channel. The atomic-number bookkeeping is the same as for positron emission. Reviewer to decide which form the tool shows."},{id:"d2",stage:"supernova",kind:"decay",label:"Cobalt-56 decays to iron-56",lhs:[{s:"Co",A:56,Z:27,n:1},{p:"electron",n:1}],rhs:[{s:"Fe",A:56,Z:26,n:1},{p:"neutrino",n:1}],q_MeV:4.567,q_kJ_per_mol:4406e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Mostly electron capture, with a positron-emission branch."},{id:"n1",stage:"beyond-iron",kind:"neutron-capture",label:"Iron-58 captures a neutron",lhs:[{s:"Fe",A:58,Z:26,n:1},{s:"n",A:1,Z:0,n:1}],rhs:[{s:"Fe",A:59,Z:26,n:1},{p:"gamma",n:1}],q_MeV:6.581,q_kJ_per_mol:635e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"n2",stage:"beyond-iron",kind:"decay",label:"Iron-59 decays by beta emission to cobalt-59",lhs:[{s:"Fe",A:59,Z:26,n:1}],rhs:[{s:"Co",A:59,Z:27,n:1},{p:"electron",n:1},{p:"antineutrino",n:1}],q_MeV:1.565,q_kJ_per_mol:151e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}}]};var Kd={_about:{what:"Atomic masses in unified atomic mass units (u). Atomic, not nuclear: electrons are included.",source:"periodictable Python package v2.1.0 (NIST isotope mass data)",status:"sourced",u_to_MeV:931.49410372,u_to_MeV_note:"CODATA 2022 (NIST), checked 2026-11-30; was 931.49410242 (CODATA 2018)."},"H-1":{symbol:"H",A:1,Z:1,mass_u:1.0078250319},"H-2":{symbol:"H",A:2,Z:1,mass_u:2.01410177784},"He-3":{symbol:"He",A:3,Z:2,mass_u:3.01602932197},"He-4":{symbol:"He",A:4,Z:2,mass_u:4.00260325413},"Be-8":{symbol:"Be",A:8,Z:4,mass_u:8.0053051},"C-12":{symbol:"C",A:12,Z:6,mass_u:12},"C-13":{symbol:"C",A:13,Z:6,mass_u:13.00335483534},"N-13":{symbol:"N",A:13,Z:7,mass_u:13.00573861},"N-14":{symbol:"N",A:14,Z:7,mass_u:14.00307400425},"N-15":{symbol:"N",A:15,Z:7,mass_u:15.0001088983},"O-15":{symbol:"O",A:15,Z:8,mass_u:15.0030656},"O-16":{symbol:"O",A:16,Z:8,mass_u:15.9949146193},"Ne-20":{symbol:"Ne",A:20,Z:10,mass_u:19.9924401753},"Na-23":{symbol:"Na",A:23,Z:11,mass_u:22.989769282},"Mg-23":{symbol:"Mg",A:23,Z:12,mass_u:22.99412377},"Mg-24":{symbol:"Mg",A:24,Z:12,mass_u:23.985041689},"Si-28":{symbol:"Si",A:28,Z:14,mass_u:27.9769265344},"P-31":{symbol:"P",A:31,Z:15,mass_u:30.9737619977},"S-31":{symbol:"S",A:31,Z:16,mass_u:30.979557},"S-32":{symbol:"S",A:32,Z:16,mass_u:31.9720711735},"Ar-36":{symbol:"Ar",A:36,Z:18,mass_u:35.967545106},"Ca-40":{symbol:"Ca",A:40,Z:20,mass_u:39.962590851},"Ti-44":{symbol:"Ti",A:44,Z:22,mass_u:43.9596899},"Cr-48":{symbol:"Cr",A:48,Z:24,mass_u:47.954029},"Fe-52":{symbol:"Fe",A:52,Z:26,mass_u:51.94811336},"Ni-56":{symbol:"Ni",A:56,Z:28,mass_u:55.9421278},"Co-56":{symbol:"Co",A:56,Z:27,mass_u:55.939838},"Fe-56":{symbol:"Fe",A:56,Z:26,mass_u:55.93493554},"Fe-58":{symbol:"Fe",A:58,Z:26,mass_u:57.9332736},"Fe-59":{symbol:"Fe",A:59,Z:26,mass_u:58.9348735},"Co-59":{symbol:"Co",A:59,Z:27,mass_u:58.9331935},n:{symbol:"n",A:1,Z:0,mass_u:1.00866491606}};var gu={constants:{speed_of_light:{value:299792458,unit:"m/s",source:"SI definition (exact)",status:"sourced"},gravitational_constant:{value:66743e-15,unit:"m^3 kg^-1 s^-2",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (unchanged from CODATA 2018)",status:"sourced"},solar_mass:{value:198841e25,unit:"kg",source:"IAU 2015 Resolution B3 nominal (GM)_sun = 1.3271244 \xD7 10^20 m^3 s^-2 (arXiv:1510.07674) divided by CODATA 2022 G = 6.67430 \xD7 10^-11 m^3 kg^-1 s^-2, checked 2026-11-30. The earlier value, 1.98847 \xD7 10^30 kg, used the older CODATA 2014 G.",status:"calculated"},solar_radius:{value:695700,unit:"km",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674), checked 2026-11-30: 6.957 \xD7 10^8 m",status:"sourced"},sun_surface_temperature:{value:5772,unit:"K",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674), checked 2026-11-30: effective temperature 5772 K; added during the build",status:"sourced"},earth_radius:{value:6371,unit:"km",source:"NASA Earth Fact Sheet, volumetric mean radius 6371.000 km (nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html), checked 2026-11-30",status:"sourced"},avogadro:{value:602214076e15,unit:"1/mol",source:"SI definition (exact)",status:"sourced"},MeV_to_J:{value:1602176634e-22,unit:"J/MeV",source:"SI definition (exact)",status:"sourced"},u_to_MeV:{value:931.49410372,unit:"MeV/u",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (atomic mass constant energy equivalent in MeV; CODATA 2018 gave 931.49410242)",status:"sourced"},keV_to_K:{value:116e5,unit:"K/keV",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},wien_constant:{value:.002897771955,unit:"m K",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact)",status:"sourced"},hydrogen_fusion_energy:{value:26.73,unit:"MeV per helium-4 nucleus formed",source:"University of Maryland ASTR 406 lecture 6; the check script recomputes it from masses",status:"sourced"},hydrogen_fusion_per_mol_he:{value:2579e6,unit:"kJ/mol of helium-4 formed",source:"calculated from 26.73 MeV",status:"calculated"},hydrogen_fusion_per_g_h:{value:6397e5,unit:"kJ/g of hydrogen fused",source:"calculated from 26.73 MeV and 1.00794 g/mol",status:"calculated"},h2_combustion_molar:{value:285.8,unit:"kJ/mol of H2 burned to liquid water",source:"NIST Chemistry WebBook, water: standard enthalpy of formation of the liquid, -285.830 \xB1 0.040 kJ/mol (CODATA review, Cox, Wagman et al. 1984), checked 2026-11-30",status:"sourced"},h2_combustion_per_g:{value:141.8,unit:"kJ/g of hydrogen burned",source:"calculated from 285.8 kJ/mol",status:"calculated"},fusion_to_combustion_ratio:{value:451e4,unit:"times (per gram of hydrogen)",source:"calculated",status:"calculated"},ni56_half_life:{value:6.1,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},co56_half_life:{value:77,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},low_high_mass_boundary:{value:8,unit:"solar masses (starting mass)",source:"NASA, The Lives, Times, and Deaths of Stars",status:"sourced"},chandrasekhar_limit:{value:1.44,unit:"solar masses",source:"Britannica, Chandrasekhar limit",status:"sourced"},neutron_star_max_core:{value:[2,3],unit:"solar masses (range)",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"The page says a remnant core below two to three solar masses stays a neutron star."},horizon_radius_per_solar_mass:{value:2.953,unit:"km per solar mass",source:"calculated from r_s = 2GM/c^2",status:"calculated"},white_dwarf_radius:{value:7e3,unit:"km",source:"about Earth-size (NASA describes it as roughly Earth-sized); the number itself is unchecked",status:"to-verify",note:"Checked 2026-11-30: OpenStax Astronomy 2e (section 23.1) confirms that a heavier white dwarf is smaller, but gives the radius only in a graph. No numeric source found yet for a white dwarf of 0.6 solar masses."},neutron_star_radius:{value:13,unit:"km",source:"NICER radii of PSR J0030+0451, a neutron star of about 1.4 solar masses: 12.71 km (Riley et al. 2019, ApJL 887, L21; arXiv:1912.05702) and 13.02 km (Miller et al. 2019, ApJL 887, L24; arXiv:1912.05705), each about \xB11.2 km; rounded to 13 km, checked 2026-11-30. The earlier figure was 12 km.",status:"sourced"},tidal_example:{value:[2061e5,2061e-9],unit:"m/s^2 across a 2 m object at the horizon, for 10 and 1e8 solar masses",source:"Newtonian estimate 2GML/r^3, calculated",status:"calculated"},planck_constant:{value:662607015e-42,unit:"J s",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact by the SI definition); added during the build",status:"sourced"},boltzmann_constant:{value:1380649e-29,unit:"J/K",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact by the SI definition); added during the build",status:"sourced"},hydrogen_molar_mass:{value:1.00794,unit:"g/mol",source:"standard atomic weight of hydrogen as printed in general chemistry textbooks (the value tools/check.py uses); added during the build",status:"to-verify",note:"Checked 2026-11-30: 1.00794 lies inside the CIAAW standard atomic weight interval for hydrogen, [1.00784, 1.00811], in force since 2009 (ciaaw.org/hydrogen.htm). Most current textbooks print the conventional value 1.008; the owner may prefer it (DECISIONS.md)."},h2_molar_mass:{value:2.01588,unit:"g/mol",source:"calculated as 2 \xD7 hydrogen_molar_mass; added during the build",status:"calculated"},days_per_year:{value:365.25,unit:"days per year",source:"Julian year (IAU definition); added during the build",status:"to-verify",note:"The Julian year is defined as 365.25 days. The IAU page on units could not be fetched on 2026-11-30 (404), so the definition is not yet cited from a page."},days_per_month:{value:30.4375,unit:"days per month",source:"calculated as days_per_year / 12; added during the build",status:"calculated"},visible_range:{value:[380,750],unit:"nm (range)",source:"range of visible light as printed in general chemistry textbooks; added during the build",status:"to-verify",note:"Checked 2026-11-30: OpenStax Chemistry 2e (section 6.1) shows the visible range only in a figure, not in the text. Still to be checked."},display_rgb_wavelengths:{value:[610,550,465],unit:"nm (red, green, blue)",source:"rendering choice made during the build: the star's on-screen color is its blackbody brightness at these three wavelengths. Not a measurement.",status:"draft"}},spectral_lines:{_about:{value:null,unit:"nm",source:"NIST Atomic Spectra Database, observed air wavelengths, checked 2026-11-30: H I 656.279, 486.135, 434.047 and 410.173 nm; Na I 588.995 and 589.592 nm; Ca II 393.366 and 396.847 nm; Mg I 518.360 nm (b1). Each value here rounds to these at 0.1 nm.",status:"sourced"},lines:[{element:"H",name:"H-alpha",nm:656.3},{element:"H",name:"H-beta",nm:486.1},{element:"H",name:"H-gamma",nm:434},{element:"H",name:"H-delta",nm:410.2},{element:"Na",name:"Na D2",nm:589},{element:"Na",name:"Na D1",nm:589.6},{element:"Ca",name:"Ca II K",nm:393.4},{element:"Ca",name:"Ca II H",nm:396.8},{element:"Mg",name:"Mg b",nm:518.4}]}};var jd={elements:[{Z:1,symbol:"H",name:"Hydrogen"},{Z:2,symbol:"He",name:"Helium"},{Z:3,symbol:"Li",name:"Lithium"},{Z:4,symbol:"Be",name:"Beryllium"},{Z:5,symbol:"B",name:"Boron"},{Z:6,symbol:"C",name:"Carbon"},{Z:7,symbol:"N",name:"Nitrogen"},{Z:8,symbol:"O",name:"Oxygen"},{Z:9,symbol:"F",name:"Fluorine"},{Z:10,symbol:"Ne",name:"Neon"},{Z:11,symbol:"Na",name:"Sodium"},{Z:12,symbol:"Mg",name:"Magnesium"},{Z:13,symbol:"Al",name:"Aluminum"},{Z:14,symbol:"Si",name:"Silicon"},{Z:15,symbol:"P",name:"Phosphorus"},{Z:16,symbol:"S",name:"Sulfur"},{Z:17,symbol:"Cl",name:"Chlorine"},{Z:18,symbol:"Ar",name:"Argon"},{Z:19,symbol:"K",name:"Potassium"},{Z:20,symbol:"Ca",name:"Calcium"},{Z:21,symbol:"Sc",name:"Scandium"},{Z:22,symbol:"Ti",name:"Titanium"},{Z:23,symbol:"V",name:"Vanadium"},{Z:24,symbol:"Cr",name:"Chromium"},{Z:25,symbol:"Mn",name:"Manganese"},{Z:26,symbol:"Fe",name:"Iron"},{Z:27,symbol:"Co",name:"Cobalt"},{Z:28,symbol:"Ni",name:"Nickel"},{Z:29,symbol:"Cu",name:"Copper"},{Z:30,symbol:"Zn",name:"Zinc"},{Z:31,symbol:"Ga",name:"Gallium"},{Z:32,symbol:"Ge",name:"Germanium"},{Z:33,symbol:"As",name:"Arsenic"},{Z:34,symbol:"Se",name:"Selenium"},{Z:35,symbol:"Br",name:"Bromine"},{Z:36,symbol:"Kr",name:"Krypton"},{Z:37,symbol:"Rb",name:"Rubidium"},{Z:38,symbol:"Sr",name:"Strontium"},{Z:39,symbol:"Y",name:"Yttrium"},{Z:40,symbol:"Zr",name:"Zirconium"},{Z:41,symbol:"Nb",name:"Niobium"},{Z:42,symbol:"Mo",name:"Molybdenum"},{Z:43,symbol:"Tc",name:"Technetium"},{Z:44,symbol:"Ru",name:"Ruthenium"},{Z:45,symbol:"Rh",name:"Rhodium"},{Z:46,symbol:"Pd",name:"Palladium"},{Z:47,symbol:"Ag",name:"Silver"},{Z:48,symbol:"Cd",name:"Cadmium"},{Z:49,symbol:"In",name:"Indium"},{Z:50,symbol:"Sn",name:"Tin"},{Z:51,symbol:"Sb",name:"Antimony"},{Z:52,symbol:"Te",name:"Tellurium"},{Z:53,symbol:"I",name:"Iodine"},{Z:54,symbol:"Xe",name:"Xenon"},{Z:55,symbol:"Cs",name:"Cesium"},{Z:56,symbol:"Ba",name:"Barium"},{Z:57,symbol:"La",name:"Lanthanum"},{Z:58,symbol:"Ce",name:"Cerium"},{Z:59,symbol:"Pr",name:"Praseodymium"},{Z:60,symbol:"Nd",name:"Neodymium"},{Z:61,symbol:"Pm",name:"Promethium"},{Z:62,symbol:"Sm",name:"Samarium"},{Z:63,symbol:"Eu",name:"Europium"},{Z:64,symbol:"Gd",name:"Gadolinium"},{Z:65,symbol:"Tb",name:"Terbium"},{Z:66,symbol:"Dy",name:"Dysprosium"},{Z:67,symbol:"Ho",name:"Holmium"},{Z:68,symbol:"Er",name:"Erbium"},{Z:69,symbol:"Tm",name:"Thulium"},{Z:70,symbol:"Yb",name:"Ytterbium"},{Z:71,symbol:"Lu",name:"Lutetium"},{Z:72,symbol:"Hf",name:"Hafnium"},{Z:73,symbol:"Ta",name:"Tantalum"},{Z:74,symbol:"W",name:"Tungsten"},{Z:75,symbol:"Re",name:"Rhenium"},{Z:76,symbol:"Os",name:"Osmium"},{Z:77,symbol:"Ir",name:"Iridium"},{Z:78,symbol:"Pt",name:"Platinum"},{Z:79,symbol:"Au",name:"Gold"},{Z:80,symbol:"Hg",name:"Mercury"},{Z:81,symbol:"Tl",name:"Thallium"},{Z:82,symbol:"Pb",name:"Lead"},{Z:83,symbol:"Bi",name:"Bismuth"},{Z:84,symbol:"Po",name:"Polonium"},{Z:85,symbol:"At",name:"Astatine"},{Z:86,symbol:"Rn",name:"Radon"},{Z:87,symbol:"Fr",name:"Francium"},{Z:88,symbol:"Ra",name:"Radium"},{Z:89,symbol:"Ac",name:"Actinium"},{Z:90,symbol:"Th",name:"Thorium"},{Z:91,symbol:"Pa",name:"Protactinium"},{Z:92,symbol:"U",name:"Uranium"},{Z:93,symbol:"Np",name:"Neptunium"},{Z:94,symbol:"Pu",name:"Plutonium"},{Z:95,symbol:"Am",name:"Americium"},{Z:96,symbol:"Cm",name:"Curium"},{Z:97,symbol:"Bk",name:"Berkelium"},{Z:98,symbol:"Cf",name:"Californium"},{Z:99,symbol:"Es",name:"Einsteinium"},{Z:100,symbol:"Fm",name:"Fermium"},{Z:101,symbol:"Md",name:"Mendelevium"},{Z:102,symbol:"No",name:"Nobelium"},{Z:103,symbol:"Lr",name:"Lawrencium"},{Z:104,symbol:"Rf",name:"Rutherfordium"},{Z:105,symbol:"Db",name:"Dubnium"},{Z:106,symbol:"Sg",name:"Seaborgium"},{Z:107,symbol:"Bh",name:"Bohrium"},{Z:108,symbol:"Hs",name:"Hassium"},{Z:109,symbol:"Mt",name:"Meitnerium"},{Z:110,symbol:"Ds",name:"Darmstadtium"},{Z:111,symbol:"Rg",name:"Roentgenium"},{Z:112,symbol:"Cn",name:"Copernicium"},{Z:113,symbol:"Nh",name:"Nihonium"},{Z:114,symbol:"Fl",name:"Flerovium"},{Z:115,symbol:"Mc",name:"Moscovium"},{Z:116,symbol:"Lv",name:"Livermorium"},{Z:117,symbol:"Ts",name:"Tennessine"},{Z:118,symbol:"Og",name:"Oganesson"}]};var Qd={_about:{status:"sourced",what:"Cosmic source or sources of each element, the largest share first, with the share of each as measured from the chart.",source:"Transcribed on 30 November 2026 from Jennifer Johnson's chart The Origin of the Solar System Elements, in her post Origin of the Elements in the Solar System, SDSS blog, 9 January 2017 (blog.sdss.org/2017/01/09/origin-of-the-elements-in-the-solar-system/), full-size image of 3000 x 2100 pixels. The chart shows each source's approximate share as the area of its color in the element's cell; each share here is that measured area (tools/measure-origin-chart.py). Elements 93 to 118 are not on the chart.",license:"CC BY-SA 4.0 (this folder only); see LICENSE and CREDITS.md here.",accept_share:.25,accept_note:"In the Elements mode's closing questions, the main source is always right, and so is any other source with at least this share of the element. A source with a smaller share is listed but not accepted as the answer.",label_note:"In the comments on the post, Johnson writes that the color for merging neutron stars would most correctly be labeled r-process, since the site of the r-process is still debated; the chart labels it merging neutron stars, and so does the tool.",letter_share:.05,letter_note:"In the periodic table, a cell's letters mark each source with at least this share of the element; the element's card lists every source with its approximate share."},categories:{bigbang:"Big Bang fusion",cosmicray:"Cosmic ray fission",lowmass:"Dying low-mass stars",massive:"Exploding massive stars",whitedwarf:"Exploding white dwarfs",merger:"Merging neutron stars",none:"No stable isotopes (made by radioactive decay or in the laboratory)"},elements:[{Z:1,symbol:"H",sources:["bigbang"],shares:{bigbang:1}},{Z:2,symbol:"He",sources:["bigbang","lowmass","massive"],shares:{bigbang:.902,lowmass:.049,massive:.048}},{Z:3,symbol:"Li",sources:["lowmass","cosmicray","bigbang"],shares:{lowmass:.755,cosmicray:.148,bigbang:.097}},{Z:4,symbol:"Be",sources:["cosmicray"],shares:{cosmicray:1}},{Z:5,symbol:"B",sources:["cosmicray"],shares:{cosmicray:1}},{Z:6,symbol:"C",sources:["lowmass","massive"],shares:{lowmass:.769,massive:.231}},{Z:7,symbol:"N",sources:["lowmass","massive"],shares:{lowmass:.735,massive:.265}},{Z:8,symbol:"O",sources:["massive"],shares:{massive:1}},{Z:9,symbol:"F",sources:["massive"],shares:{massive:1}},{Z:10,symbol:"Ne",sources:["massive"],shares:{massive:1}},{Z:11,symbol:"Na",sources:["massive"],shares:{massive:1}},{Z:12,symbol:"Mg",sources:["massive","whitedwarf"],shares:{massive:.995,whitedwarf:.005}},{Z:13,symbol:"Al",sources:["massive","whitedwarf"],shares:{massive:.997,whitedwarf:.003}},{Z:14,symbol:"Si",sources:["massive","whitedwarf"],shares:{massive:.708,whitedwarf:.292}},{Z:15,symbol:"P",sources:["massive","whitedwarf"],shares:{massive:.975,whitedwarf:.025}},{Z:16,symbol:"S",sources:["massive","whitedwarf"],shares:{massive:.576,whitedwarf:.424}},{Z:17,symbol:"Cl",sources:["massive","whitedwarf"],shares:{massive:.843,whitedwarf:.157}},{Z:18,symbol:"Ar",sources:["massive","whitedwarf"],shares:{massive:.562,whitedwarf:.438}},{Z:19,symbol:"K",sources:["massive","whitedwarf"],shares:{massive:.824,whitedwarf:.176}},{Z:20,symbol:"Ca",sources:["massive","whitedwarf"],shares:{massive:.509,whitedwarf:.491},note:"About equal shares on the chart (exploding massive stars 51%, exploding white dwarfs 49% by area), so the order of the first two is uncertain."},{Z:21,symbol:"Sc",sources:["massive","whitedwarf"],shares:{massive:.813,whitedwarf:.187}},{Z:22,symbol:"Ti",sources:["whitedwarf","massive"],shares:{whitedwarf:.67,massive:.33}},{Z:23,symbol:"V",sources:["whitedwarf","massive"],shares:{whitedwarf:.76,massive:.24}},{Z:24,symbol:"Cr",sources:["whitedwarf","massive"],shares:{whitedwarf:.788,massive:.212}},{Z:25,symbol:"Mn",sources:["whitedwarf","massive"],shares:{whitedwarf:.831,massive:.169}},{Z:26,symbol:"Fe",sources:["whitedwarf","massive"],shares:{whitedwarf:.673,massive:.327}},{Z:27,symbol:"Co",sources:["whitedwarf","massive"],shares:{whitedwarf:.698,massive:.302}},{Z:28,symbol:"Ni",sources:["whitedwarf","massive"],shares:{whitedwarf:.719,massive:.281}},{Z:29,symbol:"Cu",sources:["whitedwarf","massive"],shares:{whitedwarf:.561,massive:.439}},{Z:30,symbol:"Zn",sources:["whitedwarf","massive"],shares:{whitedwarf:.55,massive:.45}},{Z:31,symbol:"Ga",sources:["massive"],shares:{massive:1}},{Z:32,symbol:"Ge",sources:["massive"],shares:{massive:1}},{Z:33,symbol:"As",sources:["massive"],shares:{massive:1}},{Z:34,symbol:"Se",sources:["massive"],shares:{massive:1}},{Z:35,symbol:"Br",sources:["massive"],shares:{massive:1}},{Z:36,symbol:"Kr",sources:["massive"],shares:{massive:1}},{Z:37,symbol:"Rb",sources:["massive"],shares:{massive:1}},{Z:38,symbol:"Sr",sources:["lowmass","massive"],shares:{lowmass:.909,massive:.091}},{Z:39,symbol:"Y",sources:["lowmass","massive"],shares:{lowmass:.935,massive:.065}},{Z:40,symbol:"Zr",sources:["lowmass","massive"],shares:{lowmass:.821,massive:.179}},{Z:41,symbol:"Nb",sources:["lowmass","merger"],shares:{lowmass:.881,merger:.119}},{Z:42,symbol:"Mo",sources:["lowmass","merger"],shares:{lowmass:.646,merger:.354}},{Z:43,symbol:"Tc",sources:["none"],shares:{none:1}},{Z:44,symbol:"Ru",sources:["merger","lowmass"],shares:{merger:.669,lowmass:.331}},{Z:45,symbol:"Rh",sources:["merger","lowmass"],shares:{merger:.86,lowmass:.14}},{Z:46,symbol:"Pd",sources:["merger","lowmass"],shares:{merger:.562,lowmass:.438}},{Z:47,symbol:"Ag",sources:["merger","lowmass"],shares:{merger:.811,lowmass:.189}},{Z:48,symbol:"Cd",sources:["lowmass","merger"],shares:{lowmass:.522,merger:.478},note:"About equal shares on the chart (dying low-mass stars 52%, merging neutron stars 48% by area), so the order of the first two is uncertain."},{Z:49,symbol:"In",sources:["merger","lowmass"],shares:{merger:.642,lowmass:.358}},{Z:50,symbol:"Sn",sources:["lowmass","merger"],shares:{lowmass:.728,merger:.272}},{Z:51,symbol:"Sb",sources:["merger","lowmass"],shares:{merger:.739,lowmass:.261}},{Z:52,symbol:"Te",sources:["lowmass","merger"],shares:{lowmass:.58,merger:.42}},{Z:53,symbol:"I",sources:["merger","lowmass"],shares:{merger:.964,lowmass:.036}},{Z:54,symbol:"Xe",sources:["merger","lowmass"],shares:{merger:.837,lowmass:.163}},{Z:55,symbol:"Cs",sources:["merger","lowmass"],shares:{merger:.84,lowmass:.16}},{Z:56,symbol:"Ba",sources:["lowmass","merger"],shares:{lowmass:.843,merger:.157}},{Z:57,symbol:"La",sources:["lowmass","merger"],shares:{lowmass:.606,merger:.394}},{Z:58,symbol:"Ce",sources:["lowmass","merger"],shares:{lowmass:.77,merger:.23}},{Z:59,symbol:"Pr",sources:["merger","lowmass"],shares:{merger:.507,lowmass:.493},note:"About equal shares on the chart (merging neutron stars 51%, dying low-mass stars 49% by area), so the order of the first two is uncertain."},{Z:60,symbol:"Nd",sources:["lowmass","merger"],shares:{lowmass:.601,merger:.399}},{Z:61,symbol:"Pm",sources:["none"],shares:{none:1}},{Z:62,symbol:"Sm",sources:["merger","lowmass"],shares:{merger:.714,lowmass:.286}},{Z:63,symbol:"Eu",sources:["merger","lowmass"],shares:{merger:.944,lowmass:.056}},{Z:64,symbol:"Gd",sources:["merger","lowmass"],shares:{merger:.838,lowmass:.162}},{Z:65,symbol:"Tb",sources:["merger","lowmass"],shares:{merger:.926,lowmass:.074}},{Z:66,symbol:"Dy",sources:["merger","lowmass"],shares:{merger:.847,lowmass:.153}},{Z:67,symbol:"Ho",sources:["merger","lowmass"],shares:{merger:.921,lowmass:.079}},{Z:68,symbol:"Er",sources:["merger","lowmass"],shares:{merger:.827,lowmass:.173}},{Z:69,symbol:"Tm",sources:["merger","lowmass"],shares:{merger:.862,lowmass:.138}},{Z:70,symbol:"Yb",sources:["merger","lowmass"],shares:{merger:.7,lowmass:.3}},{Z:71,symbol:"Lu",sources:["merger","lowmass"],shares:{merger:.804,lowmass:.196}},{Z:72,symbol:"Hf",sources:["lowmass","merger"],shares:{lowmass:.558,merger:.442}},{Z:73,symbol:"Ta",sources:["merger","lowmass"],shares:{merger:.575,lowmass:.425}},{Z:74,symbol:"W",sources:["lowmass","merger"],shares:{lowmass:.549,merger:.451},note:"About equal shares on the chart (dying low-mass stars 55%, merging neutron stars 45% by area), so the order of the first two is uncertain."},{Z:75,symbol:"Re",sources:["merger","lowmass"],shares:{merger:.9,lowmass:.1}},{Z:76,symbol:"Os",sources:["merger","lowmass"],shares:{merger:.913,lowmass:.087}},{Z:77,symbol:"Ir",sources:["merger","lowmass"],shares:{merger:.992,lowmass:.008}},{Z:78,symbol:"Pt",sources:["merger","lowmass"],shares:{merger:.957,lowmass:.043}},{Z:79,symbol:"Au",sources:["merger","lowmass"],shares:{merger:.931,lowmass:.069}},{Z:80,symbol:"Hg",sources:["lowmass","merger"],shares:{lowmass:.636,merger:.364}},{Z:81,symbol:"Tl",sources:["lowmass","merger"],shares:{lowmass:.78,merger:.22}},{Z:82,symbol:"Pb",sources:["lowmass","merger"],shares:{lowmass:.493,merger:.507},note:"The chart splits the cell about evenly (merging neutron stars 51%, dying low-mass stars 49% by area); the post's text says dying low-mass stars make most of the lead in the solar system, so they are listed first."},{Z:83,symbol:"Bi",sources:["merger","lowmass"],shares:{merger:.998,lowmass:.002}},{Z:84,symbol:"Po",sources:["merger"],shares:{merger:1}},{Z:85,symbol:"At",sources:["merger"],shares:{merger:1}},{Z:86,symbol:"Rn",sources:["merger"],shares:{merger:1}},{Z:87,symbol:"Fr",sources:["merger"],shares:{merger:1}},{Z:88,symbol:"Ra",sources:["merger"],shares:{merger:1}},{Z:89,symbol:"Ac",sources:["merger"],shares:{merger:1}},{Z:90,symbol:"Th",sources:["merger"],shares:{merger:1}},{Z:91,symbol:"Pa",sources:["merger"],shares:{merger:1}},{Z:92,symbol:"U",sources:["merger"],shares:{merger:1}},{Z:93,symbol:"Np",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:94,symbol:"Pu",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:95,symbol:"Am",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:96,symbol:"Cm",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:97,symbol:"Bk",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:98,symbol:"Cf",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:99,symbol:"Es",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:100,symbol:"Fm",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:101,symbol:"Md",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:102,symbol:"No",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:103,symbol:"Lr",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:104,symbol:"Rf",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:105,symbol:"Db",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:106,symbol:"Sg",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:107,symbol:"Bh",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:108,symbol:"Hs",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:109,symbol:"Mt",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:110,symbol:"Ds",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:111,symbol:"Rg",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:112,symbol:"Cn",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:113,symbol:"Nh",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:114,symbol:"Fl",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:115,symbol:"Mc",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:116,symbol:"Lv",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:117,symbol:"Ts",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:118,symbol:"Og",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."}]};var ep={title:"Star to Black Hole",title_note:"Working title. Change it here only; nothing else in the repository spells it out.",modes:{elements:{label:"Elements",for:"Introductory chemistry: the periodic table",extra_credit_points:3,code_prefix:"BE",code_secret:"K1oE8E3vCARzFefNm9m9SadY"},nuclear:{label:"Nuclear equations",for:"Introductory chemistry: nuclear chemistry",extra_credit_points:3,code_prefix:"BN",code_secret:"A9davwtRhmTABaUvkrBLymnv"},genchem:{label:"Energy and light",for:"General Chemistry I",extra_credit_points:6,code_prefix:"BG",code_secret:"uSFXXxprJBqUgf4wgTZ7tEMj"}},extra_credit_note:"Owner's first figure is 6 points for the whole tool, possibly more later. Split here as 3 + 3 for the two introductory visits and 6 for General Chemistry I. The owner confirms or changes these numbers.",features:{completion_code:!0,code_registered:!1,code_note:"Same scheme as the owner's other games. The three prefixes and secrets are new and are not yet in the instructor's private checker; set code_registered to true once they are."},prelab_minutes:15,minutes_per_star:15,minutes_note:"minutes_per_star is an estimate written during the build for the pre-lab's 'Before you start' (about 30 equations and questions per massive star). The owner adjusts it."};var tp={_about:{status:"draft",source:"Written during the first build from the ideas in HANDOFF.md and the other data files. Not yet read by the owner or the physics reviewer.",what:"Every sentence of science text the tool shows: captions, cards, feedback, questions, the 3D-view description and the About box. Words in braces are filled in by the tool from the other data files (a value and its unit, or a name). Formulas are TeX for KaTeX and take no tokens."},stages:{hydrogen:{name:"Hydrogen burning",short:"Hydrogen",remark:"This is by far the longest stage of the star's life."},helium:{name:"Helium burning",short:"Helium",remark:"With no hydrogen left in the core, the core shrinks and heats until helium can fuse. The outer layers swell and cool: the star becomes a giant."},carbon:{name:"Carbon burning",short:"Carbon",remark:"From here on each stage is shorter than the one before, by a wide margin."},neon:{name:"Neon burning",short:"Neon",remark:"Neon burning begins when gamma rays in the hot core break neon nuclei apart."},oxygen:{name:"Oxygen burning",short:"Oxygen",remark:"Each new fuel needs a hotter core than the one before."},silicon:{name:"Silicon burning",short:"Silicon",remark:"This is the last fusion stage. It builds the iron group, and then the core has no fuel left."}},stage_caption:"{stage}. The core, at about {core_temperature}, fuses {fuel} into {products}.",stage_duration:"This stage lasts {duration}.",endings:{nebula:{name:"The outer layers drift away",short:"Nebula",captions:[[0,"The core has run out of helium and never gets hot enough to burn carbon. The star's outer layers drift away into space as a glowing shell, a planetary nebula."],[.55,"What is left behind is the star's small, hot core."]]},whitedwarf:{name:"White dwarf",short:"White dwarf",captions:[[0,"The core that remains is a white dwarf: {remnant_mass} packed into a ball about {white_dwarf_radius} in radius."],[.5,"That is about the size of Earth, whose radius is {earth_radius}. The white dwarf no longer fuses anything; it cools slowly."]]},collapse:{name:"The core collapses",short:"Collapse",captions:[[0,"The core is now iron-group nuclei. Fusing them would absorb energy, so nothing is left to hold the core up against gravity."],[.4,"The core collapses. Electrons are forced into protons, turning them into neutrons and releasing neutrinos."]]},supernova:{name:"Supernova",short:"Supernova",captions:[[0,"The infalling layers rebound off the collapsed core and the star explodes as a supernova."],[.4,"Nickel-56 made in the explosion decays to cobalt-56 and then to iron-56. That decay keeps the expanding cloud glowing for months."]]},neutronstar:{name:"Neutron star",short:"Neutron star",captions:[[0,"Left behind is a neutron star: {remnant_mass} packed into a ball about {neutron_star_radius} in radius."],[.5,"It is made almost entirely of neutrons, the products of the electron capture in the collapsing core."]]},blackhole:{name:"Black hole",short:"Black hole",captions:[[0,"The collapsed core keeps collapsing. It becomes a black hole of {remnant_mass}: a region whose gravity is so strong that light cannot leave it."],[.5,"For a black hole that does not spin, the horizon radius is set by the mass. The black disc is an illustration: it bends the light of the stars behind it."]]},beyond:{name:"Beyond iron",short:"Beyond iron",captions:[[0,"Fusion stops at the iron group. Heavier elements are built another way: by neutron capture followed by beta decay."]]},summary:{name:"What your star made",short:"Summary",captions:[[0,"The run is over. The periodic table now shows what this star made, and what it could not."]]}},cards:{iron_limit:{title:"The iron-group limit",text:"Fusing nuclei heavier than the iron group absorbs energy instead of releasing it. The core is now made of iron-group nuclei, so it has no fuel left that releases energy, and nothing to hold it up against gravity."},iron_chart:{title:"Reaction energies by stage",text:"Each bar is one equation from this star's stages, in the order they appear. Bars above the line release energy; bars below it absorb energy. Energies are per reaction, in MeV. Energies come from atomic masses, so they include the energy released when positrons meet electrons."},pressure:{title:"Pressure against gravity",text:"Gravity pulls every layer of the star inward. The hot gas pushes outward. The ideal gas law, PV = nRT, says that for a fixed amount of gas in a fixed volume the pressure rises with the temperature: the hotter the core, the harder its gas pushes. While fusion keeps the core hot, the two balance.",after:"When a fuel runs out, the core cannot replace the energy it loses. Gravity squeezes it smaller, the squeezing heats it, and the hotter core can fuse the next fuel."},pauli:{title:"What holds up a white dwarf",text:"A white dwarf no longer fuses anything, so hot gas does not hold it up. Electrons do. The Pauli exclusion principle says no two electrons can be in the same state, so they cannot all crowd into the lowest energy states. Squeezed this close together, they resist being pushed any closer.",after:"This electron pressure can hold up a core of at most {chandrasekhar_limit}. A heavier core collapses further."},horizon:{title:"The horizon radius",text:"Nothing that crosses the horizon can come back out, not even light. For a black hole that does not spin, the horizon's radius depends only on the mass."},clock:{title:"Clocks near a black hole",text:"Seen by a distant observer, a clock close to a black hole runs slow. The plot shows the rate of such a clock against its distance, in horizon radii. Nothing in this tool is placed near the horizon; the plot is for thinking about it."},neutronstar:{title:"A neutron star",text:"The core that survives the explosion is made almost entirely of neutrons."},lightcurve:{title:"Why the supernova keeps glowing",text:"Nickel-56 decays with a half-life of {ni56_half_life} to cobalt-56, which decays with a half-life of {co56_half_life} to stable iron-56. The energy of these decays heats the expanding cloud. The curve shows the heating from both decays together, on a log scale."},beyond:{title:"How heavier elements are built",text:"A nucleus captures a neutron and becomes a heavier isotope of the same element. If that isotope is unstable, one of its neutrons can turn into a proton by beta decay: the mass number stays the same and the atomic number goes up by one, one place along the periodic table. Repeated many times, this builds elements such as gold."},endothermic:"This step absorbs energy: the products have more mass than the nuclei that went in. The heat of the core drives it.",net:"A net equation adds up the steps above it. It has no blank: read it and check that it balances.",no_item:"Nothing to answer at this point of the run. Every item of the run is listed below."},particles:{positron:{name:"positron",plural:"positrons",symbol:"e"},electron:{name:"electron",plural:"electrons",symbol:"e",emitted_name:"beta particle",emitted_plural:"beta particles"},neutrino:{name:"neutrino",plural:"neutrinos",symbol:"\u03BD"},antineutrino:{name:"antineutrino",plural:"antineutrinos",symbol:"\u03BD\u0304"},gamma:{name:"gamma ray",plural:"gamma rays",symbol:"\u03B3"},neutron:{name:"neutron",plural:"neutrons",symbol:"n"}},conversions:{positron:"Each positron given off means a proton turned into a neutron.",electron_emitted:"The beta particle given off means a neutron turned into a proton.",electron_captured:"Each electron captured turns a proton into a neutron."},nuclear:{prompt_A:"Fill in the mass number of the missing nucleus.",prompt_Z:"Fill in the atomic number of the missing nucleus.",prompt_symbol:"Fill in the symbol of the missing nucleus.",wrong_A:"With {guess}, the mass numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal.",wrong_Z:"With {guess}, the atomic numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal. A positron counts as +1 and a beta particle as \u22121.",wrong_symbol:"{guess} is {name}, atomic number {z}. The missing nucleus has atomic number {needed}. Which element is that?",unknown_symbol:"\u201C{guess}\u201D is not an element symbol. Use the atomic number of the missing nucleus and the periodic table.",worked_A:"Mass numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing mass number is {left} \u2212 {others} = {answer}.",worked_Z:"Atomic numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing atomic number is {left} \u2212 {others} = {answer}.",worked_symbol:"The missing nucleus has atomic number {answer_z}. Element {answer_z} is {name}, symbol {answer}.",check_A:"Mass numbers",check_Z:"Atomic numbers",balanced:"balanced",not_balanced:"not balanced yet"},elements:{question_protons:"How many protons does the new {nuclide} nucleus have?",question_neutrons:"How many neutrons does the new {nuclide} nucleus have?",hint_protons:"Count the protons on the left, then take away the protons in the other products. {conversion}",hint_neutrons:"The mass number is protons plus neutrons. Subtract the protons from the mass number.",worked_protons:"Protons on the left: {left}. Protons in the other products: {others}. {conversion} So the new nucleus has {answer} protons: it is {name}, atomic number {answer}.",worked_neutrons:"{nuclide} has mass number {a} and atomic number {z}, so it has {a} \u2212 {z} = {answer} neutrons.",right_protons:"Right: {answer} protons. That is the atomic number of {name}.",right_neutrons:"Right: {a} \u2212 {z} = {answer} neutrons.",question_free_neutron:"The proton has become a neutron. How many protons does a neutron have?",worked_free_neutron:"A neutron has no charge and is not a proton: its atomic number is 0, so it has 0 protons. The captured electron's charge cancelled the proton's.",right_free_neutron:"Right: a neutron has 0 protons.",before:"Before",after:"After"},halflife:{intro:"Two questions about the decays that keep the supernova glowing.",questions:[{id:"hl1",half_life:"ni56_half_life",nuclide:"nickel-56",half_lives:2,ask:"fraction",text:"Nickel-56 has a half-life of {half_life}. What fraction of the nickel-56 made in the explosion is left after {time}?",why:"{time} is {n} half-lives. Half is left after each one, so the fraction left is (1/2) raised to the power {n}: {answer}."},{id:"hl2",half_life:"co56_half_life",nuclide:"cobalt-56",half_lives:3,ask:"time",text:"Cobalt-56 has a half-life of {half_life}. How long does it take until one eighth of the cobalt-56 is left?",why:"One eighth is (1/2) \xD7 (1/2) \xD7 (1/2): three half-lives. 3 \xD7 {half_life} = {answer}."}]},origin_prompts:{intro:"Three questions to close. Answer each from the origin coloring of the periodic table.",questions:[{id:"o1",element:"Ca",text:"Where did the calcium in your bones come from?"},{id:"o2",element:"Fe",text:"Where did the iron in your blood come from?"},{id:"o3",element:"Au",text:"Where did the gold in a ring come from?"}],right:"Right. The origin data lists these sources for {name}, main source first: {sources}.",wrong:"Not this one. Turn on the origin coloring in the periodic table and find {name}."},summary:{made:"Your star made these elements by fusion:",released:"Released or made when this star dies (the origin data lists \u201C{category}\u201D as one of their sources):",cannot:"It could not make these, which need a different source:",none_category:"Elements with no stable isotopes are left out of the lists above."},periodic:{made_at:"Made by this star in {stage}.",released_at_end:"Released or made when this star dies.",not_made:"Not made by this star.",fuel_note:"This star starts with it as fuel."},view:{star:"{stage}: the star of {mass} appears {color} and its radius is about {radius}.",cutaway:"The cutaway shows the layers inside, from the outside in: {layers}. The thickness of the layers is not to scale.",nebula:"The outer layers drift away from the star as a glowing shell. The shell is an illustration, not to scale. In the middle is the star's small, hot core.",whitedwarf:"A small white dwarf, about {white_dwarf_radius} in radius, beside an outline of Earth for size.",collapse:"The star's core is collapsing.",supernova:"A bright flash and an expanding shell of gas: the supernova. The shell is an illustration, not to scale.",neutronstar:"A tiny, very hot neutron star, about {neutron_star_radius} in radius.",blackhole:"Illustration of a black hole: a black disc whose horizon radius is about {horizon_radius}. The stars behind it appear bent around it.",summary:"The star's remnant: {remnant}.",start:"A star like the Sun, shown for decoration while the graphics are checked.",zoom_out:"Zoomed out {factor}",zoom_in:"Zoomed in {factor}",not_to_scale:"Shell thickness not to scale",illustration:"Illustration",earth_label:"Earth, for size",layer_envelope:"Outer layers, mostly hydrogen",layer_envelope_he:"Outer layers, mostly helium",layer_core:"{fuel} fusing in the core",layer_shell:"{fuel} shell",layer_iron:"Iron-group core: no fuel left",shell_label:"Glowing shell",sound_note:"Sound is added for effect: space carries no sound.",whole_label:"The whole star",cut_label:"Cut open",sun_label:"The Sun, same scale",sun_tiny_label:"The Sun, same scale: here smaller than a dot",pair:"On the left is the whole star; on the right, the same star cut open.",sun:"The Sun is drawn to the left at the same scale: this star is about {ratio} times as wide.",sun_tiny:"At this scale the Sun would be smaller than a dot, so a small ring marks where it would be: this star is about {ratio} times as wide.",sun_bigger:"The Sun is drawn to the left at the same scale: this star is now smaller than the Sun."},colors:{_note:"Words for the star's color by surface temperature, used in the text description of the view. Lower bound of each band in kelvin.",bands:[[0,"red"],[3700,"orange-red"],[4500,"orange"],[5300,"yellow"],[6e3,"yellow-white"],[7500,"white"],[1e4,"blue-white"],[25e3,"blue"]]},energy:{intro:"Fusing hydrogen into helium against burning hydrogen with oxygen, gram for gram.",fusion_step1:"Making helium from hydrogen releases {hydrogen_fusion_energy}.",fusion_step2:"Per mole of helium-4: multiply by the joules in one MeV and by Avogadro's number, then divide by 1000 J per kJ.",fusion_step3:"Per gram of hydrogen: one mole of helium-4 is made from {n} moles of hydrogen atoms.",burn_step1:"Burning hydrogen releases {h2_combustion_molar}.",burn_step2:"Per gram of hydrogen: one mole of H\u2082 has a mass of {h2_molar_mass}.",ratio:"Divide the two energies per gram.",note:"The fusion energy comes from atomic masses, so it includes the energy from positron annihilation; the energy carried off by neutrinos is not subtracted.",fusion_title:"Fusing hydrogen",burn_title:"Burning hydrogen",ratio_title:"Fusion against burning",equation_line:"Net equation",data_says:"The data file gives"},equation_energy:{title:"Energy of this step",mass_line:"Mass before \u2212 mass after",release:"This step releases energy.",absorb:"This step absorbs energy (the value is negative)."},light:{intro:"A star's color tells its surface temperature, and its dark lines tell what it is made of.",wien:"Wien's law gives the wavelength at which a glowing body is brightest. A hotter surface is brightest at a shorter wavelength, toward the blue; a cooler one toward the red.",outside_visible:"That wavelength is outside the visible range ({visible_range}). The visible light is still brightest toward the end of the spectrum nearer the peak, which tints the star's color that way.",spectrum:"Each element in the star's outer layers absorbs light at its own wavelengths, leaving dark lines. Match each line to the element that made it, using the laboratory wavelengths in the table.",spectrum_note:"The lines drawn are the ones in the data, all at the same strength. A real spectrum of this star would show them at different strengths.",right:"Right: {element} absorbs at {nm}.",wrong:"Not {element}. Compare the wavelength of the line with the table.",spectrum_colors_note:"Colors used to draw the visible spectrum, by wavelength in nm. Drawn for effect, not a color standard.",spectrum_colors:[[380,"#3a0a5e"],[420,"#4a1dd6"],[460,"#1d5cff"],[490,"#13c6e8"],[520,"#2fd84a"],[565,"#d6e81a"],[590,"#ffb21a"],[620,"#ff5a1a"],[680,"#d31010"],[750,"#4a0606"]],planck_title:"Brightness against wavelength",planck_description:"The glow of a body at {temp}, by wavelength from {from} to {to}. It is brightest at {peak}. The shaded band is visible light.",match_title:"Which element made this line?",table_title:"Laboratory wavelengths",line_prompt:"Line {n} is at {nm}. Which element made it?"},lightcurve:{x:"Days after the explosion",y:"Heating by radioactive decay (relative, log scale)",description:"Heating of the supernova cloud by the decay of nickel-56 and cobalt-56 over the first {days}. It falls quickly at first, while nickel-56 decays, then more slowly as cobalt-56 decays."},clockplot:{x:"Distance from the black hole, in horizon radii (log scale)",y:"Clock rate seen from far away",description:"Clock rate against distance. The rate is zero at the horizon, rises steeply to about 0.71 at two horizon radii and is close to 1 far away."},formulas:{q:"Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}",molar:"E_{\\text{per mol}} = Q \\times N_{A}",horizon:"r_{s} = \\dfrac{2GM}{c^{2}}",wien:"\\lambda_{\\max} = \\dfrac{b}{T}",ideal_gas:"PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}",halflife:"\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}",clock:"\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}"},about:["The stars, their stages, core temperatures and durations come from the data files. Many of these values are still marked \u201Cto verify\u201D: they are typical textbook figures waiting for a check.","The 3D view is an illustration. The star's size and color follow the radius and surface temperature in the data; the thickness of the layers in the cutaway is not to scale, and the glowing shells at the end are drawn for effect.","Reaction energies are calculated from atomic masses. Atomic masses include the electrons, so the energies include the energy released when positrons meet electrons. The energy carried off by neutrinos is not subtracted.","Real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The tool shows the net climb to nickel-56 as a ladder of helium-4 captures.","Which stars leave black holes depends on the model. The tool follows OpenStax Astronomy 2e: stars of 10 to 40 solar masses leave neutron stars, and heavier ones leave black holes. Some models (Limongi and Chieffi 2018) have stars above 25 solar masses collapse whole into a black hole, without a supernova.","The black hole is an illustration. The bending of starlight around it is drawn simply, and nothing is placed near its horizon.","The origin of each element is transcribed from Jennifer Johnson's chart \u201CThe Origin of the Solar System Elements\u201D (SDSS blog, 2017; CC BY-SA 4.0). The chart shows each source's approximate share as an area; the tool measured those areas."],tries:{right:"Right.",try_again:"Try again.",tries_left:"{n} of 3 tries used.",revealed:"Here is the worked answer. You can go on.",first:"Answer this one to go on. After three tries the worked answer is shown.",empty:"Type an answer first.",whole_number:"Type a whole number."}};var $n=Jd.stars,Yt=Object.fromEntries(Il.reactions.map(n=>[n.id,n])),iw=Il.reactions,hr=Kd,Se=gu.constants,dr=gu.spectral_lines,di=jd.elements,gt=Qd,bn=ep,W=tp,sp=Il._about.particles,$t=Object.fromEntries(di.map(n=>[n.symbol,n])),aw=Object.fromEntries(di.map(n=>[n.Z,n])),pi=Object.fromEntries(gt.elements.map(n=>[n.Z,n]));var _s=$n.filter(n=>!n.optional),fi=n=>n.ending&&n.ending.remnant_radius||Se.white_dwarf_radius,ss=new Set(["to-verify","draft"]),ur=!1,ip=n=>{ur=!!n},Ys=()=>ur,ap="\u2212",A_={"-":"\u207B",0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079"},Ll=n=>String(n).split("").map(e=>A_[e]||e).join(""),Xt=n=>String(n).replace(/-/g,ap),vu=n=>n.indexOf(".")>=0?n.replace(/0+$/,"").replace(/\.$/,""):n;function Ge(n,e=4){if(n===0)return"0";let t=Math.abs(n),s=Math.max(0,e-1-Math.floor(Math.log10(t))),i=vu(t.toFixed(Math.min(s,10))),[a,r]=i.split(".");return i=a.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(r?"."+r:""),(n<0?ap:"")+i}function rp(n,e=3){let t=Math.floor(Math.log10(Math.abs(n))),s=n/Math.pow(10,t),i=vu(s.toFixed(Math.max(0,e-1)));return Math.abs(parseFloat(i))>=10?{mant:vu((s/10).toFixed(Math.max(0,e-1))),exp:t+1}:{mant:i,exp:t}}function Pt(n,e=3){let{mant:t,exp:s}=rp(n,e);return`${Xt(t)} \xD7 10<sup>${Xt(s)}</sup>`}function E_(n,e=3){let{mant:t,exp:s}=rp(n,e);return`${Xt(t)} \xD7 10${Ll(s)}`}function Xs(n,{sig:e=3,html:t=!1}={}){let s=Math.abs(n);return s!==0&&(s<.01||s>=1e12)?t?Pt(n,e):E_(n,e):s>=1e9?`${Ge(n/1e9,e)} billion`:s>=1e6?`${Ge(n/1e6,e)} million`:Ge(n,Math.max(e,Math.ceil(Math.log10(s+1e-9))))}function C_(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>`<sup>${Xt(t)}</sup>`).replace(/\bH2\b/g,"H<sub>2</sub>")}function R_(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>Ll(t)).replace(/\bH2\b/g,"H\u2082")}function Pl(n){if(!n)return 1;let e=Math.abs(n).toExponential(12).split("e")[0].replace(".","").replace(/0+$/,"");return Math.max(1,Math.min(12,e.length))}var np={"solar radii":"solar radius","solar masses":"solar mass",years:"year",months:"month",days:"day",hours:"hour"},op=n=>n.value===1&&np[n.unit]?np[n.unit]:n.unit||"";function mi(n,e={}){if(!n)return"";let t=R_(op(n));if(Array.isArray(n.value)){let s=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(i=>Xs(i,{sig:Pl(i),...e})).join(" to ")} ${s}`.trim()}return`${Xs(n.value,{sig:Pl(n.value),...e})} ${t}`.trim()}function lp(n,e={}){if(!n)return"";let t=C_(op(n));if(Array.isArray(n.value)){let s=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(i=>Xs(i,{sig:Pl(i),...e,html:!0})).join(" to ")} ${s}`.trim()}return`${Xs(n.value,{sig:Pl(n.value),...e,html:!0})} ${t}`.trim()}var yu=[];function I_(n){return yu.push(n),yu.length-1}var cp=n=>yu[n];function pt(n,e={}){if(!n)return"";let t=I_(n),s=ss.has(n.status),i=s&&ur?'<span class="rv-mark" aria-hidden="true">\u2691</span>':"",a=s&&ur?` <span class="rv">${n.status}: ${oe(n.source||"")}</span>`:"";return`<button type="button" class="val" data-vref="${t}" aria-haspopup="dialog" title="About this value">${i}${lp(n,e)}</button>${a}`}var oe=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Ue(n,e={},{html:t=!1}={}){return String(n).replace(/\{([A-Za-z0-9_]+)\}/g,(s,i)=>{let a=i in e?e[i]:Se[i];return a===void 0?s:a&&typeof a=="object"&&"value"in a?(ss.has(a.status)&&ur?"\u2691":"")+(t?lp(a):mi(a)):String(a)})}var xs=n=>n.charAt(0).toUpperCase()+n.slice(1),Cn=n=>$t[n]?$t[n].name.toLowerCase():n;function pr(n,{side:e="rhs"}={}){if("p"in n){let t=W.particles[n.p];return n.p==="electron"&&e==="rhs"?n.n>1?t.emitted_plural:t.emitted_name:n.n>1?t.plural:t.name}return n.s==="n"?n.n>1?W.particles.neutron.plural:W.particles.neutron.name:`${Cn(n.s)}-${n.A}`}var ia=n=>"p"in n?sp[n.p].A:n.A,aa=n=>"p"in n?sp[n.p].Z:n.Z,P_=n=>"s"in n&&n.s!=="n";function fr(n,e){let t=n.map(s=>{let i=pr(s,{side:e});return P_(s)?`${s.n} ${i} ${s.n>1?"nuclei":"nucleus"}`:`${s.n} ${i}`});return t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`}function _u(n){let e=0,t=0;for(let s of n)e+=ia(s)*s.n,t+=aa(s)*s.n;return{a:e,z:t}}function xu(n){if("p"in n)return 0;let e=n.s==="n"?"n":`${n.s}-${n.A}`;return hr[e].mass_u*n.n}function bu(n,e){let t=Se.planck_constant.value,s=Se.speed_of_light.value,i=Se.boltzmann_constant.value,a=n*1e-9;return 1/(Math.pow(a,5)*(Math.exp(t*s/(a*i*e))-1))}function gi(n){let e=Se.display_rgb_wavelengths.value.map(s=>bu(s,n)),t=Math.max(...e);return e.map(s=>s/t)}function up(n){let e=W.colors.bands[0][1];for(let[t,s]of W.colors.bands)n>=t&&(e=s);return e}function hp(n){let e=n.unit;return/^year/.test(e)?n.value*Se.days_per_year.value:/^month/.test(e)?n.value*Se.days_per_month.value:/^day/.test(e)?n.value:/^hour/.test(e)?n.value/24:n.value}var wu=n=>Math.min(1,Math.max(0,n)),Vt=n=>(n=wu(n),n*n*(3-2*n)),Lt=(n,e,t)=>wu((n-e)/(t-e)),Dl=(n,e,t)=>n+(e-n)*t,Nl=(n,e,t)=>Math.exp(Dl(Math.log(n),Math.log(e),t)),mr=[1,.56,.43,.34,.27,.21,.15,.085],Mu={H:[.9,.42,.12],He:[.95,.72,.18],C:[.3,.7,.3],Ne:[.85,.25,.45],O:[.25,.5,.95],Si:[.6,.38,.9],Fe:[.45,.45,.48]},L_=[.42,.2,.08],N_=[.92,.95,1],ra=n=>({kind:"reaction",id:n,needs:!!Yt[n].blank});function Tu(n,e){let t=$n.find(h=>h.id===n),s=[],i=Se.solar_radius.value;t.stages.forEach((h,d)=>{let u=h.reactions.map(ra);e==="genchem"&&d===0&&u.unshift({kind:"card",id:"pressure"}),h.id==="silicon"&&u.push({kind:"card",id:"iron_limit"}),s.push({id:h.id,kind:"stage",stageIndex:d,stage:h,items:u,radiusKm:h.radius.value*i,temp:h.surface_temperature.value,name:W.stages[h.id].name,short:W.stages[h.id].short})});let a=t.ending.remnant,r=(h,d)=>({id:h,kind:h,items:d,name:W.endings[h].name,short:W.endings[h].short,ending:!0});if(a==="white dwarf")s.push(r("nebula",[])),s.push(r("whitedwarf",e==="genchem"?[{kind:"card",id:"pauli"}]:[]));else{s.push(r("collapse",[ra("ec1")]));let h=[ra("d1"),ra("d2"),{kind:"card",id:"lightcurve"}];if(e!=="elements")for(let d of W.halflife.questions)h.push({kind:"halflife",id:d.id,needs:!0});s.push(r("supernova",h)),a==="neutron star"?s.push(r("neutronstar",[{kind:"card",id:"neutronstar"}])):s.push(r("blackhole",[{kind:"card",id:"horizon"},...e==="genchem"?[{kind:"card",id:"clock"}]:[]]))}s.push(r("beyond",[{kind:"card",id:"beyond"},ra("n1"),ra("n2")]));let l=[{kind:"card",id:"summary"}];if(e==="elements")for(let h of W.origin_prompts.questions)l.push({kind:"origin",id:h.id,needs:!0});s.push(r("summary",l));for(let h of s){h.dur=h.kind==="stage"?12+1.6*h.items.length:{nebula:16,whitedwarf:13,collapse:11,supernova:16,neutronstar:13,blackhole:14,beyond:9,summary:6}[h.kind];let d=h.items.length,u=h.kind==="stage"?h.stageIndex===0?.12:.34:h.kind==="supernova"?.42:h.kind==="collapse"?.45:.3;h.items.forEach((p,v)=>{p.at=d===1?u:Dl(u,.94,v/(d-1)),p.beat=h,p.key=`${h.id}:${v}`})}let o=s.filter(h=>h.kind==="stage").pop(),c=s[0].radiusKm/1.1;for(let h of s){if(h.K0=c,h.kind==="stage"){let d=h.radiusKm/c;(d<.6||d>1.5)&&(c=h.radiusKm/1.1)}else h.kind==="whitedwarf"?c=fi(t).value/.5:h.kind==="neutronstar"?c=Se.neutron_star_radius.value/.5:h.kind==="blackhole"&&(c=Js(t)/.42);h.K=c}return{star:t,mode:e,beats:s,lastStage:o}}function Js(n){let e=n.ending.remnant_mass.value*Se.solar_mass.value;return 2*Se.gravitational_constant.value*e/Se.speed_of_light.value**2/1e3}function dp(n,e,t){let s=n.star.stages,i=s[e].envelope||"H",a=s.slice(0,e+1).map(l=>l.fuel).filter((l,o)=>!(i!=="H"&&l==="H"&&o<e)),r=[{fuel:i,role:"envelope",outer:1,inner:mr[1],color:i==="H"?L_:(Mu[i]||[.8,.8,.8]).map(l=>l*.55)}];return a.forEach((l,o)=>{let c=o===a.length-1,h=mr[o+1];c&&(h*=t);let d=c?0:mr[o+2],u=Mu[l]||[.8,.8,.8];r.push({fuel:l,role:c?"core":"shell",outer:h,inner:d,color:c?u.map(p=>Math.min(1,p*1.35)):u.map(p=>p*.75)})}),r}var Su=1e-6,gr=class{constructor(e){this.run=e,this.beat=0,this.p=0,this.playing=!1,this.speed=1,this.held=!1,this.pauseAtEquations=!0,this.cutaway=!0,this.reduceMotion=!1,this.look={yaw:0,pitch:0,zoom:1},this.onHold=null,this.onBeatChange=null,this.onEnd=null,this.out={}}get beats(){return this.run.beats}get current(){return this.run.beats[this.beat]}goto(e,t=0){e=Math.max(0,Math.min(this.beats.length-1,e));let s=e!==this.beat;this.beat=e,this.p=wu(t),this.held=!1,s&&(this.look.yaw=0,this.look.pitch=0,this.look.zoom=1),s&&this.onBeatChange&&this.onBeatChange(this.beat)}gotoItem(e){let t=this.beats.indexOf(e.beat);this.goto(t,e.at),this.playing=!1,this.held=!0}next(){return this.beat<this.beats.length-1?(this.goto(this.beat+1,0),!0):(this.p=1,this.playing=!1,!1)}prev(){this.goto(this.p<.05&&this.beat>0?this.beat-1:this.beat,0)}get itemIndex(){let e=this.current.items,t=-1;for(let s=0;s<e.length;s++)this.p>=e[s].at-Su&&(t=s);return t}get item(){let e=this.itemIndex;return e>=0?this.current.items[e]:null}get caption(){let e=this.current;if(e.kind==="stage")return null;let t=W.endings[e.kind].captions,s=t[0][1];for(let[i,a]of t)this.p>=i&&(s=a);return s}get captionPhase(){let e=this.current;if(e.kind==="stage")return this.p<.5?0:1;let t=W.endings[e.kind].captions,s=0;return t.forEach(([i],a)=>{this.p>=i&&(s=a)}),s}frame(e){let t=this.current;if(this.playing){let s=this.p;if(this.p+=e*this.speed/t.dur,this.pauseAtEquations){for(let i of t.items)if(s<i.at-Su&&this.p>=i.at-Su){this.p=i.at,this.playing=!1,this.held=!0,this.onHold&&this.onHold(i);break}}this.p>=1&&(this.p=1,this.beat<this.beats.length-1?(this.goto(this.beat+1,0),this.playing=!0):(this.playing=!1,this.onEnd&&this.onEnd()))}return this.pose()}pose(){let e=this.run,t=this.current,s=this.p,i=e.beats,a=i.filter(u=>u.kind==="stage"),r=e.lastStage,l=fi(e.star).value,o={kmPerUnit:t.K,starVisible:!0,starRadius:0,temp:5772,rgb:null,bright:1,cut:this.cutaway?1:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,remnantPoint:!1,earth:!1,earthRadius:Se.earth_radius.value,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,illustration:!1,earthLabel:!1,view:t.kind,layerLabels:!0},c=this.reduceMotion,h=c?s>=.06?1:0:Vt(Lt(s,.06,.32));if(t.K0!==t.K&&(o.kmPerUnit=Nl(t.K0,t.K,h),s<.5&&(o.zoom={factor:t.K0/t.K})),t.kind==="stage"){let u=t.stageIndex>0?a[t.stageIndex-1]:t,p=c?s>=.06?1:0:Vt(Lt(s,.02,.26));o.starRadius=Nl(u.radiusKm,t.radiusKm,p),o.temp=Nl(u.temp,t.temp,p);let v=t.stageIndex===0||c&&s>=.06?1:c?0:Vt(Lt(s,.08,.3));o.layers=dp(e,t.stageIndex,v),o.notToScale=o.cut>0}else if(t.kind==="nebula"){let u=Vt(Lt(s,.12,.85));o.starRadius=Nl(r.radiusKm,l,u),o.temp=r.temp,o.whiten=Vt(Lt(s,.3,.9)),o.cut=0,o.nebula=Dl(1,1.65,Vt(Lt(s,.05,1)))*(r.radiusKm/o.kmPerUnit),o.nebulaAlpha=Vt(Lt(s,.05,.3))*(1-.35*Vt(Lt(s,.7,1))),o.illustration=!0,s>.8&&(o.starVisible=!1,o.remnant="wd",o.remnantRadius=o.starRadius,o.remnantAlpha=1)}else if(t.kind==="whitedwarf"){o.starVisible=!1,o.cut=0,o.remnant="wd",o.remnantRadius=l,o.remnantAlpha=1,o.remnantPoint=s<.3,o.nebula=1.65*(r.radiusKm/o.kmPerUnit),o.nebulaAlpha=.65*(1-Vt(Lt(s,0,.25)));let u=Vt(Lt(s,.3,.5));o.earth=u>.01,o.earthOffset=l*2.6,o.earthLabel=u>.5}else if(t.kind==="collapse"){o.starRadius=r.radiusKm,o.temp=r.temp,o.layers=dp(e,r.stageIndex,1);let u=o.layers[o.layers.length-1];u.role="shell",u.inner=mr[7];let p=Vt(Lt(s,.04,.3)),v=Vt(Lt(s,.5,.78));o.layers.push({fuel:"Fe",role:"iron",outer:mr[7]*p*(1-.97*v),inner:0,color:Mu.Fe}),o.bright=1+.6*Vt(Lt(s,.85,1)),o.notToScale=o.cut>0}else if(t.kind==="supernova"){o.starRadius=r.radiusKm,o.temp=r.temp,o.starVisible=s<.05,o.cut=0,o.flash=this.reduceMotion?.3*(1-Vt(Lt(s,0,.3))):s<.02?s/.02:1-Lt(s,.02,.16);let u=Lt(s,0,1);o.sn=(.9+.75*Math.pow(u,.6))*(r.radiusKm/o.kmPerUnit),o.snAlpha=Vt(Lt(s,0,.05))*(1-.7*Vt(Lt(s,.4,1))),o.snHeat=1-Vt(Lt(s,.05,.85)),o.glow=0,o.illustration=!0}else if(t.kind==="neutronstar"||t.kind==="blackhole")o.starVisible=!1,o.cut=0,o.glow=0,o.sn=1.65*(r.radiusKm/o.kmPerUnit),o.snAlpha=.3*(1-Vt(Lt(s,0,.12))),o.snHeat=0,t.kind==="neutronstar"?(o.remnant="ns",o.remnantRadius=Se.neutron_star_radius.value,o.remnantAlpha=Vt(Lt(s,.15,.35)),o.remnantPoint=s<.3):(o.bh=s>.2,o.bhRadius=Js(e.star),o.illustration=!0);else{let u=i.find(p=>["whitedwarf","neutronstar","blackhole"].includes(p.kind));o.starVisible=!1,o.cut=0,o.glow=0,o.view=u.kind,u.kind==="whitedwarf"?(o.remnant="wd",o.remnantRadius=l,o.remnantAlpha=1,o.earth=!0,o.earthOffset=l*2.6,o.earthLabel=!0):u.kind==="neutronstar"?(o.remnant="ns",o.remnantRadius=Se.neutron_star_radius.value,o.remnantAlpha=1):(o.bh=!0,o.bhRadius=Js(e.star),o.illustration=!0)}o.rgb=gi(o.temp);let d=Math.max(1,(o.starRadius||Se.solar_radius.value)/Se.solar_radius.value);return o.cellScale=22-18*Math.min(1,Math.log10(d)/3),o.whiten&&(o.rgb=o.rgb.map((u,p)=>Dl(u,N_[p],o.whiten))),this.out=o,o}};function pp(){let n=$n[0].stages[0],e=n.radius.value*Se.solar_radius.value;return{kmPerUnit:e/1.1,starVisible:!0,starRadius:e,temp:n.surface_temperature.value,rgb:gi(n.surface_temperature.value),bright:1,cut:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,view:"start"}}var fp={display:{q:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence="true">(</mo><msub><mi>m</mi><mtext>before</mtext></msub><mo>\u2212</mo><msub><mi>m</mi><mtext>after</mtext></msub><mo fence="true">)</mo></mrow><msup><mi>c</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">(</span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">before</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">after</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;">)</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span></span>',molar:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>E</mi><mtext>per\xA0mol</mtext></msub><mo>=</mo><mi>Q</mi><mo>\xD7</mo><msub><mi>N</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">E_{\\text{per mol}} = Q \\times N_{A}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">per\xA0mol</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">A</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>',horizon:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>r</mi><mi>s</mi></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac></mstyle></mrow><annotation encoding="application/x-tex">r_{s} = \\dfrac{2GM}{c^{2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',wien:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>\u03BB</mi><mi>max</mi><mo>\u2061</mo></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>b</mi><mi>T</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\lambda_{\\max} = \\dfrac{b}{T}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8444em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mtight">m</span><span class="mtight">a</span><span class="mtight">x</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">b</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',ideal_gas:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi><mspace width="1em"/><mo>\u21D2</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>n</mi><mi>R</mi><mi>T</mi></mrow><mi>V</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u21D2</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',halflife:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="false"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo fence="true">)</mo></mrow><mrow><mi>t</mi><mi mathvariant="normal">/</mi><msub><mi>t</mi><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn></mrow></msub></mrow></msup></mrow><annotation encoding="application/x-tex">\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1963em;vertical-align:-0.836em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">0</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.836em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.4779em;vertical-align:-0.35em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size1">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size1">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.1279em;"><span style="top:-3.3029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3448em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5357em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mtight"><span class="mord mtight">1/2</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.3695em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span>',clock:`<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>d</mi><mi>\u03C4</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><msqrt><mrow><mn>1</mn><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><msub><mi>r</mi><mi>s</mi></msub><mi>r</mi></mfrac></mstyle></mrow></msqrt></mrow><annotation encoding="application/x-tex">\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.1132em;">\u03C4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.8953em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5447em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.1076em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.5047em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l0 -0c4,-6.7,10,-10,18,-10 H400000
v40H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M1001 80
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.8953em;"><span></span></span></span></span></span></span></span></span></span>`},inline:{q:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence="true">(</mo><msub><mi>m</mi><mtext>before</mtext></msub><mo>\u2212</mo><msub><mi>m</mi><mtext>after</mtext></msub><mo fence="true">)</mo></mrow><msup><mi>c</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0641em;vertical-align:-0.25em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">(</span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">before</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">after</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;">)</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8141em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span>',molar:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>E</mi><mtext>per\xA0mol</mtext></msub><mo>=</mo><mi>Q</mi><mo>\xD7</mo><msub><mi>N</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">E_{\\text{per mol}} = Q \\times N_{A}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">per\xA0mol</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">A</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>',horizon:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>r</mi><mi>s</mi></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac></mstyle></mrow><annotation encoding="application/x-tex">r_{s} = \\dfrac{2GM}{c^{2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span>',wien:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>\u03BB</mi><mi>max</mi><mo>\u2061</mo></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>b</mi><mi>T</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\lambda_{\\max} = \\dfrac{b}{T}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8444em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mtight">m</span><span class="mtight">a</span><span class="mtight">x</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">b</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span>',ideal_gas:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi><mspace width="1em"/><mo>\u21D2</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>n</mi><mi>R</mi><mi>T</mi></mrow><mi>V</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u21D2</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span>',halflife:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="false"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo fence="true">)</mo></mrow><mrow><mi>t</mi><mi mathvariant="normal">/</mi><msub><mi>t</mi><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn></mrow></msub></mrow></msup></mrow><annotation encoding="application/x-tex">\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1963em;vertical-align:-0.836em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">0</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.836em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.4779em;vertical-align:-0.35em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size1">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size1">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.1279em;"><span style="top:-3.3029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3448em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5357em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mtight"><span class="mord mtight">1/2</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.3695em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span>',clock:`<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>d</mi><mi>\u03C4</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><msqrt><mrow><mn>1</mn><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><msub><mi>r</mi><mi>s</mi></msub><mi>r</mi></mfrac></mstyle></mrow></msqrt></mrow><annotation encoding="application/x-tex">\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.1132em;">\u03C4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.9442em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.4958em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.1076em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.4558em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l0 -0c4,-6.7,10,-10,18,-10 H400000
v40H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M1001 80
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.9442em;"><span></span></span></span></span></span></span></span></span>`}};var Rn=(n,e=!0)=>fp[e?"display":"inline"][n];function Ul(n,e){let t=Yt[n],s=t.blank;if(!s)return null;let i=t[s.side][s.index];if(e==="elements"){let a=i.s==="n"?"free":s.hide==="A"?"neutrons":"protons",r=pr(i),l=a==="free"?W.elements.question_free_neutron:Ue(W.elements["question_"+a],{nuclide:r});return{ask:a,nuclide:r,prompt:l,answer:a==="neutrons"?i.A-i.Z:i.Z,unit:a==="neutrons"?"neutrons":"protons",target:i}}return{ask:s.hide,prompt:W.nuclear["prompt_"+s.hide],answer:s.hide==="A"?i.A:s.hide==="Z"?i.Z:i.s,target:i}}function mp(n){let e=W.halflife.questions.find(o=>o.id===n),t=Se[e.half_life],s=e.half_lives,i={value:+(t.value*s).toFixed(6),unit:t.unit,source:`${s} \xD7 ${e.half_life}`,status:t.status},a={half_life:t,time:mi(i),n:s},r,l;return e.ask==="fraction"?(r=[1,2,3,4].map(o=>({text:`1/${2**o} of the sample`,right:o===s})),l=`1/${2**s} of the sample`):(r=[1,2,3,8].map(o=>({text:mi({value:+(t.value*o).toFixed(6),unit:t.unit}),right:o===s})),l=mi(i)),{id:n,prompt:Ue(e.text,a),options:r,answer:l,why:Ue(e.why,{...a,answer:l})}}function gp(n){let e=W.origin_prompts.questions.find(c=>c.id===n),t=$t[e.element],s=pi[t.Z],i=s.sources.map(c=>gt.categories[c]),a=gt._about.accept_share||0,r=c=>s.sources[0]===c||s.sources.includes(c)&&(!s.shares||(s.shares[c]||0)>=a),l=Object.entries(gt.categories).filter(([c])=>c!=="none").map(([c,h])=>({key:c,name:h,right:r(c)})),o=l.filter(c=>c.right).map(c=>c.name);return{id:n,element:t,prompt:e.text,options:l,sources:i,accepted:o,right:Ue(W.origin_prompts.right,{name:t.name.toLowerCase(),sources:i.join("; ")}),wrong:Ue(W.origin_prompts.wrong,{name:t.name.toLowerCase()})}}var vr=3,sn=(n,e,t)=>{let s=document.createElement(n);return e&&(s.className=e),t!==void 0&&(s.innerHTML=t),s},D_=(n,e)=>"p"in n&&e>0?`+${e}`:Xt(e);function U_(n){return"p"in n?W.particles[n.p].symbol:n.s}function F_(n,e,t,s){let i=ia(n),a=aa(n),r=U_(n),l=n.n>1?`<span class="coef">${n.n}</span>`:"",o=t==="A"?`<input class="blank num" id="${s}" inputmode="numeric" autocomplete="off" aria-label="Mass number of the missing nucleus">`:`<span aria-hidden="true">${i}</span>`,c=t==="Z"?`<input class="blank num" id="${s}" inputmode="numeric" autocomplete="off" aria-label="Atomic number of the missing nucleus">`:`<span aria-hidden="true">${D_(n,a)}</span>`,h=t==="symbol"?`<input class="blank sym" id="${s}" maxlength="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Symbol of the missing nucleus">`:`<span class="s" aria-hidden="true">${r}</span>`,d;if(t){let p=["missing nucleus"];t!=="A"&&p.push(`mass number ${i}`),t!=="Z"&&p.push(`atomic number ${a}`),t!=="symbol"&&p.push(`symbol ${r}`),d=p.join(", ")}else d=`${n.n>1?n.n+" ":""}${pr(n,{side:e})}, mass number ${i}, atomic number ${Xt(a)}`;return`<span class="term${t?" has-blank":""}">${l}<span class="nuc"${t?"":` role="img" aria-label="${oe(d)}"`}>${t?`<span class="sr-only">${oe(d)}:</span>`:""}<span class="az"${t?"":' aria-hidden="true"'}>${o}${c}</span>${t==="symbol"?h:`<span class="s"${t?"":' aria-hidden="true"'}>${r}</span>`}</span></span>`}function yr(n,e,t){let s=i=>n[i].map((a,r)=>F_(a,i,e&&e.side===i&&e.index===r?e.hide:null,t)).join('<span class="op" role="img" aria-label="plus">+</span>');return`<div class="eq">${s("lhs")}<span class="op arrow" role="img" aria-label="yields">\u2192</span>${s("rhs")}</div>`}function vp(n,e,t){let s=(i,a)=>{let r=d=>{let u=0,p=!0;return{text:n[d].map((b,m)=>{let f=e&&e.side===d&&e.index===m&&e.hide===i,A=i==="A"?ia(b):aa(b);if(f){if(t===null)return p=!1,b.n>1?`${b.n} \xD7 ?`:"?";A=t}u+=A*b.n;let C=A<0?`(${Xt(A)})`:i==="Z"&&"p"in b&&A>0?`(+${A})`:String(A);return b.n>1?`${b.n} \xD7 ${C}`:C}).join(" + "),total:p?u:null}},l=r("lhs"),o=r("rhs"),h=l.total!==null&&o.total!==null?l.total===o.total?`<span class="ok"><span class="sr-only">;</span> ${W.nuclear.balanced}</span>`:`<span class="no"><span class="sr-only">;</span> ${W.nuclear.not_balanced}</span>`:"";return`<div class="sumrow"><span class="lbl">${a}<span class="sr-only">:</span></span> <span class="vs">left</span> <span class="side">${l.text} = ${l.total===null?"?":Xt(l.total)}<span class="sr-only">;</span></span> <span class="vs">right</span> <span class="side">${o.text} = ${o.total===null?"?":Xt(o.total)}</span>${h}<span class="sr-only">.</span></div>`};return s("A",W.nuclear.check_A)+s("Z",W.nuclear.check_Z)}var yp=(n,e)=>n[e.side][e.index];function _p(n){let e=n.lhs.reduce((c,h)=>c+xu(h),0),t=n.rhs.reduce((c,h)=>c+xu(h),0),s=e-t,i=s*Se.u_to_MeV.value,a=i*Se.MeV_to_J.value*Se.avogadro.value/1e3,r={value:n.q_MeV,unit:"MeV",source:n.q_note,status:n.q_status},l={value:n.q_kJ_per_mol,unit:"kJ/mol",source:n.q_note,status:n.q_status},o=c=>c.filter(h=>!("p"in h)).map(h=>`${h.n>1?h.n+" \xD7 ":""}${k_(h)} u`).join(" + ");return`<div class="energy">
    <div class="card-label">${W.equation_energy.title}: ${pt(r,{sig:4})} = ${pt(l,{sig:4})}</div>
    <div class="formula">${Rn("q",!1)}</div>
    <p class="live">${W.equation_energy.mass_line}: (${o(n.lhs)}) \u2212 (${o(n.rhs)}) = ${Ge(s,6)} u<br>
    Q = ${Ge(s,6)} u \xD7 ${Ge(Se.u_to_MeV.value,9)} MeV/u = ${Ge(i,4)} MeV</p>
    <div class="formula">${Rn("molar",!1)}</div>
    <p class="live">${Ge(i,4)} MeV \xD7 ${Pt(Se.MeV_to_J.value,4)} J/MeV \xD7 ${Pt(Se.avogadro.value,4)} /mol \xF7 1000 J/kJ = ${Pt(a,4)} kJ/mol</p>
    <p class="note">${i<0?W.equation_energy.absorb+" "+W.cards.endothermic:W.equation_energy.release} ${oe(n.q_note)}</p>
  </div>`}function k_(n){return hr[n.s==="n"?"n":`${n.s}-${n.A}`].mass_u}function xp(n,e,t,s){let i=Yt[n.id],a=sn("div","item-body"),r=i.note?`<p class="note">${oe(i.note)}</p>`:"";return i.blank?e==="elements"?B_(i,a,t,s,r):O_(i,a,t,s,r,e):(a.innerHTML=`${e==="elements"?`<p class="words">${xs(fr(i.lhs,"lhs"))} make ${fr(i.rhs,"rhs")}.</p>`:""}${yr(i,null)}<div class="check">${vp(i,null,null)}</div><p class="note">${W.cards.net}</p>${r}${e==="genchem"?_p(i):""}`,t.done||(t.done=!0,s(t)),a)}function Au(){let n=sn("p","feedback");return n.setAttribute("aria-live","polite"),n}function Fl(n){return n.done?"":n.tries?Ue(W.tries.tries_left,{n:n.tries}):""}function O_(n,e,t,s,i,a){let r=n.blank,l=yp(n,r),o=`blank-${n.id}`,c=r.hide==="A"?l.A:r.hide==="Z"?l.Z:l.s;e.innerHTML=`<p class="prompt" id="${o}-prompt">${W.nuclear["prompt_"+r.hide]}</p>${yr(n,r,o)}`;let h=sn("div","check");h.setAttribute("aria-live","off");let d=sn("div","answer-row"),u=sn("button","btn primary","Check");u.type="button",d.appendChild(u);let p=sn("span","tries muted small");d.appendChild(p);let v=Au();e.append(d,h,v);let b=sn("div","worked");e.appendChild(b),i&&e.insertAdjacentHTML("beforeend",i);let m=sn("div");e.appendChild(m);let f=e.querySelector("input");f.setAttribute("aria-describedby",`${o}-prompt`);let A=()=>{let S=f.value.trim().replace("\u2212","-");return/^[+-]?\d+$/.test(S)?parseInt(S,10):null},C=()=>{let S=r.hide==="symbol"?null:A();h.innerHTML=vp(n,r,S)},y=()=>{let S=n[r.side],g=R=>S.reduce((I,P,O)=>I+(O===r.index?0:(R==="A"?ia(P):aa(P))*P.n),0),w=_u(r.side==="rhs"?n.lhs:n.rhs);return r.hide==="A"?Ue(W.nuclear.worked_A,{left:w.a,others:g("A"),answer:l.A}):r.hide==="Z"?Ue(W.nuclear.worked_Z,{left:Xt(w.z),others:Xt(g("Z")),answer:l.Z}):Ue(W.nuclear.worked_symbol,{answer_z:l.Z,name:Cn(l.s),answer:l.s})},x=S=>{t.done=!0,t.revealed=S,f.value=String(c),f.readOnly=!0,u.disabled=!0,C(),b.innerHTML=`<p class="live">${y()}</p>`,v.innerHTML=S?`<b class="no">${W.tries.revealed}</b>`:`<b class="ok">${W.tries.right}</b>`,a==="genchem"&&(m.innerHTML=_p(n)),p.textContent="",s(t)},M=()=>{if(t.done)return;let S;if(r.hide==="symbol"){let g=f.value.trim();if(!g){v.textContent=W.tries.empty;return}if(S=g.charAt(0).toUpperCase()+g.slice(1).toLowerCase(),S===c)return x(!1);t.tries++;let w=$t[S];v.textContent=(w?Ue(W.nuclear.wrong_symbol,{guess:S,name:w.name,z:w.Z,needed:l.Z}):Ue(W.nuclear.unknown_symbol,{guess:g}))+" "+W.tries.try_again}else{if(S=A(),f.value.trim()===""){v.textContent=W.tries.empty;return}if(S===null){v.textContent=W.tries.whole_number;return}if(S===c)return x(!1);t.tries++;let g=r.hide,w=_u(r.side==="rhs"?n.lhs:n.rhs),R=n[r.side].reduce((P,O,L)=>P+(L===r.index?S*O.n:(g==="A"?ia(O):aa(O))*O.n),0),I={guess:Xt(S),left:Xt(g==="A"?w.a:w.z),right:Xt(R)};r.side==="lhs"&&([I.left,I.right]=[I.right,I.left]),v.textContent=Ue(W.nuclear["wrong_"+g],I)+" "+W.tries.try_again}if(t.tries>=vr)return x(!0);p.textContent=Fl(t),s(t),f.select()};return u.addEventListener("click",M),f.addEventListener("keydown",S=>{S.key==="Enter"&&(S.preventDefault(),M())}),f.addEventListener("input",C),C(),p.textContent=Fl(t),t.done&&x(t.revealed),e}function B_(n,e,t,s,i){let a=n.blank,r=yp(n,a),l=I=>I.filter(P=>"s"in P),o=I=>l(I).map(P=>({n:P.n,z:P.Z,nn:P.A-P.Z})),c=(I,P)=>{let O=I.map(B=>B.n>1?`${B.n} \xD7 ${B[P]}`:`${B[P]}`),L=I.reduce((B,j)=>B+j.n*j[P],0);return`${O.join(" + ")} = ${L}`},h=o(n.lhs),{ask:d,nuclide:u,answer:p,prompt:v}=Ul(n.id,"elements"),b=`count-${n.id}`;e.innerHTML=`<p class="words">${xs(fr(n.lhs,"lhs"))} make ${fr(n.rhs,"rhs")}.</p>
    <div class="counts"><div class="count-head">${W.elements.before}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(h,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(h,"nn")} neutrons</span></div></div>
    <p class="prompt"><label for="${b}">${v}</label></p>`;let m=sn("div","answer-row");m.innerHTML=`<input class="blank num wide" id="${b}" inputmode="numeric" autocomplete="off"><span class="unit">${d==="neutrons"?"neutrons":"protons"}</span>`;let f=sn("button","btn primary","Check");f.type="button",m.appendChild(f);let A=sn("span","tries muted small");m.appendChild(A);let C=Au(),y=sn("div","worked");e.append(m,C,y),i&&e.insertAdjacentHTML("beforeend",i);let x=m.querySelector("input"),M=()=>{let I=[];for(let P of n.rhs)P.p==="positron"&&I.push(W.conversions.positron);for(let P of n.rhs)P.p==="electron"&&I.push(W.conversions.electron_emitted);for(let P of n.lhs)P.p==="electron"&&I.push(W.conversions.electron_captured);return[...new Set(I)].join(" ")},S=()=>{if(d==="free")return W.elements.worked_free_neutron;if(d==="neutrons")return Ue(W.elements.worked_neutrons,{nuclide:xs(u),a:r.A,z:r.Z,answer:p});let I=h.reduce((O,L)=>O+L.n*L.z,0),P=n.rhs.reduce((O,L,B)=>O+(B===a.index||!("s"in L)?0:L.n*L.Z),0);return Ue(W.elements.worked_protons,{left:I,others:P,conversion:M(),answer:p,name:Cn(r.s)})},g=()=>{let I=o(n.rhs);return`<div class="counts"><div class="count-head">${W.elements.after}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(I,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(I,"nn")} neutrons</span></div></div>${yr(n,null)}`},w=I=>{t.done=!0,t.revealed=I,x.value=String(p),x.readOnly=!0,f.disabled=!0;let P=d==="free"?W.elements.right_free_neutron:d==="neutrons"?Ue(W.elements.right_neutrons,{a:r.A,z:r.Z,answer:p}):Ue(W.elements.right_protons,{answer:p,name:Cn(r.s)});C.innerHTML=I?`<b class="no">${W.tries.revealed}</b>`:`<b class="ok">${P}</b>`,y.innerHTML=`${I?`<p class="live">${S()}</p>`:""}${g()}`,A.textContent="",s(t)},R=()=>{if(t.done)return;let I=x.value.trim();if(!I){C.textContent=W.tries.empty;return}if(!/^\d+$/.test(I)){C.textContent=W.tries.whole_number;return}if(parseInt(I,10)===p)return w(!1);t.tries++;let O=d==="neutrons"?W.elements.hint_neutrons:Ue(W.elements.hint_protons,{conversion:M()});if(C.textContent=`${W.tries.try_again} ${d==="free"?"":O}`.trim(),t.tries>=vr)return w(!0);A.textContent=Fl(t),s(t),x.select()};return f.addEventListener("click",R),x.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),R())}),A.textContent=Fl(t),t.done&&w(t.revealed),e}function Eu({prompt:n,options:e,why:t,wrong:s},i,a){let r=sn("div","item-body"),l=`q-${Math.random().toString(36).slice(2,8)}`;r.innerHTML=`<p class="prompt" id="${l}">${n}</p>`;let o=sn("div","options");o.setAttribute("role","group"),o.setAttribute("aria-labelledby",l);let c=Au(),h=sn("p","tries muted small");i.order=i.order||e.map((p,v)=>v).sort(()=>Math.random()-.5);let d=i.order.map(p=>{let v=e[p],b=sn("button","opt",v.html);return b.type="button",b.setAttribute("aria-pressed","false"),b._right=!!v.right,b.addEventListener("click",()=>{if(!i.done){if(v.right)return u(!1,b);if(i.tries++,b.disabled=!0,b.dataset.state="wrong",b.setAttribute("aria-pressed","true"),i.wrongs=[...i.wrongs||[],p],c.innerHTML=`<b class="no">${typeof s=="function"?s(v):s}</b> ${W.tries.try_again}`,i.tries>=vr)return u(!0);h.textContent=Ue(W.tries.tries_left,{n:i.tries}),a(i)}}),o.appendChild(b),{btn:b,o:v,i:p}});function u(p,v){i.done=!0,i.revealed=p;for(let b of d)b.btn.disabled=!0,b.o.right&&(b.btn.dataset.state="right",b.btn.setAttribute("aria-pressed",v?"true":"false"));c.innerHTML=`${p?`<b class="no">${W.tries.revealed}</b>`:`<b class="ok">${W.tries.right}</b>`} ${t}`,h.textContent="",a(i)}if(r.append(o,c,h),i.wrongs)for(let p of d)i.wrongs.includes(p.i)&&(p.btn.disabled=!0,p.btn.dataset.state="wrong");return i.done?u(i.revealed,null):i.tries&&(h.textContent=Ue(W.tries.tries_left,{n:i.tries})),r}var z_=n=>n.sources.filter((e,t)=>t===0||!n.shares||(n.shares[e]||0)>=(gt._about.letter_share||0)),V_=n=>n>=.05?`about ${Math.round(n*100/5)*5}%`:"less than 5%",oa={bigbang:{letter:"B",color:"#74a3e8",pattern:"none"},cosmicray:{letter:"R",color:"#c9a227",pattern:"dots"},lowmass:{letter:"L",color:"#e48d55",pattern:"diag"},massive:{letter:"M",color:"#e8879d",pattern:"cross"},whitedwarf:{letter:"W",color:"#8fc9e8",pattern:"vert"},merger:{letter:"N",color:"#b19ae6",pattern:"rdiag"},none:{letter:"X",color:"#9ea7ae",pattern:"horiz"}};function bp(n){return n===1?[1,1]:n===2?[1,18]:n<=10?[2,n<=4?n-2:n+8]:n<=18?[3,n<=12?n-10:n]:n<=36?[4,n-18]:n<=54?[5,n-36]:n<=86?n>=57&&n<=71?[9,n-54]:[6,n<57?n-54:n-68]:n>=89&&n<=103?[10,n-86]:[7,n<89?n-86:n-100]}function Sp(n,{onSelect:e}={}){let t=ss.has(gt._about.status);n.innerHTML=`
    <div class="pt-head">
      <button type="button" class="btn toggle" id="pt-origin" aria-pressed="false">Color by origin</button>
      ${t?`<span class="badge draft" id="pt-draft" title="${oe(gt._about.source)}">Draft data</span>`:""}
      <span class="muted small pt-key">Number in each cell: atomic number. <span class="mk-made" aria-hidden="true"></span> made by this star \xB7 <span class="mk-rel" aria-hidden="true"></span> released when it dies</span>
    </div>
    <div class="pt-legend" id="pt-legend" hidden></div>
    <div class="pt-scroll"><div class="pt-grid" id="pt-grid" role="group" aria-label="Periodic table. Use the arrow keys to move between elements."></div></div>
    <div class="pt-card" id="pt-card"></div>`;let s=n.querySelector("#pt-grid"),i=n.querySelector("#pt-card"),a=n.querySelector("#pt-legend"),r=n.querySelector("#pt-origin"),l=new Map;for(let x of di){let[M,S]=bp(x.Z),g=document.createElement("button");g.type="button",g.className="pt-el",g.dataset.z=x.Z,g.style.gridRow=String(M),g.style.gridColumn=String(S);let w=pi[x.Z].sources[0];g.dataset.origin=w,g.innerHTML=`<span class="z">${x.Z}</span><span class="sym">${x.symbol}</span><span class="code" aria-hidden="true">${z_(pi[x.Z]).map(R=>oa[R].letter).join("")}</span>`,g.tabIndex=x.Z===1?0:-1,g.addEventListener("click",()=>y(x.Z,!0)),s.appendChild(g),l.set(x.Z,g)}for(let[x,M]of[[6,"57\u201371"],[7,"89\u2013103"]]){let S=document.createElement("span");S.className="pt-gap",S.style.gridRow=String(x),S.style.gridColumn="3",S.textContent=M,S.setAttribute("aria-hidden","true"),s.appendChild(S)}a.innerHTML=Object.entries(gt.categories).map(([x,M])=>`<span class="lg"><i class="sw" data-origin="${x}" aria-hidden="true"></i><b>${oa[x].letter}</b> ${oe(M)}</span>`).join("")+`<span class="muted small">Letters in a cell: each source with at least ${Math.round((gt._about.letter_share||0)*100)}% of the element, largest first. Fill: main source.${gt._about.status==="sourced"?" Shares measured from the chart; see About.":""}${t?" Draft data: written from memory of the published chart, not yet checked.":""}</span>`;let o=new Map(di.map(x=>[x.Z,bp(x.Z)]));function c(x,M,S,g){let w=null,R=1e9;for(let[I,[P,O]]of o){if(S&&Math.sign(P-x)!==S||g&&(P!==x||Math.sign(O-M)!==g))continue;let L=S?Math.abs(P-x)*100+Math.abs(O-M):Math.abs(O-M);L<R&&(R=L,w=I)}return w}s.addEventListener("keydown",x=>{let M=Number(x.target.dataset&&x.target.dataset.z);if(!M)return;let[S,g]=o.get(M),w=null;x.key==="ArrowRight"?w=c(S,g,0,1)||(M<118?M+1:null):x.key==="ArrowLeft"?w=c(S,g,0,-1)||(M>1?M-1:null):x.key==="ArrowDown"?w=c(S,g,1,0):x.key==="ArrowUp"?w=c(S,g,-1,0):x.key==="Home"?w=1:x.key==="End"&&(w=118),w&&(x.preventDefault(),h(w))});function h(x){for(let S of l.values())S.tabIndex=-1;let M=l.get(x);M.tabIndex=0,M.focus()}let d=new Map,u=new Set,p=new Set,v=!1,b=null;r.addEventListener("click",()=>m(!v));function m(x){v=x,r.setAttribute("aria-pressed",String(x)),n.classList.toggle("by-origin",x),a.hidden=!x}function f(x){let M=d.get(x.symbol),S=pi[x.Z].sources.map(w=>gt.categories[w]).join("; "),g=M?Ue(W.periodic.made_at,{stage:M}):u.has(x.symbol)?W.periodic.released_at_end:W.periodic.not_made;return`${x.name}, ${x.symbol}, atomic number ${x.Z}. ${g} Origin: ${S}.`}function A(){for(let x of di){let M=l.get(x.Z);M.classList.toggle("made",d.has(x.symbol)),M.classList.toggle("released",!d.has(x.symbol)&&u.has(x.symbol)),M.setAttribute("aria-label",f(x))}b&&C(b)}function C(x){let M=di[x-1],S=pi[x],g=d.get(M.symbol),w=g?Ue(W.periodic.made_at,{stage:g}):u.has(M.symbol)?W.periodic.released_at_end:W.periodic.not_made,R=t&&Ys()?` <span class="rv">${oe(gt._about.status)}: ${oe(gt._about.source)}</span>`:"";i.innerHTML=`<div class="pt-card-in">
      <div class="big-sym"><span class="z">${M.Z}</span>${M.symbol}</div>
      <div><h3>${oe(M.name)}</h3>
      <p>Atomic number ${M.Z}: ${M.Z} ${M.Z===1?"proton":"protons"} in each nucleus.</p>
      <p>${w}${p.has(M.symbol)?" "+W.periodic.fuel_note:""}</p>
      <p>Cosmic origin, main source first${t?' <span class="badge draft">Draft data</span>':""}:</p>
      <ul class="origin-list">${S.sources.map(I=>`<li><i class="sw" data-origin="${I}" aria-hidden="true"></i><b>${oa[I].letter}</b> ${oe(gt.categories[I])}${S.sources.length>1&&S.shares?` <span class="muted">(${V_(S.shares[I])})</span>`:""}</li>`).join("")}</ul>${S.note?`<p class="small muted">${oe(S.note)}</p>`:""}${R}</div></div>`}function y(x,M){b=x;for(let S of l.values())S.classList.toggle("selected",Number(S.dataset.z)===x);C(x),e&&e(x,M)}return{set(x,M,S){d=x,u=M,p=S||new Set,A()},select:y,setOrigin:m,get originOn(){return v},bySymbol:x=>$t[x]}}var Mp="http://www.w3.org/2000/svg",Jt=(n,e={},t)=>{let s=document.createElementNS(Mp,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},is=(n,e,t,s,i={})=>{let a=Jt("text",{x:e,y:t,...i},n);return a.textContent=s,a},bt={grid:"#2A323A",axis:"#8B949C",ink:"#ECE8DF",ink2:"#A7AFB6",curve:"#E3A535",curve2:"#6FA8E8",surface:"#12161A",neg:"#E0816A"};function H_(n){let e=Math.LN2/Se.ni56_half_life.value,t=Math.LN2/Se.co56_half_life.value,s=Yt.d1.q_MeV,i=Yt.d2.q_MeV,a=Math.exp(-e*n),r=e/(t-e)*(Math.exp(-e*n)-Math.exp(-t*n));return(e*a*s+t*r*i)/(e*s)}function Cu(n){let o=Ue(W.lightcurve.description,{days:"400 days"}),c=Jt("svg",{viewBox:"0 0 380 210",role:"img","aria-label":o},n),h=-3,d=0,u=m=>52+m/400*314,p=m=>14+(d-Math.log10(Math.max(m,1e-6)))/(d-h)*156;for(let m=h;m<=d;m++)Jt("line",{x1:52,x2:366,y1:p(10**m),y2:p(10**m),stroke:bt.grid},c),is(c,46,p(10**m)+4,m===0?"1":`10${Ll(m)}`,{"text-anchor":"end","font-size":12,fill:bt.axis});for(let m=0;m<=400;m+=100)Jt("line",{x1:u(m),x2:u(m),y1:p(10**h),y2:p(10**h)+4,stroke:bt.axis},c),is(c,u(m),188,`${m}`,{"text-anchor":"middle","font-size":12,fill:bt.axis});is(c,418/2,204,W.lightcurve.x,{"text-anchor":"middle","font-size":12,fill:bt.ink2});let v="";for(let m=0;m<=200;m++){let f=m/200*400;v+=`${m?"L":"M"}${u(f).toFixed(1)} ${p(H_(f)).toFixed(1)}`}Jt("path",{d:v,fill:"none",stroke:bt.curve,"stroke-width":2.2},c);for(let[m,f]of[["ni56_half_life","Ni-56"],["co56_half_life","Co-56"]]){let A=Se[m].value,C=u(A);Jt("line",{x1:C,x2:C,y1:14,y2:p(10**h),stroke:bt.curve2,"stroke-dasharray":"3 3"},c),is(c,C+4,26+(f==="Co-56"?14:0),`${f} half-life, ${Ge(A)} ${Se[m].unit}`,{"font-size":11,fill:bt.curve2})}let b=document.createElement("p");return b.className="muted small",b.textContent=`${W.lightcurve.y}. ${o}`,n.appendChild(b),c}function Ru(n){let e={w:372,h:200,l:36,r:14,t:16,b:40,xMax:200},t=Math.log10(e.xMax),s=m=>m<=1?0:Math.sqrt(1-1/m),i=m=>e.l+Math.log10(Math.max(1,Math.min(e.xMax,m)))/t*(e.w-e.l-e.r),a=m=>e.t+(1-m)*(e.h-e.t-e.b),r=m=>Math.pow(10,Math.min(1,Math.max(0,(m-e.l)/(e.w-e.l-e.r)))*t),l=Jt("svg",{viewBox:`0 0 ${e.w} ${e.h}`,role:"slider",tabindex:"0","aria-label":`${W.clockplot.description} Use the left and right arrow keys to read values.`,"aria-valuemin":1,"aria-valuemax":e.xMax,"aria-orientation":"horizontal"},n);for(let m of[0,.5,1])Jt("line",{x1:e.l,x2:e.w-e.r,y1:a(m),y2:a(m),stroke:bt.grid},l),is(l,e.l-8,a(m)+4,m===.5?"0.5":String(m),{"text-anchor":"end","font-size":12,fill:bt.axis});for(let m of[1,2,5,10,20,50,100,200])Jt("line",{x1:i(m),x2:i(m),y1:a(0),y2:a(0)+4,stroke:bt.axis},l),is(l,i(m),e.h-e.b+18,String(m),{"text-anchor":"middle","font-size":12,fill:bt.axis});is(l,(e.l+e.w-e.r)/2,e.h-6,W.clockplot.x,{"text-anchor":"middle","font-size":12,fill:bt.ink2});let o="";for(let m=0;m<=140;m++){let f=m/140,A=Math.pow(10,t*f*f);o+=`${m?"L":"M"}${i(A).toFixed(2)} ${a(s(A)).toFixed(2)}`}Jt("path",{d:o,fill:"none",stroke:bt.curve,"stroke-width":2,"stroke-linejoin":"round"},l);let c=Jt("g",{visibility:"hidden"},l),h=Jt("line",{y1:e.t,y2:a(0),stroke:"#5B6672"},c),d=Jt("circle",{r:4,fill:bt.ink,stroke:bt.surface,"stroke-width":2},c),u=document.createElement("p");u.className="live",u.textContent=`${W.clockplot.y}: move over the plot, or focus it and use the arrow keys.`,n.appendChild(u);let p=10;function v(m){p=Math.min(e.xMax,Math.max(1,m));let f=s(p),A=i(p);c.setAttribute("visibility","visible"),h.setAttribute("x1",A),h.setAttribute("x2",A),d.setAttribute("cx",A),d.setAttribute("cy",a(f)),u.textContent=`At ${Ge(p,3)} horizon radii: a clock runs at ${f.toFixed(3)} seconds per second of a distant clock (\u221A(1 \u2212 1/${Ge(p,3)}) = ${f.toFixed(3)}).`,l.setAttribute("aria-valuenow",Ge(p,3)),l.setAttribute("aria-valuetext",`${Ge(p,3)} horizon radii: a clock runs at ${f.toFixed(3)} seconds per second of a distant clock`)}let b=m=>{let f=l.getBoundingClientRect();return r((m.clientX-f.left)/f.width*e.w)};return l.addEventListener("pointermove",m=>v(b(m))),l.addEventListener("focus",()=>v(p)),l.addEventListener("keydown",m=>{let f=m.shiftKey?.1:.02;m.key==="ArrowLeft"&&(v(Math.pow(10,Math.log10(p)-f)),m.preventDefault()),m.key==="ArrowRight"&&(v(Math.pow(10,Math.log10(p)+f)),m.preventDefault())}),l}function wp(n,e){let t=[];for(let y of e.stages)for(let x of y.reactions)Yt[x].kind!=="net"&&t.push({st:y,r:Yt[x]});let s=380,i=220,a=44,r=8,l=12,o=46,c=Math.max(...t.map(y=>y.r.q_MeV)),h=Math.min(0,...t.map(y=>y.r.q_MeV)),d=Math.ceil(c/2)*2,u=Math.floor(h/2)*2,p=y=>l+(d-y)/(d-u)*(i-l-o),v=(s-a-r)/t.length,b=t.filter(y=>y.r.q_MeV<0).map(y=>y.r.id).join(", "),m=`Bar chart of ${t.length} reaction energies in MeV, by stage. Most are positive (energy released); ${b?`these absorb energy: ${b}`:"none absorb energy"}.`,f=Jt("svg",{viewBox:`0 0 ${s} ${i}`,role:"img","aria-label":m},n);for(let y=u;y<=d;y+=2)Jt("line",{x1:a,x2:s-r,y1:p(y),y2:p(y),stroke:y===0?bt.axis:bt.grid},f),is(f,a-6,p(y)+4,`${Xt(y)}`,{"text-anchor":"end","font-size":11,fill:bt.axis});is(f,10,l+(i-l-o)/2,"MeV",{"font-size":11,fill:bt.ink2,transform:`rotate(-90 10 ${l+(i-l-o)/2})`,"text-anchor":"middle"});let A=null;t.forEach((y,x)=>{let M=y.r.q_MeV,S=a+x*v;Jt("rect",{x:S+1,width:Math.max(1,v-2),y:Math.min(p(M),p(0)),height:Math.abs(p(M)-p(0)),fill:M<0?bt.neg:bt.curve},f).appendChild(Object.assign(document.createElementNS(Mp,"title"),{textContent:`${y.r.id}: ${Ge(M,4)} MeV`})),y.st!==A&&(A=y.st,Jt("line",{x1:S,x2:S,y1:p(u),y2:i-o+6,stroke:bt.grid},f),is(f,S+2,i-o+18,W.stages[y.st.id].short,{"font-size":10.5,fill:bt.ink2}))});let C=document.createElement("p");return C.className="muted small",C.textContent=m,n.appendChild(C),f}var as=n=>document.getElementById(n),G_=n=>n.map(e=>Cn(e)),Tp=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`;function Ap(n,e){let t=new Map;n.beats.forEach((a,r)=>{if(!(a.kind!=="stage"||r>e))for(let l of a.stage.products)t.has(l)||t.set(l,W.stages[a.stage.id].name.toLowerCase())});let s=n.beats.findIndex(a=>a.kind==="nebula"||a.kind==="supernova"),i=new Set;if(e>=s)for(let a of gt.elements)a.sources.includes(n.star.origin_category)&&!t.has(a.symbol)&&i.add(a.symbol);return{made:t,released:i,fuel:new Set([n.star.stages[0].fuel])}}function Ep({mode:n,onGoto:e,onChange:t,reachedEnd:s=()=>!1}){let i=document.querySelector(".panel"),a=["star","eq","table"].concat(n==="genchem"?["energy","light"]:[]);for(let N of["energy","light"]){let F=as("tab-"+N);F&&(F.hidden=!a.includes(N))}let r="star",l=!1;function o(N,F=!1){r=N;for(let $ of a){let H=$===N,se=as("tab-"+$);se.setAttribute("aria-selected",H?"true":"false"),se.tabIndex=H?0:-1,as("panel-"+$).hidden=!H,H&&F&&se.focus()}}a.forEach((N,F)=>{let $=as("tab-"+N);$.addEventListener("click",()=>{l=!0,o(N)}),$.addEventListener("keydown",H=>{H.key==="ArrowRight"&&(l=!0,o(a[(F+1)%a.length],!0),H.preventDefault()),H.key==="ArrowLeft"&&(l=!0,o(a[(F+a.length-1)%a.length],!0),H.preventDefault())})}),o("star");let c=Sp(as("panel-table")),h=null,d=null,u=null,p=-1,v=null,b=()=>h.state,m=N=>{let F=h.state.get(N.key);return F||(F={tries:0,done:!1,revealed:!1},h.state.set(N.key,F)),F},f=as("eq-now"),A=as("eq-list");function C(N){let F=N.beat,$=F.items.indexOf(N)+1,H=F.items.length,se=`${F.name} \xB7 ${$} of ${H}`;return N.kind==="reaction"?{where:se,title:Yt[N.id].label}:N.kind==="card"?{where:se,title:N.id==="summary"?W.endings.summary.name:W.cards[N.id].title}:N.kind==="halflife"?{where:se,title:"Half-life"}:{where:se,title:"Where it came from"}}function y(N,F){u=N;let $=m(N),H=document.createElement("div");H.className="card"+(F?" focus":""),H.dataset.key=N.key;let{where:se,title:le}=C(N);H.innerHTML=`<div class="card-where muted small">${oe(se)}</div><h3 class="card-label">${oe(le)}</h3>`;let Ee=document.createElement("div");Ee.className="after-actions";let Ae=()=>{if(Ee.replaceChildren(),!N.needs||!$.done||!s()||N.beat===h.beats[h.beats.length-1])return;let te=S().filter(Me=>Me.needs&&Me!==N&&!(h.state.get(Me.key)||{}).done),me=te[0]||h.beats[h.beats.length-1].items[0],ke=document.createElement("button");ke.type="button",ke.className="btn small-btn",ke.textContent=te.length?`Next open item (${te.length} left): ${C(me).where}: ${C(me).title}`:"All done: back to the summary",ke.addEventListener("click",()=>{e&&e(me)}),Ee.appendChild(ke)},We=()=>{M(),Ae(),t&&t(N,$)},G;N.kind==="reaction"?G=xp(N,n,$,We):N.kind==="card"?G=g(N,$,We):N.kind==="halflife"?G=R(N,$,We):G=I(N,$,We),H.appendChild(G),H.appendChild(Ee),Ae(),f.replaceChildren(H),M()}function x(N){if(!N){u&&u.beat!==d.current&&(u=null,f.innerHTML=`<p class="muted">${oe(W.cards.no_item)}</p>`);return}if(N===u){let $=f.firstElementChild;$&&$.classList.toggle("focus",!0);return}let F=f.firstElementChild;if(F&&u&&F.contains(document.activeElement)&&!m(u).done){v=N;return}v=null,y(N,!0),l||o("eq")}document.addEventListener("focusout",()=>setTimeout(()=>{if(v&&!f.contains(document.activeElement)){let N=v;v=null,y(N,N===d.item)}},0));function M(){if(!h)return;let N=[];for(let F of h.beats){if(!F.items.length)continue;let $=F.items.map(H=>{let se=h.state.get(H.key),le=se&&se.done,Ee=H.needs?le?se.revealed?"shown":"done":"to do":le?"read":"not yet",{title:Ae}=C(H);return`<li><button type="button" class="itembtn${H===u?" current":""}" data-key="${H.key}"><span class="st st-${Ee.replace(" ","")}">${Ee}<span class="sr-only">:</span></span>${oe(Ae)}</button></li>`}).join("");N.push(`<li class="grp"><span class="grp-name">${oe(F.name)}</span><ul>${$}</ul></li>`)}A.innerHTML=`<ul class="itemlist">${N.join("")}</ul>`}A.addEventListener("click",N=>{let F=N.target.closest(".itembtn");if(!F)return;let $=S().find(H=>H.key===F.dataset.key);$&&e&&e($)});let S=()=>h.beats.flatMap(N=>N.items);function g(N,F,$){let H=document.createElement("div");H.className="item-body";let se=W.cards[N.id],le=h.star;if(N.id==="summary")H.innerHTML=P(),O(H);else{if(H.innerHTML=`<p>${Ue(se.text,{},{html:!0})}</p>`,N.id==="pressure"&&H.insertAdjacentHTML("beforeend",`<div class="formula">${Rn("ideal_gas")}</div><p class="note">${Ue(se.after,{},{html:!0})}</p>`),N.id==="pauli"&&H.insertAdjacentHTML("beforeend",`<p class="note">${Ue(se.after,{},{html:!0})}</p><p class="live">Limit: ${pt(Se.chandrasekhar_limit)}. This white dwarf: ${pt(le.ending.remnant_mass)}.</p>`),N.id==="iron_limit"&&n==="genchem"){let Ee=document.createElement("div");Ee.className="chart",Ee.innerHTML=`<h4 class="card-label">${oe(W.cards.iron_chart.title)}</h4><p class="note">${oe(W.cards.iron_chart.text)}</p>`,wp(Ee,le),H.appendChild(Ee)}if(N.id==="lightcurve"){let Ee=document.createElement("div");Ee.className="chart",Cu(Ee),H.appendChild(Ee)}if(N.id==="horizon"&&H.insertAdjacentHTML("beforeend",w()),N.id==="neutronstar"&&H.insertAdjacentHTML("beforeend",`<p class="live">Mass: ${pt(le.ending.remnant_mass)}. Radius: about ${pt(Se.neutron_star_radius)}.</p>`),N.id==="clock"){H.insertAdjacentHTML("beforeend",`<div class="formula">${Rn("clock")}</div>`);let Ee=document.createElement("div");Ee.className="chart plot",Ru(Ee),H.appendChild(Ee)}}return(!F.done||N.id==="summary")&&(F.done=!0,setTimeout($,0)),H}function w(){let N=h.star,F=N.ending.remnant_mass,$=Js(N),H=Se.gravitational_constant,se=Se.speed_of_light,le=Se.solar_mass;return`<div class="formula">${Rn("horizon")}</div>
      <p class="live">M = ${pt(F)} \xD7 ${Pt(le.value,6)} kg = ${Pt(F.value*le.value,4)} kg<br>
      r<sub>s</sub> = 2 \xD7 ${Pt(H.value,5)} m<sup>3</sup> kg<sup>\u22121</sup> s<sup>\u22122</sup> \xD7 ${Pt(F.value*le.value,4)} kg \xF7 (${Ge(se.value,9)} m/s)<sup>2</sup> = ${Ge($*1e3,4)} m = ${Ge($,3)} km</p>
      <p class="note">Check: ${pt(Se.horizon_radius_per_solar_mass)} \xD7 ${Ge(F.value)} = ${Ge(Se.horizon_radius_per_solar_mass.value*F.value,3)} km.</p>`}function R(N,F,$){let H=mp(N.id),se=H.options.map(Ee=>({html:oe(Ee.text),right:Ee.right})),le=Eu({prompt:oe(H.prompt),options:se,why:H.why,wrong:"Not quite."},F,$);return le.insertAdjacentHTML("afterbegin",`<div class="formula">${Rn("halflife")}</div>`),le}function I(N,F,$){let H=gp(N.id),se=H.options.map(Ae=>({html:`<i class="sw" data-origin="${Ae.key}" aria-hidden="true"></i><b>${oa[Ae.key].letter}</b> ${oe(Ae.name)}`,right:Ae.right})),le=ss.has(gt._about.status)?' <span class="badge draft">Draft data</span>':"";return Eu({prompt:oe(H.prompt)+le,options:se,why:H.right,wrong:H.wrong},F,$)}function P(){let{made:N,released:F}=Ap(h,h.beats.length),$=[...N.keys()],H=[...F],se=new Map;for(let G of gt.elements){if(N.has(G.symbol)||F.has(G.symbol)||G.sources.length===1&&G.sources[0]==="none")continue;let te=G.sources[0];se.has(te)||se.set(te,[]),se.get(te).push(G.symbol)}let le=G=>`<span class="chip-el" title="${oe($t[G].name)}">${G}</span>`,Ee=ss.has(gt._about.status)?' <span class="badge draft">Draft data</span>':"",Ae=S().filter(G=>G.needs&&!(h.state.get(G.key)||{}).done),We=Ae.length?`<div class="open"><p><b>${Ae.length} ${Ae.length===1?"item is":"items are"} still open.</b> Finish ${Ae.length===1?"it":"them"} to complete this star:</p><ul>${Ae.slice(0,5).map(G=>`<li><button type="button" class="btn small-btn" data-goto="${G.key}">${oe(C(G).where)}: ${oe(C(G).title)}</button></li>`).join("")}</ul>${Ae.length>5?`<p class="small muted">and ${Ae.length-5} more, listed under \u201CEverything in this run\u201D.</p>`:""}</div>`:"";return`<p>${oe(W.summary.made)}</p><p class="chips">${$.map(le).join("")}</p>
      <p class="muted small">${oe(Tp(G_($)))}.</p>
      <p>${Ue(W.summary.released,{category:oe(gt.categories[h.star.origin_category])})}${Ee}</p><p class="chips">${H.map(le).join("")}</p>
      <p>${oe(W.summary.cannot)}${Ee}</p>
      ${[...se.entries()].map(([G,te])=>`<div class="grp-cannot"><span class="lg"><i class="sw" data-origin="${G}" aria-hidden="true"></i><b>${oa[G].letter}</b> ${oe(gt.categories[G])}</span><p class="chips">${te.map(le).join("")}</p></div>`).join("")}
      <p class="muted small">${oe(W.summary.none_category)}</p>
      ${We}<div id="finish-note"></div>`}function O(N){N.addEventListener("click",F=>{let $=F.target.closest("[data-goto]");if(!$)return;let H=S().find(se=>se.key===$.dataset.goto);H&&e&&e(H)})}function L(N){let F=h.star,$=as("star-info"),H=`${oe(F.label)}: ${oe(F.like)}`;if(N.kind==="stage"){let se=N.stage,le=$t[se.fuel],Ee=Se.keV_to_K.value,Ae=se.core_temperature.value/Ee,We=se.radius.value*Se.solar_radius.value;$.innerHTML=`<div class="card focus-able" data-focus="stage">
        <div class="card-where muted small">${H}</div>
        <h3 class="card-label">${oe(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Fuel</span><span class="num">${oe(le.name)} (${le.symbol})</span></div>
          <div class="row"><span class="name">Products</span><span class="num">${oe(Tp(se.products.map(G=>$t[G].name)))}</span></div>
          <div class="row"><span class="name">Core temperature</span><span class="num">${pt(se.core_temperature)}</span></div>
          <div class="row"><span class="name">Time spent in this stage</span><span class="num">${pt(se.duration)}</span></div>
          <div class="row"><span class="name">Radius of the star</span><span class="num">${pt(se.radius)}</span></div>
          <div class="row"><span class="name">Surface temperature</span><span class="num">${pt(se.surface_temperature)}</span></div>
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        <p class="live">Radius: ${Ge(se.radius.value)} \xD7 ${pt(Se.solar_radius)} = ${Ge(We,4)} km</p>
        ${n==="genchem"?`<p class="live">Core temperature as an energy: ${Ge(se.core_temperature.value,3)} K \xF7 ${pt(Se.keV_to_K)} = ${Ge(Ae,3)} keV</p>`:""}
        <p class="note">${oe(se.remark||W.stages[se.id].remark)}${se.note?" "+oe(se.note):""}</p>
      </div>`}else{let se=F.ending,le="";if(["whitedwarf","beyond","summary","nebula"].includes(N.kind)&&se.remnant==="white dwarf"&&(le=`<div class="row"><span class="name">Radius</span><span class="num">${pt(fi(F))}</span></div><div class="row"><span class="name">Earth's radius, for size</span><span class="num">${pt(Se.earth_radius)}</span></div>`),se.remnant==="neutron star"&&["neutronstar","beyond","summary"].includes(N.kind)&&(le=`<div class="row"><span class="name">Radius</span><span class="num">${pt(Se.neutron_star_radius)}</span></div>`),se.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)&&(le=`<div class="row"><span class="name">Horizon radius</span><span class="num">${Ge(Js(F),3)} km</span></div>`),$.innerHTML=`<div class="card">
        <div class="card-where muted small">${H}</div>
        <h3 class="card-label">${oe(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Ending</span><span class="num">${oe(xs(se.event))}, leaving a ${oe(se.remnant)}${ss.has(se.status)&&Ys()?` <span class="rv">${se.status}: ${oe(se.source)}</span>`:""}</span></div>
          <div class="row"><span class="name">Mass of the remnant</span><span class="num">${pt(se.remnant_mass)}</span></div>
          ${le}
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        ${se.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)?w():""}
      </div>`,se.remnant!=="white dwarf"&&["supernova","neutronstar","blackhole","beyond","summary"].includes(N.kind)){let Ee=document.createElement("div");Ee.className="card",Ee.innerHTML=`<h3 class="card-label">${oe(W.cards.lightcurve.title)}</h3><p class="note">${Ue(W.cards.lightcurve.text,{},{html:!0})}</p>`;let Ae=document.createElement("div");Ae.className="chart",Cu(Ae),Ee.appendChild(Ae),$.appendChild(Ee)}if(n==="genchem"&&se.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)){let Ee=document.createElement("div");Ee.className="card",Ee.innerHTML=`<h3 class="card-label">${oe(W.cards.clock.title)}</h3><p class="note">${oe(W.cards.clock.text)}</p><div class="formula">${Rn("clock")}</div>`;let Ae=document.createElement("div");Ae.className="chart plot",Ru(Ae),Ee.appendChild(Ae),$.appendChild(Ee)}}as("scale-text").textContent=B}let B="\u2026";function j(N){if(N===B)return;B=N;let F=as("scale-text");F&&(F.textContent=N)}function K(){let N=d.beat,{made:F,released:$,fuel:H}=Ap(h,N);c.set(F,$,H)}return{periodic:c,showTab:o,setScale:j,setRun(N,F){h=N,d=F,u=null,p=-1,v=null,h.state||(h.state=new Map),f.innerHTML="",M()},update(){d.beat!==p&&(p=d.beat,l=!1,L(d.current),K()),x(d.item)},beatChanged(){l=!1},currentDone(){let N=d.item;return!N||!N.needs||m(N).done},focusAnswer(){o("eq");let N=f.querySelector("input:not([readonly]), .opt:not([disabled])");N&&N.focus()},showItem(N){y(N,N===d.item),o("eq")},allDone(){return S().every(N=>!N.needs||m(N).done)},refreshSummary(){u&&u.kind==="card"&&u.id==="summary"&&y(u,!0)},get tab(){return r}}}var W_=.1;function Cp(n,{onPick:e}){let t=null,s=[],i=[];function a(c){t=c;let d=t.beats.filter(b=>b.kind==="stage").map(b=>Math.log10(hp(b.stage.duration)/W_));n.innerHTML=`<div class="tl-row"><div class="tl-stages" role="group" aria-label="Stages, widths on a log scale of time"></div><div class="tl-ends" role="group" aria-label="The ending"></div></div>
      <div class="tl-key muted small"><span class="tl-decade" aria-hidden="true"></span><span>Stage widths are on a log scale: the bracket is a factor of 10 in time. The ending is not on the time scale.</span></div>`;let u=n.querySelector(".tl-stages"),p=n.querySelector(".tl-ends");s=[],i=[],t.beats.forEach((b,m)=>{let f=document.createElement("button");f.type="button",f.className="tl-seg"+(b.kind==="stage"?"":" end");let A=b.kind==="stage"?mi(b.stage.duration):"",C=b.kind==="stage"&&ss.has(b.stage.duration.status)&&Ys()?"\u2691 ":"";f.innerHTML=`<span class="fill" aria-hidden="true"></span><span class="t">${oe(b.short)}</span>${A?`<span class="d">${C}${oe(A)}</span>`:""}`,f.setAttribute("aria-label",`${b.name}${A?`, ${A}`:""}`),f.addEventListener("click",()=>e(m)),b.kind==="stage"?(f.style.flexGrow=String(d[b.stageIndex]),u.appendChild(f)):p.appendChild(f),s.push(f),i.push(f.querySelector(".fill"))});let v=()=>{let b=u.firstElementChild,m=n.querySelector(".tl-decade");m&&b&&b.clientWidth&&(m.style.width=`${Math.max(6,b.getBoundingClientRect().width/d[0])}px`)};requestAnimationFrame(v),n._ro||(n._ro=new ResizeObserver(()=>n._sizeKey&&n._sizeKey()),n._ro.observe(n)),n._sizeKey=v}let r=-1,l=-1;function o(c,h){c!==r&&(s.forEach((u,p)=>{u.classList.toggle("done",p<c),u.classList.toggle("current",p===c),p===c?u.setAttribute("aria-current","step"):u.removeAttribute("aria-current"),i[p].style.transform=`scaleX(${p<c?1:0})`}),r=c,l=-1);let d=Math.round(h*200)/200;d!==l&&(l=d,i[c].style.transform=`scaleX(${d})`)}return{build:a,update:o}}function Rp(n,e,t){let s=n.sampleRate,i=s*4,a=n.createBuffer(1,i,s),r=a.getChannelData(0),l=()=>(t=t*16807%2147483647)/2147483647*2-1,o=0,c=0;for(let d=0;d<i;d++){let u=l();e==="brown"?(o=(o+.02*u)/1.02,r[d]=o):r[d]=u,c=Math.max(c,Math.abs(r[d]))}for(let d=0;d<i;d++)r[d]/=c;let h=Math.round(s*.05);for(let d=0;d<h;d++){let u=d/h;r[d]=r[d]*u+r[i-h+d]*(1-u)}return a}var $_={hydrogen:55,helium:61.7,carbon:69.3,neon:77.8,oxygen:87.3,silicon:98,collapse:98,nebula:49,whitedwarf:220,supernova:41.2,neutronstar:196,blackhole:32.7,beyond:110,summary:110};function Ip(){let n=null,e=null,t=null,s=null,i=null,a={},r="",l=-1,o={on:!1,ready:!1,async enable(){let u=window.AudioContext||window.webkitAudioContext;return u?(n||d(new u),n.state==="suspended"&&await n.resume().catch(()=>{}),o.ready=n.state==="running",o.ready):!1},update(u,p,v,b){if(!n)return;let m=n.currentTime,f=u==="stage"?b:u,A=(S,g,w=.3)=>S.setTargetAtTime(g,m,w);A(e.gain,o.on?.9:0,.1);let C=$_[f]||55;A(a.humA.frequency,C,.8),A(a.humB.frequency,C*1.5*1.003,.8);let y=["hydrogen","helium","carbon","neon","oxygen","silicon"].indexOf(f);A(a.trem.frequency,y>=0?.25+.35*y:.2,1),A(a.humFilter.frequency,y>=0?220+80*y:260,1);let x=v?1:.55,M=u==="stage"||u==="collapse";A(a.hum.gain,(M?.32:u==="blackhole"?.4:u==="neutronstar"||u==="whitedwarf"?.08:u==="nebula"?.18:.12)*x),A(a.rumble.gain,(M?.22:u==="blackhole"?.3:.05)*x*(u==="collapse"?1+2*Math.max(0,p-.45):1)),A(a.wind.gain,u==="nebula"?.2*Math.sin(Math.PI*Math.min(1,p))*x:u==="supernova"?.25*(1-p)*x:0,.5),u==="collapse"&&p>.5&&A(a.humA.frequency,C*(1-.6*Math.min(1,(p-.5)/.3)),.2),u==="supernova"&&p<.05&&r!=="supernova"&&o.on&&h(),u!==r&&(r=u)},beat(){},hold(){c([660,990],.09,.5,"sine")},right(){c([660],.1,.16,"sine"),setTimeout(()=>c([880],.1,.25,"sine"),110)},wrong(){c([196],.12,.22,"triangle")},reveal(){c([523],.1,.4,"sine")}};function c(u,p,v,b){if(!n||!o.on||n.state!=="running")return;let m=n.currentTime;for(let f of u){let A=n.createOscillator(),C=n.createGain();A.type=b,A.frequency.value=f,C.gain.setValueAtTime(0,m),C.gain.linearRampToValueAtTime(p,m+.01),C.gain.exponentialRampToValueAtTime(1e-4,m+v),A.connect(C),C.connect(t),A.start(m),A.stop(m+v+.05)}}function h(){if(!n||n.state!=="running")return;let u=n.currentTime;if(u-l<2)return;l=u;let p=n.createBufferSource();p.buffer=i;let v=n.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(900,u),v.frequency.exponentialRampToValueAtTime(60,u+3.5);let b=n.createGain();b.gain.setValueAtTime(0,u),b.gain.linearRampToValueAtTime(.9,u+.04),b.gain.exponentialRampToValueAtTime(.001,u+4),p.connect(v),v.connect(b),b.connect(e),p.start(u),p.stop(u+4.2)}function d(u){n=u;let p=n.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=4,p.connect(n.destination),e=n.createGain(),e.gain.value=0,e.connect(p),t=n.createGain(),t.gain.value=1,t.connect(e),s=Rp(n,"white",777),i=Rp(n,"brown",4242);let v=(S,g=1)=>{let w=n.createBufferSource();return w.buffer=S,w.loop=!0,w.playbackRate.value=g,w.start(),w},b=(S,g,w=.7)=>{let R=n.createBiquadFilter();return R.type=S,R.frequency.value=g,R.Q.value=w,R},m=(S=0)=>{let g=n.createGain();return g.gain.value=S,g},f=(...S)=>{for(let g=0;g<S.length-1;g++)S[g].connect(S[g+1]);return S[S.length-1]};a.humA=n.createOscillator(),a.humA.type="triangle",a.humA.frequency.value=55,a.humB=n.createOscillator(),a.humB.type="sine",a.humB.frequency.value=82.5,a.humFilter=b("lowpass",240);let A=m(.75);a.trem=n.createOscillator(),a.trem.frequency.value=.25;let C=m(.25);a.trem.connect(C),C.connect(A.gain),a.trem.start(),a.hum=m(),a.humA.connect(a.humFilter),a.humB.connect(a.humFilter),f(a.humFilter,A,a.hum,e),a.humA.start(),a.humB.start(),a.rumble=m(),f(v(i,.7),b("lowpass",120),a.rumble,e);let y=b("bandpass",500,.8),x=n.createOscillator();x.frequency.value=.11;let M=m(180);x.connect(M),M.connect(y.frequency),x.start(),a.wind=m(),f(v(s,.95),y,a.wind,e)}return o}var q_="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Iu(n){n=(n||"").trim().toLowerCase().replace(/ /g,"");let e=n.indexOf("@");return e>=0?n.slice(0,e):n}function Z_(n){let e=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),t=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),s=n.length,i=s+9+63>>6<<6,a=new Uint8Array(i);a.set(n),a[s]=128;let r=s*8,l=new DataView(a.buffer);l.setUint32(i-4,r>>>0),l.setUint32(i-8,Math.floor(r/4294967296));let o=new Uint32Array(64),c=(d,u)=>d>>>u|d<<32-u;for(let d=0;d<i;d+=64){for(let y=0;y<16;y++)o[y]=l.getUint32(d+y*4);for(let y=16;y<64;y++){let x=c(o[y-15],7)^c(o[y-15],18)^o[y-15]>>>3,M=c(o[y-2],17)^c(o[y-2],19)^o[y-2]>>>10;o[y]=o[y-16]+x+o[y-7]+M>>>0}let[u,p,v,b,m,f,A,C]=t;for(let y=0;y<64;y++){let x=C+(c(m,6)^c(m,11)^c(m,25))+(m&f^~m&A)+e[y]+o[y]>>>0,M=(c(u,2)^c(u,13)^c(u,22))+(u&p^u&v^p&v)>>>0;C=A,A=f,f=m,m=b+x>>>0,b=v,v=p,p=u,u=x+M>>>0}t[0]=t[0]+u>>>0,t[1]=t[1]+p>>>0,t[2]=t[2]+v>>>0,t[3]=t[3]+b>>>0,t[4]=t[4]+m>>>0,t[5]=t[5]+f>>>0,t[6]=t[6]+A>>>0,t[7]=t[7]+C>>>0}let h=new Uint8Array(32);for(let d=0;d<8;d++)new DataView(h.buffer).setUint32(d*4,t[d]);return h}function X_(n,e,t,s){let i=s&&s.length?"|"+s.join("|"):"",a=Z_(new TextEncoder().encode(e+"|"+Iu(t)+i)),r=0n;for(let o=0;o<5;o++)r=r<<8n|BigInt(a[o]);let l="";for(let o=0;o<8;o++)l+=q_[Number(r>>BigInt(35-5*o)&31n)];return`${n}-${l.slice(0,4)}-${l.slice(4)}`}var Pp=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function Lp(n,e,t,s,i){return X_(n,e,t,[n,Math.round(s*2),i])}var Sn=n=>document.getElementById(n);function Np({progress:n}){let e=!!bn.features.completion_code,t=Sn("codedlg"),s=null;function i(a){if(!e)return;s=a;let r=bn.modes[a],l=r.extra_credit_points;t.innerHTML=`<div class="dlg">
      <div class="eyebrow accent">${oe(r.label)}</div>
      <h2 id="code-title">Completion code</h2>
      <p>You finished all ${_s.length} stars in this mode: ${l} ${l===1?"point":"points"} of extra credit.</p>
      <label for="code-user">Your course username (the one you sign in with, not your email):</label>
      <div class="answer-row"><input id="code-user" class="blank wide code-user" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="btn primary" id="code-go">Show my code</button></div>
      <p id="code-err" class="no" aria-live="polite"></p>
      <div id="code-out" hidden aria-live="polite">
        <p>Your code for <b id="code-name"></b>:</p>
        <p class="code-val" id="code-val"></p>
        <p class="muted" id="code-meta"></p>
        <p>Enter your course username and this code in the course assignment.</p>
      </div>
      ${bn.features.code_registered?"":'<p class="warnbox">This tool\u2019s code is not registered in the instructor\u2019s checker yet.</p>'}
      <p class="small muted">Your username is used only to make the code on this page. It is not saved or sent anywhere.</p>
      <button type="button" class="btn" id="code-close">Close</button>
    </div>`;let o=Sn("code-user"),c=()=>{let h=o.value.trim(),d=Iu(h);if(d.length<2){Sn("code-err").textContent="Type your course username first.",Sn("code-out").hidden=!0;return}Sn("code-err").textContent="";let u=Pp(new Date);Sn("code-val").textContent=Lp(r.code_prefix,r.code_secret,d,l,u),Sn("code-name").textContent=d,Sn("code-meta").textContent=`${l} ${l===1?"point":"points"} \xB7 ${u}`,Sn("code-out").hidden=!1};Sn("code-go").addEventListener("click",c),o.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),c())}),Sn("code-close").addEventListener("click",()=>t.close()),t.addEventListener("close",()=>{t.innerHTML=""},{once:!0}),t.showModal?t.showModal():t.setAttribute("open",""),o.focus()}return{enabled:e,open:i,allDone:a=>_s.every(r=>n[a].includes(r.id)),note(a,r,l){let o=Sn("finish-note");if(!o)return;if(!r){o.innerHTML="";return}let c=_s.filter(p=>n[l].includes(p.id)).length,h=c===_s.length,d=a.star.optional?" This is an extra star: the completion code does not need it.":"";o.innerHTML=`<p><b class="ok">This star is finished in this mode.</b>${d} Stars finished in this mode${d?" that the code needs":""}: ${c} of ${_s.length}.</p>
        ${h&&e?'<button type="button" class="btn primary" id="btn-code">Get your completion code</button>':""}
        ${h?"":'<p class="small muted">Pick another star in the top bar to go on.</p>'}`;let u=Sn("btn-code");u&&u.addEventListener("click",()=>i(l))}}}var Y_="http://www.w3.org/2000/svg",an=(n,e={},t)=>{let s=document.createElementNS(Y_,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},vi=(n,e,t,s,i={})=>{let a=an("text",{x:e,y:t,...i},n);return a.textContent=s,a},J_=n=>"#"+n.map(e=>Math.round(255*Math.min(1,Math.max(0,e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)))).map(e=>e.toString(16).padStart(2,"0")).join("");function Dp({host:n,light:e}){let t=null,s=-1,i=null;function a(){let h=Yt.ppnet,d=h.lhs[0].n,u=Se.hydrogen_fusion_energy.value,p=u*Se.MeV_to_J.value*Se.avogadro.value/1e3,v=d*Se.hydrogen_molar_mass.value,b=p/v,m=Se.h2_combustion_molar.value/Se.h2_molar_mass.value,f=b/m,A=W.energy;n.innerHTML=`<p>${oe(A.intro)}</p>
      <div class="card"><h3 class="card-label">${oe(A.fusion_title)}</h3>
        <p class="small muted">${oe(A.equation_line)}:</p>${yr(h,null)}
        <p>${Ue(A.fusion_step1,{},{html:!0})}</p>
        <p>${oe(A.fusion_step2)}</p>
        <div class="formula">${Rn("molar")}</div>
        <p class="live">${Ge(u,4)} MeV \xD7 ${Pt(Se.MeV_to_J.value,10)} J/MeV \xD7 ${Pt(Se.avogadro.value,9)} /mol \xF7 1000 J/kJ<br>= ${Pt(p,4)} kJ per mole of helium-4</p>
        <p class="small">${oe(A.data_says)} ${pt(Se.hydrogen_fusion_per_mol_he)}.</p>
        <p>${Ue(A.fusion_step3,{n:d})}</p>
        <p class="live">${d} \xD7 ${pt(Se.hydrogen_molar_mass)} = ${Ge(v,6)} g of hydrogen per mole of helium-4<br>
          ${Pt(p,4)} kJ \xF7 ${Ge(v,6)} g = ${Pt(b,4)} kJ/g</p>
        <p class="small">${oe(A.data_says)} ${pt(Se.hydrogen_fusion_per_g_h)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${oe(A.burn_title)}</h3>
        <p>${Ue(A.burn_step1,{},{html:!0})}</p>
        <p>${Ue(A.burn_step2,{},{html:!0})}</p>
        <p class="live">${Ge(Se.h2_combustion_molar.value,4)} kJ/mol \xF7 ${Ge(Se.h2_molar_mass.value,6)} g/mol = ${Ge(m,4)} kJ/g</p>
        <p class="small">${oe(A.data_says)} ${pt(Se.h2_combustion_per_g)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${oe(A.ratio_title)}</h3>
        <p>${oe(A.ratio)}</p>
        <p class="live">${Pt(b,4)} kJ/g \xF7 ${Ge(m,4)} kJ/g = ${Pt(f,3)}: fusion releases about ${Pt(f,2)} times more energy per gram</p>
        <p class="small">${oe(A.data_says)} ${pt(Se.fusion_to_combustion_ratio)}.</p>
        <p class="note">${oe(A.note)}</p>
      </div>`}function r(){e.innerHTML=`<p>${oe(W.light.intro)}</p>
      <div class="card" id="lt-wien"></div>
      <div class="card" id="lt-spec"></div>`,c(e.querySelector("#lt-spec"))}function l(h){let d=e.querySelector("#lt-wien"),u=h.surface_temperature,p=u.value,v=Se.wien_constant.value,b=v/p,m=b*1e9,[f,A]=Se.visible_range.value,C=gi(p).map(y=>Math.pow(y,2.1));d.innerHTML=`<h3 class="card-label">${oe(W.stages[h.id].name)}: color and temperature</h3>
      <div class="swatch-row"><span class="swatch" style="background:${J_(C)}" aria-hidden="true"></span>
      <p>Surface temperature: ${pt(u)}</p></div>
      <p>${oe(W.light.wien)}</p>
      <div class="formula">${Rn("wien")}</div>
      <p class="live">\u03BB<sub>max</sub> = ${Pt(v,10)} m K \xF7 ${Ge(p,5)} K = ${Pt(b,3)} m = ${Ge(m,3)} nm</p>
      ${m<f||m>A?`<p class="note">${Ue(W.light.outside_visible,{},{html:!0})}</p>`:""}
      <div class="chart" id="lt-planck"></div>`,o(d.querySelector("#lt-planck"),p,m)}function o(h,d,u){let[x,M]=Se.visible_range.value,S=B=>14+(B-100)/2400*352,g=0,w=[];for(let B=0;B<=240;B++){let j=100+2400*B/240,K=bu(j,d);w.push([j,K]),K>g&&(g=K)}let R=B=>14+(1-B/g)*136,I=Ue(W.light.planck_description,{temp:`${Ge(d,5)} K`,from:"100 nm",to:`${Ge(2500)} nm`,peak:`${Ge(u,3)} nm`}),P=an("svg",{viewBox:"0 0 380 190",role:"img","aria-label":I},h),O=an("linearGradient",{id:"vis-grad",x1:0,x2:1,y1:0,y2:0},an("defs",{},P));for(let[B,j]of W.light.spectrum_colors)an("stop",{offset:(B-x)/(M-x),"stop-color":j},O);an("rect",{x:S(x),y:14,width:S(M)-S(x),height:136,fill:"url(#vis-grad)",opacity:.35},P),an("line",{x1:14,x2:366,y1:150,y2:150,stroke:"#8B949C"},P);for(let B of[500,1e3,1500,2e3,2500])an("line",{x1:S(B),x2:S(B),y1:150,y2:154,stroke:"#8B949C"},P),vi(P,S(B),167,`${Ge(B)}`,{"text-anchor":"middle","font-size":11.5,fill:"#8B949C"});vi(P,380/2,185,"Wavelength (nm)",{"text-anchor":"middle","font-size":12,fill:"#A7AFB6"}),an("path",{d:w.map(([B,j],K)=>`${K?"L":"M"}${S(B).toFixed(1)} ${R(j).toFixed(1)}`).join(""),fill:"none",stroke:"#E3A535","stroke-width":2},P),u>=100&&u<=2500?(an("line",{x1:S(u),x2:S(u),y1:14,y2:150,stroke:"#ECE8DF","stroke-dasharray":"3 3"},P),vi(P,Math.min(276,S(u)+4),26,`peak ${Ge(u,3)} nm`,{"font-size":11.5,fill:"#ECE8DF"})):vi(P,18,26,`peak ${Ge(u,3)} nm, left of this plot`,{"font-size":11.5,fill:"#ECE8DF"});let L=document.createElement("p");L.className="muted small",L.textContent=`${W.light.planck_title}. ${I}`,h.appendChild(L)}function c(h){let d=[...dr.lines].sort((g,w)=>g.nm-w.nm),u=[...new Set(d.map(g=>g.element))],[p,v]=Se.visible_range.value,b=380,m=92,f=10,A=10,C=g=>f+(g-p)/(v-p)*(b-f-A);h.innerHTML=`<h3 class="card-label">${oe(W.light.match_title)}</h3><p>${oe(W.light.spectrum)}</p><div class="chart" id="lt-spec-svg"></div>
      <p class="small muted">${oe(W.light.spectrum_note)} Source of the wavelengths: ${oe(dr._about.source)}${Ys()?` <span class="rv">${oe(dr._about.status)}</span>`:""}</p>
      <ol class="linelist" id="lt-lines"></ol>
      <h4 class="card-label">${oe(W.light.table_title)}</h4>
      <table class="ltable"><thead><tr><th>Element</th><th>Lines (nm)</th></tr></thead><tbody>${u.slice().sort().map(g=>`<tr><td>${oe($t[g].name)} (${g})</td><td>${dr.lines.filter(w=>w.element===g).map(w=>`${w.nm.toFixed(1)} nm`).join(", ")}</td></tr>`).join("")}</tbody></table>`;let y=`An absorption spectrum from ${p} nm to ${v} nm with ${d.length} dark lines, numbered from short to long wavelength: ${d.map((g,w)=>`line ${w+1} at ${g.nm.toFixed(1)} nm`).join(", ")}.`,x=an("svg",{viewBox:`0 0 ${b} ${m}`,role:"img","aria-label":y},h.querySelector("#lt-spec-svg")),M=an("linearGradient",{id:"spec-grad",x1:0,x2:1,y1:0,y2:0},an("defs",{},x));for(let[g,w]of W.light.spectrum_colors)an("stop",{offset:(g-p)/(v-p),"stop-color":w},M);an("rect",{x:f,y:20,width:b-f-A,height:38,fill:"url(#spec-grad)"},x),d.forEach((g,w)=>{let R=C(g.nm);an("line",{x1:R,x2:R,y1:20,y2:58,stroke:"#000","stroke-width":1.6},x),vi(x,R,w%2?7:16,String(w+1),{"text-anchor":"middle","font-size":10.5,fill:"#ECE8DF"})});for(let g of[400,500,600,700])vi(x,C(g),74,`${g}`,{"text-anchor":"middle","font-size":11,fill:"#8B949C"});vi(x,b/2,89,"Wavelength (nm)",{"text-anchor":"middle","font-size":11.5,fill:"#A7AFB6"});let S=h.querySelector("#lt-lines");d.forEach((g,w)=>{let R=document.createElement("li"),I=`line-${w}`;R.innerHTML=`<label for="${I}">${Ue(W.light.line_prompt,{n:w+1,nm:`${g.nm.toFixed(1)} nm`})}</label>
        <select id="${I}"><option value="">Choose</option>${u.map(B=>`<option value="${B}">${oe($t[B].name)}</option>`).join("")}</select>
        <span class="feedback" aria-live="polite"></span>`;let P=R.querySelector("select"),O=R.querySelector(".feedback"),L=0;P.addEventListener("change",()=>{if(P.value){if(P.value===g.element){O.innerHTML=`<b class="ok">${oe(Ue(W.light.right,{element:$t[g.element].name,nm:`${g.nm.toFixed(1)} nm`}))}</b>`,P.disabled=!0;return}if(L++,L>=vr){P.value=g.element,P.disabled=!0,O.innerHTML=`<b class="no">${oe(W.tries.revealed)}</b> ${oe(Ue(W.light.right,{element:$t[g.element].name,nm:`${g.nm.toFixed(1)} nm`}))}`;return}O.textContent=`${Ue(W.light.wrong,{element:$t[P.value].name})} ${Ue(W.tries.tries_left,{n:L})}`}}),S.appendChild(R)})}return{setRun(h){t=h,s=-1,i=null,a(),r()},update(h){if(h.beat===s)return;s=h.beat;let d=h.current,u=d.kind==="stage"?d.stage:t.lastStage.stage;u.id!==i&&(i=u.id,l(u))}}}var K_=[["m25",5,.6],["m15","supernova",.3],["m1","nebula",.5],["m60","blackhole",.6]],la=["low","medium","high"],Up=n=>{let e=[...n].sort((t,s)=>t-s);return e.length?e[Math.floor(e.length/2)]:NaN},Fp=(n,e)=>{let t=[...n].sort((s,i)=>s-i);return t.length?t[Math.min(t.length-1,Math.floor(t.length*e))]:NaN},_r=n=>Number.isFinite(n)?n.toFixed(1):"\u2013",kl=n=>Number.isFinite(n)&&n>0?Math.round(1e3/n):"\u2013",j_=n=>new Promise(e=>setTimeout(e,n)),Ol=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function kp(n){let{renderer:e}=n,t=e.getContext(),s="",i="";try{let S=t.getExtension("WEBGL_debug_renderer_info");s=String(t.getParameter(S?S.UNMASKED_RENDERER_WEBGL:t.RENDERER)),i=String(t.getParameter(S?S.UNMASKED_VENDOR_WEBGL:t.VENDOR))}catch{s="not reported"}let a=e.capabilities,r=[],l=0,o=null,c=S=>{if(requestAnimationFrame(c),l&&!document.hidden){let g=S-l;g<500&&(r.push(g),r.length>120&&r.shift(),o&&o(g))}l=S};requestAnimationFrame(c);let h=document.createElement("section");h.className="perf",h.setAttribute("aria-labelledby","perf-title"),h.innerHTML=`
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
    </div>`,document.body.appendChild(h);let d=S=>h.querySelector("#"+S),u=d("perf-fold"),p=d("perf-body");u.addEventListener("click",()=>{let S=p.hidden;p.hidden=!S,u.textContent=S?"Hide":"Show",u.setAttribute("aria-expanded",String(S))});let v=null,b=[];function m(){let S=n.state(),g=e.domElement,w=e.info.render,R=Up(r),I=Fp(r,.95);return[["Frame rate",`${kl(r.length?r.reduce((P,O)=>P+O,0)/r.length:NaN)} frames per second`],["Frame time",`median ${_r(R)} ms \xB7 slowest 5 %: ${_r(I)} ms`],["Graphics",`${n.tiers[S.tier].label}${S.auto?" (Auto)":""} \xB7 render scale ${S.scale.toFixed(2)}`],["Drawn",`${g.width} \xD7 ${g.height} pixels for a ${g.clientWidth} \xD7 ${g.clientHeight} view \xB7 device pixel ratio ${window.devicePixelRatio||1}`],["Per frame",`${w.calls} draw calls \xB7 ${w.triangles.toLocaleString("en-US")} triangles \xB7 ${w.points.toLocaleString("en-US")} points`],["Start check",S.benchMs?`${_r(S.benchMs)} ms per frame (${kl(S.benchMs)} frames per second)`:"not run (setting chosen by hand or in the address)"],["Graphics chip",`${s}${i&&!s.includes(i)?` (${i})`:""}`],["WebGL",`${a.isWebGL2?"2":"1"} \xB7 largest texture ${a.maxTextureSize} pixels \xB7 shader precision ${a.precision}`],["Device",`${navigator.hardwareConcurrency||"?"} processor threads \xB7 ${navigator.deviceMemory?navigator.deviceMemory+" GB memory":"memory not reported"} \xB7 screen ${screen.width} \xD7 ${screen.height}`]]}function f(){p.hidden||(d("perf-live").innerHTML=m().map(([S,g])=>`<dt>${Ol(S)}</dt><dd>${Ol(g)}</dd>`).join(""))}setInterval(f,500),f();function A(){if(!v)return"";let S=`<tr><th scope="col">View</th>${la.map(w=>`<th scope="col">${Ol(n.tiers[w].label)}</th>`).join("")}</tr>`,g=b.map(w=>`<tr><th scope="row">${Ol(w)}</th>${la.map(R=>{let I=v[R]&&v[R][w];return`<td>${I?`${_r(I.med)} ms <span class="muted">(${kl(I.med)} per second)</span>`:"\u2013"}</td>`}).join("")}</tr>`).join("");return`<table class="perf-table"><caption class="small">Median time per frame in each view</caption><thead>${S}</thead><tbody>${g}</tbody></table>
      <p class="small muted">A display that refreshes 60 times a second never shows a frame faster than 16.7 ms, so a setting at that figure has time to spare. The tool lowers its setting by itself in Auto when it stays below 30 frames per second.</p>`}function C(){let S=n.state(),g=[`${n.title}: device check, ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC`,location.href,navigator.userAgent,""];for(let[w,R]of m())g.push(`${w}: ${R}`);if(v){g.push("","Median time per frame (frames per second)"),g.push(["View".padEnd(34),...la.map(w=>n.tiers[w].label.padEnd(16))].join(""));for(let w of b)g.push([w.padEnd(34),...la.map(R=>{let I=v[R]&&v[R][w];return(I?`${_r(I.med)} ms (${kl(I.med)})`:"\u2013").padEnd(16)})].join(""));g.push(`Afterwards: ${n.tiers[S.tier].label}${S.auto?" (Auto)":""}`)}return g.join(`
`)}function y(S,g){return new Promise(w=>{let R=[],I=performance.now(),P=()=>{o=null,clearTimeout(O),w(R)},O=setTimeout(P,g);o=L=>{performance.now()-I>0&&R.push(L),R.length>=S&&P()}})}let x=!1;async function M(S={}){if(x||n.busy())return null;let g=S.frames||60,w=S.settle||500,R=S.limit||6e3;x=!0;let I=d("perf-test"),P=d("perf-status");I.disabled=!0,v={};let O=n.begin(),L=K_.map(([j,K,N])=>n.makePose(j,K,N));b=L.map(j=>j.label);let B=0;try{for(let j of la){n.setTier(j),v[j]={};for(let K=0;K<L.length;K++){B++,P.textContent=`Timing ${n.tiers[j].label}: ${b[K]} (${B} of ${la.length*L.length})\u2026`,n.pose(L[K]),await j_(K===0?w*2:w);let N=await y(g,R);v[j][b[K]]={med:Up(N),p95:Fp(N,.95),n:N.length}}}}finally{n.pose(null),O(),x=!1,I.disabled=!1}return d("perf-results").innerHTML=A(),d("perf-text").value=C(),P.textContent="Done. The table is below; the setting is back to what it was.",v}return d("perf-test").addEventListener("click",()=>M()),d("perf-copy").addEventListener("click",async()=>{let S=C(),g=d("perf-text");g.value=S;let w=d("perf-status");try{await navigator.clipboard.writeText(S),w.textContent="Copied. Paste it into an email or a document."}catch{g.closest("details").open=!0,g.focus(),g.select(),w.textContent="This browser would not copy it. The text below is selected: copy it with the keyboard or the menu."}}),{runTest:M,reportText:C,get results(){return v}}}var Ve=n=>document.getElementById(n),_i=new URLSearchParams(location.search),$p=Object.keys(bn.modes),Ft=$p.includes(_i.get("mode"))?_i.get("mode"):null,qn=$n.some(n=>n.id===_i.get("star"))?_i.get("star"):$n[0].id;ip(_i.get("review")==="1");var Ks=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};Ks.addEventListener&&Ks.addEventListener("change",()=>{fe&&(fe.reduceMotion=Ks.matches)});var Q_=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`,Er={get(n,e){try{let t=localStorage.getItem(n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}},qp="s2bh.prefs",Zp="s2bh.progress",At=Object.assign({pause:!0,sound:!1,tier:"auto"},Er.get(qp,{})),ga=Object.assign({elements:[],nuclear:[],genchem:[]},Er.get(Zp,{})),Hu=()=>Er.set(qp,At),ex=()=>Er.set(Zp,ga);if(document.fonts&&document.fonts.load)for(let n of['400 16px "Barlow Semi Condensed"','500 16px "Barlow Semi Condensed"','600 16px "Barlow Semi Condensed"','400 16px "IBM Plex Mono"','500 16px "IBM Plex Mono"',"16px KaTeX_Main","italic 16px KaTeX_Math","16px KaTeX_Size1","16px KaTeX_Size2"])document.fonts.load(n).catch(()=>{});document.title=bn.title;for(let n of document.querySelectorAll("[data-title]"))n.textContent=bn.title;if(!Hd())throw document.body.classList.add("no-webgl"),Ve("nowebgl").hidden=!1,new Error("WebGL is not available");var tx=Ve("gl"),on=Ve("viewport"),js=Gd(tx),Gu=_i.get("perf")==="1";js.info.autoReset=!Gu;var Ht=Yd(js),Ss=Ht.camera,In="medium",Pn=!0,yi=1;function Ln(n){In=n,yi=nn[n].scale,Ht.setTier(nn[n]),va(),Qs()}function va(){let n=Math.max(1,on.clientWidth),e=Math.max(1,on.clientHeight),t=nn[In];js.setPixelRatio(Math.min(window.devicePixelRatio||1,t.maxDpr)*yi),js.setSize(n,e,!1),Ht.resize(n,e,js.getPixelRatio()),Ss.aspect=n/e,Ss.fov=Math.max(40,Wn.radToDeg(2*Math.atan(Math.tan(Wn.degToRad(26))/Ss.aspect))),Ss.updateProjectionMatrix()}new ResizeObserver(()=>va()).observe(on);var ws="";function Qs(){for(let n of document.querySelectorAll(".tierbar")){if(!n.childElementCount)for(let e of["auto","high","medium","low"]){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.tier=e,t.textContent=e==="auto"?"Auto":nn[e].label,t.addEventListener("click",()=>nx(e)),n.appendChild(t)}n.querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.tier===(Pn?"auto":In))))}for(let n of document.querySelectorAll(".tier-status"))n.textContent=ws}function nx(n){if(At.tier=n,Hu(),n==="auto"){Pn=!0,Ln("medium"),Yp(!1);return}Pn=!1,Ln(n),ws=`Graphics: ${nn[n].label} (chosen by hand)`,Qs()}var Sr=[],pa=!1,Xp=0,zl=n=>new Promise(e=>setTimeout(e,n));async function Pu(n){Sr.length=0,pa=!0;let e=performance.now();for(;Sr.length<n;){if(performance.now()-e>qs.timeout){if(pa=!1,Sr.length<15)return null;break}await zl(50)}pa=!1;let t=[...Sr].sort((s,i)=>s-i);return t[Math.floor(t.length*.5)]*.5+t.reduce((s,i)=>s+i,0)/t.length*.5}async function Yp(n){ku(!1),ws="Checking graphics\u2026",Qs(),await zl(n?700:300);let e=await Pu(qs.frames);if(e!==null&&Pn){if(e<qs.fast){Ln("high"),await zl(600);let t=await Pu(qs.frames);t===null||t>qs.keepHigh?Ln("medium"):e=t}else if(e>qs.slow){Ln("low"),await zl(600);let t=await Pu(qs.frames);t!==null&&(e=t)}}Xp=e||0,ws=e===null?`Graphics: ${nn[In].label} (could not measure the frame rate)`:`Graphics: ${nn[In].label} (${Math.round(1e3/e)} frames per second measured)`,Qs(),ku(!0)}var Wu=Ve("start");function sx(){let n=Ve("start-modes");n.innerHTML=$p.map(t=>{let s=bn.modes[t],i=_s.filter(r=>ga[t].includes(r.id)).length,a=bn.features.completion_code?` \xB7 ${s.extra_credit_points} ${s.extra_credit_points===1?"point":"points"} of extra credit`:"";return`<div class="mode-card${Ft===t?" chosen":""}">
      <button type="button" class="btn mode-btn${!Ft||Ft===t?" primary":""}" data-mode="${t}" disabled><span class="mode-name">${oe(s.label)}</span><span class="mode-for">${oe(s.for)}</span></button>
      <p class="small muted">${i} of ${_s.length} stars finished${a} \xB7 <a href="prelab/?mode=${t}">Pre-lab for this mode</a></p>
      ${wr.enabled&&wr.allDone(t)?`<button type="button" class="btn small-btn" data-code="${t}">Get your completion code</button>`:""}
    </div>`}).join(""),n.querySelectorAll(".mode-btn").forEach(t=>t.addEventListener("click",()=>$u(t.dataset.mode,qn))),n.querySelectorAll("[data-code]").forEach(t=>t.addEventListener("click",()=>wr.open(t.dataset.code)));let e=Ve("start-stars");e.innerHTML=$n.map(t=>`<button type="button" class="chip" data-star="${t.id}" aria-pressed="${t.id===qn}">${oe(t.label)} <small>${oe(t.like)}${t.optional?" \xB7 extra":""}</small></button>`).join(""),e.querySelectorAll("button").forEach(t=>t.addEventListener("click",()=>{qn=t.dataset.star,e.querySelectorAll("button").forEach(s=>s.setAttribute("aria-pressed",String(s===t)))})),Ve("start-prelab").href=Ft?`prelab/?mode=${Ft}`:"prelab/"}var ix=!1;function ku(n){if(ix=n,document.querySelectorAll(".mode-btn").forEach(e=>{e.disabled=!n;let t=e.querySelector(".mode-name");t.textContent=n?bn.modes[e.dataset.mode].label:"Checking graphics\u2026"}),n&&Ft){let e=document.querySelector(`.mode-btn[data-mode="${Ft}"]`);e&&Wu.contains(document.activeElement)===!1&&e.focus({preventScroll:!0})}}var vt=null,fe=null,rn=null,Mr=null,Jp=Cp(Ve("timeline"),{onPick:n=>{fe.goto(n,0),fe.playing=!0,Mn()}}),pn=Ip(),wr=Np({progress:ga,store:Er});function $u(n,e){Ft=n,qn=e;let t=new URL(location.href);t.searchParams.set("mode",Ft),t.searchParams.set("star",qn),history.replaceState(null,"",t),vt=Tu(qn,Ft),fe=new gr(vt),fe.pauseAtEquations=At.pause,fe.reduceMotion=Ks.matches,fe.onHold=ax,fe.onBeatChange=()=>{rn&&rn.beatChanged(),pn.beat(fe.current.kind)},rn||(rn=Ep({mode:Ft,onGoto:ox,onChange:rx,reachedEnd:()=>!!vt&&fa>=vt.beats.length-1}),Ft==="genchem"&&(Mr=Dp({host:Ve("panel-energy"),light:Ve("panel-light")}))),rn.setRun(vt,fe),Mr&&Mr.setRun(vt),Jp.build(vt),document.body.classList.remove("starting"),Wu.hidden=!0,Ve("mode-label").textContent=bn.modes[Ft].label,Ve("prelab-link").href=`prelab/?mode=${Ft}`,document.querySelectorAll("#star-pick button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.star===qn))),fa=0,ua="",Bu="",zu="",fe.playing=!0,Mn(),va(),Ve("btn-play").focus({preventScroll:!0})}var fa=0,Op=-1,ql="pointer";window.addEventListener("keydown",()=>{ql="key"},!0);window.addEventListener("pointerdown",()=>{ql="pointer"},!0);function ax(n){Mn(),pn.hold(),ql==="key"&&n.needs&&(document.activeElement===Ve("btn-play")||document.activeElement===document.body)&&setTimeout(()=>rn.focusAnswer(),30)}function rx(n,e){e.done&&n.needs?(pn[e.revealed?"reveal":"right"](),fe.held&&fe.item===n&&ql==="key"&&setTimeout(()=>(document.querySelector("#eq-now .after-actions button")||Ve("btn-play")).focus({preventScroll:!0}),60)):n.needs&&e.tries&&pn.wrong(),Kp(),Mn()}function ox(n){fe.gotoItem(n),rn.showItem(n),Mn()}function Kp(){if(!vt)return;let n=vt.beats.length-1;if(fa<n||!rn.allDone()){wr.note(vt,!1);return}let e=ga[Ft];e.includes(qn)||(e.push(qn),ex()),wr.note(vt,!0,Ft)}var Tr=Ve("btn-play"),jp=' <button type="button" class="linkbtn narrow-only" data-goto-now>Go to the card</button>',lx="Paused on a new item. Work it in the panel card marked <b>Now</b>, then press <b>Continue</b>."+jp,cx="Answer the card marked <b>Now</b> to go on. After three tries the worked answer is shown."+jp;document.addEventListener("click",n=>{if(!n.target.closest("[data-goto-now]"))return;rn.showTab("eq");let e=document.querySelector("#eq-now .card");if(e){e.scrollIntoView({block:"start",behavior:Ks.matches?"auto":"smooth"});let t=e.querySelector("input:not([readonly]), .opt:not([disabled])");t&&t.focus({preventScroll:!0})}});var Gl=!1;function Qp(){if(fe){if(fe.playing){fe.playing=!1,Mn();return}if(fe.held&&!rn.currentDone()){Gl=!0,rn.focusAnswer(),Mn();return}Gl=!1,!(fe.p>=1&&fe.beat===vt.beats.length-1)&&(fe.held=!1,fe.playing=!0,Mn())}}function ma(n){fe&&(n>0?fe.next():fe.prev(),fe.playing=!0,Gl=!1,Mn())}Tr.addEventListener("click",Qp);Ve("btn-back").addEventListener("click",()=>ma(-1));Ve("btn-fwd").addEventListener("click",()=>ma(1));Ve("btn-prev-stage").addEventListener("click",()=>ma(-1));Ve("btn-next-stage").addEventListener("click",()=>ma(1));Ve("btn-cut").addEventListener("click",()=>{fe&&(fe.cutaway=!fe.cutaway,Mn())});function Mn(){if(!fe)return;let n=fe.held&&!fe.playing;Ve("ico-play").toggleAttribute("hidden",fe.playing),Ve("ico-pause").toggleAttribute("hidden",!fe.playing),Tr.classList.toggle("held",n),Tr.setAttribute("aria-label",fe.playing?"Pause":n?"Continue":"Play"),Tr.querySelector(".label").textContent=fe.playing?"Pause":n?"Continue":"Play",Ve("btn-cut").setAttribute("aria-pressed",String(fe.cutaway));let e=fe.current;Ve("beat-count").textContent=e.kind==="stage"?`Stage ${e.stageIndex+1} of ${vt.beats.filter(t=>t.kind==="stage").length}`:"The ending",Ve("beat-name").textContent=e.name,Ve("btn-holds").setAttribute("aria-pressed",String(fe.pauseAtEquations))}var ef=Ve("btn-holds");function tf(){ef.setAttribute("aria-pressed",String(At.pause)),Ve("ico-hold-on").toggleAttribute("hidden",!At.pause),Ve("ico-hold-off").toggleAttribute("hidden",At.pause)}ef.addEventListener("click",()=>{At.pause=!At.pause,Hu(),tf(),fe&&(fe.pauseAtEquations=At.pause)});tf();Ve("star-pick").innerHTML='<span class="star-pick-lbl" aria-hidden="true">Solar masses</span>'+$n.map(n=>`<button type="button" class="chip" data-star="${n.id}" aria-pressed="false" aria-label="${oe(n.label)}" title="${oe(xs(n.label))}: ${oe(n.like)}">${Ge(n.mass_solar)}</button>`).join("");for(let n of document.querySelectorAll("#star-pick button"))n.addEventListener("click",()=>{!Ft||vt&&n.dataset.star===qn||vt&&vt.beats.flatMap(t=>t.items).some(t=>{let s=vt.state.get(t.key)||{};return t.needs&&(s.done||s.tries)})&&!ga[Ft].includes(qn)&&!window.confirm("Start this star? Your answers for the current star are not kept.")||$u(Ft,n.dataset.star)});var Ou=Ve("btn-sound"),nf=0;function sf(){Ou.setAttribute("aria-pressed",String(At.sound)),Ou.querySelector("span").textContent=At.sound?"Sound on":"Sound off"}Ou.addEventListener("click",async()=>{At.sound=!At.sound,Hu(),sf(),At.sound&&(await pn.enable(),nf=performance.now()+7e3),pn.on=At.sound});pn.on=!1;sf();window.addEventListener("pointerdown",()=>{At.sound&&!pn.ready&&pn.enable().then(()=>{pn.on=At.sound})},{once:!0});window.addEventListener("keydown",()=>{At.sound&&!pn.ready&&pn.enable().then(()=>{pn.on=At.sound})},{once:!0});var qu=n=>{n.showModal?n.showModal():n.setAttribute("open","");let e=n.querySelector("h2");e&&(e.tabIndex=-1,e.focus({preventScroll:!0})),n.scrollTop=0;let t=n.querySelector("form");t&&(t.scrollTop=0)};Ve("btn-about").addEventListener("click",()=>qu(Ve("about")));Ve("btn-graphics").addEventListener("click",()=>qu(Ve("graphics")));Ve("start-about").addEventListener("click",()=>qu(Ve("about")));bx();document.addEventListener("keydown",n=>{if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey||!fe||!Wu.hidden)return;let e=n.target;e.closest&&e.closest("input, textarea, select, button, dialog, [role=tab], a, svg, .pt-grid")||(n.key===" "||n.key==="k"?(Qp(),n.preventDefault()):n.key==="n"?ma(1):n.key==="p"?ma(-1):n.key==="c"&&Ve("btn-cut").click())});var dn=Ve("val-pop"),Vl=null;document.addEventListener("click",n=>{let e=n.target.closest(".val");if(e){ux(e),n.preventDefault();return}!dn.hidden&&!dn.contains(n.target)&&Zl(!1)});function ux(n){let e=cp(Number(n.dataset.vref));if(!e)return;Vl=n;let t={sourced:"sourced: taken from the source named",calculated:"calculated from other values in the data","to-verify":"to verify: a typical figure waiting for a check against its source",draft:"draft: a placeholder or a first version, not yet checked"}[e.status]||e.status;dn.innerHTML=`<div class="pop-head"><b>About this value</b><button type="button" class="pop-close" aria-label="Close">\xD7</button></div>
    <p class="pop-val">${n.innerHTML.replace(/<span class="rv-mark".*?<\/span>/,"")}</p>
    <p><span class="muted">Source:</span> ${oe(e.source||"not given")}</p>
    <p><span class="muted">Status:</span> ${oe(t)}</p>${e.note?`<p class="muted small">${oe(e.note)}</p>`:""}`,dn.hidden=!1;let s=n.getBoundingClientRect(),i=Math.min(340,window.innerWidth-24);dn.style.width=`${i}px`,dn.style.left=`${Math.max(12,Math.min(window.innerWidth-i-12,s.left))}px`;let a=s.bottom+8+dn.offsetHeight<window.innerHeight;dn.style.top=`${a?s.bottom+8:Math.max(8,s.top-dn.offsetHeight-8)}px`,dn.querySelector(".pop-close").addEventListener("click",()=>Zl(!0)),dn.querySelector(".pop-close").focus()}function Zl(n){dn.hidden=!0,n&&Vl&&Vl.focus(),Vl=null}dn.addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),Zl(!0))});window.addEventListener("scroll",()=>{dn.hidden||Zl(!1)},!0);var af={yaw:0,pitch:0,zoom:1},Ms=new Map,Ar=0,Hl=(n,e,t)=>Math.min(t,Math.max(e,n)),Zu=()=>fe?fe.look:af;on.addEventListener("pointerdown",n=>{if(!n.target.closest("button, a, .hud-controls")&&(Ms.set(n.pointerId,{x:n.clientX,y:n.clientY}),on.setPointerCapture(n.pointerId),on.classList.add("dragging"),Ms.size===2)){let[e,t]=[...Ms.values()];Ar=Math.hypot(e.x-t.x,e.y-t.y)}});on.addEventListener("pointermove",n=>{let e=Ms.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,s=n.clientY-e.y;e.x=n.clientX,e.y=n.clientY;let i=Zu();if(Ms.size===1)i.yaw=Hl(i.yaw-t*.006,-3,3),i.pitch=Hl(i.pitch+s*.004,-.8,.8);else if(Ms.size===2){let[a,r]=[...Ms.values()],l=Math.hypot(a.x-r.x,a.y-r.y);Ar>0&&(i.zoom=Hl(i.zoom*(Ar/Math.max(l,1)),.6,1.8)),Ar=l}});var rf=n=>{Ms.delete(n.pointerId),Ar=0,Ms.size||on.classList.remove("dragging")};on.addEventListener("pointerup",rf);on.addEventListener("pointercancel",rf);on.addEventListener("wheel",n=>{if(!fe)return;n.preventDefault();let e=Zu();e.zoom=Hl(e.zoom*Math.exp(n.deltaY*.0012),.6,1.8)},{passive:!1});on.addEventListener("dblclick",()=>{let n=Zu();n.yaw=0,n.pitch=0,n.zoom=1});function Lu(n,e){let t=Ks.matches?0:Math.sin(e*.05)*.12,s=Math.PI/4+n.yaw+t,i=.32+n.pitch,a=5.2*n.zoom;Ss.position.set(Math.sin(s)*Math.cos(i)*a,Math.sin(i)*a,Math.cos(s)*Math.cos(i)*a),Ss.lookAt(0,0,0)}var of=Ve("labels"),Nu=Ve("badges"),Bp=Ve("scalebar"),Du=Ve("flash"),da=new Map,Wl=document.createElement("div");Wl.className="sun-marker";of.appendChild(Wl);var Xl=document.createElementNS("http://www.w3.org/2000/svg","svg");Xl.setAttribute("class","leaders");Xl.setAttribute("aria-hidden","true");Ve("labels").appendChild(Xl);var zp="";function hx(n){let e=n.map(t=>t.map(s=>s.toFixed(0)).join(",")).join(";");e!==zp&&(zp=e,Xl.innerHTML=n.map(([t,s,i,a])=>`<circle cx="${t.toFixed(1)}" cy="${s.toFixed(1)}" r="2.6"/><polyline points="${t.toFixed(1)},${s.toFixed(1)} ${(i-10).toFixed(1)},${a.toFixed(1)} ${i.toFixed(1)},${a.toFixed(1)}"/>`).join(""))}function ca(n,e){let t=da.get(n);return t||(t=document.createElement("div"),t.className="tag",of.appendChild(t),da.set(n,t),t._text=""),t._text!==e&&(t._text=e,t.textContent=e,t._w=0),t._used=!0,t}var rs=new z;function Vp(n){let e=Math.floor(Math.log10(n)),t=n/10**e;return(t>=5?5:t>=2?2:1)*10**e}var $l="";function dx(n,e,t){let s=Ht.pixelsPerUnit(t),i=n.kmPerUnit/s,a=Se.solar_radius.value,r=i*120,l,o="";if(r>=a){let y=Vp(r/a);r=y*a,l=`${Ge(y)} ${y===1?"solar radius":"solar radii"}`,o=` (${Xs(r)} km)`}else r=Vp(r),l=`${Xs(r)} km`;let c=r/i;Bp.querySelector(".bar").style.width=`${c.toFixed(1)}px`;let h=l+o;h!==$l&&($l=h,Bp.querySelector(".lbl").textContent=h,rn&&rn.setScale(`bar = ${h}`));let d=[];if(n.zoom){let y=n.zoom.factor,x=y>1,M=x?y:1/y,S=M>=1e6?Xs(Number(M.toPrecision(2))):Ge(Number(M.toPrecision(2)));d.push(`<span class="badge zoom">${oe(Ue(x?W.view.zoom_in:W.view.zoom_out,{factor:"\xD7"+S}))}</span>`)}n.notToScale&&d.push(`<span class="badge">${oe(W.view.not_to_scale)}</span>`),n.illustration&&d.push(`<span class="badge">${oe(W.view.illustration)}</span>`),performance.now()<nf&&d.push(`<span class="badge">${oe(W.view.sound_note)}</span>`);let u=d.join("");Nu._html!==u&&(Nu._html=u,Nu.innerHTML=u);let p=Math.round(n.flash*100)/100;Du._f!==p&&(Du._f=p,Du.style.opacity=String(p));for(let y of da.values())y._used=!1,y._fixed=null;let v=[];if(vt&&n.cut>.5&&n.layers&&n.layers.length&&n.starVisible){let y=[];n.layers.forEach((S,g)=>{if(S.outer<.02)return;let w=S.role==="envelope"?S.fuel==="He"?W.view.layer_envelope_he:W.view.layer_envelope:S.role==="iron"?W.view.layer_iron:Ue(S.role==="core"?W.view.layer_core:W.view.layer_shell,{fuel:xs(Cn(S.fuel))}),R=Ht.project(Ht.layerAnchor(g,S.inner,S.outer,rs),e,t);R&&y.push({key:"layer"+g,name:w,anchor:R,order:S.role==="iron"?1e3:g})}),y.sort((S,g)=>S.order-g.order);let x=Ht.project(Ht.starCenter(rs),e,t),M=n.starRadius/n.kmPerUnit*s;if(x&&e>=520){let S=y.map(P=>{let O=ca(P.key,P.name);return O._w||(O._w=O.offsetWidth,O._h=O.offsetHeight),O}),g=Math.max(...S.map(P=>P._w)),w=(S[0]?S[0]._h:24)+5,R=x.x+M*.98+26;R+g>e-8&&(R=Math.max(8,e-g-8));let I=x.y-(y.length-1)*w/2;I=Math.max(52,Math.min(t-70-y.length*w,I)),y.forEach((P,O)=>{let L=S[O];L._fixed={x:R,y:I+O*w},v.push([P.anchor.x,P.anchor.y,R,I+O*w+L._h/2])})}else y.forEach(S=>{let g=ca(S.key,S.name);g._x=S.anchor.x,g._y=S.anchor.y})}hx(v);let b=n.layout,m=(y,x,M,S)=>{let g=Ht.project(M,e,t);if(!g)return;let w=ca(y,x);w._w||(w._w=w.offsetWidth,w._h=w.offsetHeight),w._fixed={x:Math.max(6,Math.min(e-w._w-6,g.x-w._w/2)),y:Math.min(t-w._h-60,g.y+S+10)}};if(vt&&b&&b.twin!==null&&b.pairT>.6&&n.starVisible){let y=n.starRadius/n.kmPerUnit*s;m("twin",W.view.whole_label,Ht.twinCenter(rs),y),m("cut",W.view.cut_label,Ht.starCenter(rs),y)}let f=!1;if(vt&&b&&b.sun!==null&&n.starVisible){let y=Ht.project(Ht.sunCenter(rs),e,t);if(y){let x=ca("sun",b.sunDraw?W.view.sun_label:W.view.sun_tiny_label);x.classList.add("sun-tag"),x._w||(x._w=x.offsetWidth,x._h=x.offsetHeight);let M=b.sunDraw?b.sunR*s:7;x._fixed={x:Math.max(6,Math.min(e-x._w-6,y.x-x._w/2)),y:Math.max(56,y.y-M-10-x._h)},b.sunDraw||(f=!0,Wl.style.transform=`translate(${(y.x-7).toFixed(1)}px, ${(y.y-7).toFixed(1)}px)`)}}if(Wl.style.opacity=f?"1":"0",n.earthLabel){rs.set(1,0,0).applyQuaternion(Ss.quaternion).multiplyScalar(n.earthOffset/n.kmPerUnit),rs.addScaledVector(new z(0,1,0).applyQuaternion(Ss.quaternion),n.earthRadius/n.kmPerUnit*1.25);let y=Ht.project(rs,e,t);if(y){let x=ca("earth",W.view.earth_label);x._x=y.x,x._y=y.y-6}}if(n.remnant&&n.remnantAlpha>.5&&vt){let y=n.remnant==="wd"?W.endings.whitedwarf.name:W.endings.neutronstar.name;rs.set(0,1,0).applyQuaternion(Ss.quaternion).multiplyScalar(n.remnantRadius/n.kmPerUnit*1.6+.12);let x=Ht.project(rs,e,t);if(x){let M=ca("remnant",y);M._x=x.x,M._y=x.y-6}}let A=[];for(let y of da.values())!y._used||!y._fixed||(A.push({x:y._fixed.x,y:y._fixed.y,w:y._w,h:y._h}),y.style.transform=`translate(${y._fixed.x.toFixed(1)}px, ${y._fixed.y.toFixed(1)}px)`,y.style.opacity="1");let C=[...da.values()].filter(y=>y._used&&!y._fixed).sort((y,x)=>y._y-x._y);for(let y of C){y._w||(y._w=y.offsetWidth,y._h=y.offsetHeight);let x=y._x+10,M=y._y-y._h/2;x=Math.min(e-y._w-6,Math.max(6,x));for(let S=0;S<6;S++){let g=A.find(w=>x<w.x+w.w+4&&x+y._w+4>w.x&&M<w.y+w.h+2&&M+y._h+2>w.y);if(!g)break;M=g.y+g.h+3}A.push({x,y:M,w:y._w,h:y._h}),y.style.transform=`translate(${x.toFixed(1)}px, ${M.toFixed(1)}px)`,y.style.opacity="1"}for(let y of da.values())y._used||(y.style.opacity="0")}var Bu="",ua="",zu="",Hp=0,px=Ve("caption"),Gp=Ve("view-desc"),fx=Ve("view-desc-visible");function lf(){let n=vt.star;return{remnant_mass:n.ending.remnant_mass,white_dwarf_radius:fi(n),horizon_radius:{value:Number(Js(n).toPrecision(3)),unit:"km",status:"calculated"}}}function mx(){let n=fe.current;if(n.kind==="stage"){let e=n.stage;return fe.captionPhase===0?Ue(W.stage_caption,{stage:n.name,core_temperature:e.core_temperature,fuel:Cn(e.fuel),products:Q_(e.products.map(Cn))}):`${Ue(W.stage_duration,{duration:e.duration})} ${e.remark||W.stages[e.id].remark}${e.note?" "+e.note:""}`}return Ue(fe.caption,lf())}function gx(n){let e=fe.current,t=vt.star,s=n.zoom?" "+Ue(n.zoom.factor>1?W.view.zoom_in:W.view.zoom_out,{factor:"\xD7"+Ge(Number((n.zoom.factor>1?n.zoom.factor:1/n.zoom.factor).toPrecision(2)))})+".":"",i;if(e.kind==="stage"||e.kind==="collapse"){let a=e.kind==="stage"?e.stage:vt.lastStage.stage;i=Ue(W.view.star,{mass:t.label,stage:e.kind==="stage"?e.name:W.endings.collapse.name,color:up(a.surface_temperature.value),radius:a.radius}),n.cut>.5&&(i+=" "+Ue(W.view.cutaway,{layers:n.layers.map(r=>r.role==="envelope"?r.fuel==="He"?W.view.layer_envelope_he:W.view.layer_envelope:r.role==="iron"?W.view.layer_iron:Ue(r.role==="core"?W.view.layer_core:W.view.layer_shell,{fuel:Cn(r.fuel)})).join("; ")})),e.kind==="collapse"&&(i+=" "+W.view.collapse),n.layout&&e.kind==="stage"&&(n.layout.pairOn&&(i+=" "+W.view.pair),n.layout.sunOn&&(i+=" "+(a.radius.value<1?W.view.sun_bigger:Ue(n.layout.sunDraw?W.view.sun:W.view.sun_tiny,{ratio:Ge(a.radius.value)}))))}else i=Ue(W.view[n.view]||W.view.summary,{...lf(),remnant:t.ending.remnant});return`${i}${s} Scale bar: ${$l}.`}var bs=0,vx=gi(Se.sun_surface_temperature.value);function yx(n,e){if(fe.current.kind!=="stage"||!n.starVisible){bs=0;return}let s=on.clientWidth,i=on.clientHeight,a=n.cut>.5&&s>=600&&s/i>=1.1,r=a?1:0;bs=Ks.matches?r:bs+(r-bs)*Math.min(1,e*5),Math.abs(bs-r)<.003&&(bs=r);let l=Ht.pixelsPerUnit(i),o=n.starRadius/n.kmPerUnit*l,c=n.starRadius/Se.solar_radius.value,h=c>=2||c<.9,d=18,u=14,p=h?Math.min(1,(s/2-10-d)/(o*(1+2/c))):1,v=-(o*p+d+Math.max(u,2*o*p/c)/2),b=1.2,m=s-(s>=520?200:0)-48,f=h?(m-d)/(1+b+1/c):m/(1+b);h&&f/c<u&&(f=(m-d-u)/(1+b)),f=Math.min(f,2*o);let A=h?Math.max(u,f/c):0,C=(h?A+d:0)+(1+b)*f,y=28+(m-C)/2,x=y+(h?A+d:0)+f/2,M=I=>(I-s/2)/l,S=f/(2*o),g=(I,P)=>I+(P-I)*bs,w=g(p,S);n.kmPerUnit/=w;let R=Se.solar_radius.value/n.kmPerUnit;n.layout={main:g(0,M(x+b*f)),twin:bs>.01?g(0,M(x)):null,sun:h?g(v/l,M(y+A/2)):null,sunR:R,sunDraw:2*R*l>=3,sunRgb:vx,pairOn:a,sunOn:h,pairT:bs}}var Vu=performance.now(),xr=0,Bl=0,Uu=0,Wp=60,br=0;function _x(n){if(Bl+=n,Uu++,Bl>.5&&(Wp=Uu/Bl,Bl=0,Uu=0),!Pn||!fe||!fe.playing||pa){br=0;return}if(Wp<rr.fps?br+=n:br=0,br>rr.seconds){br=0;let e=nn[In];yi-rr.step>=e.minScale-1e-6?(yi-=rr.step,va()):Tl.indexOf(In)>0&&(Ln(Tl[Tl.indexOf(In)-1]),ws=`Graphics: ${nn[In].label} (lowered automatically)`,Qs())}}var Xu={freeze:!1},ha=null;function cf(n){requestAnimationFrame(cf);let e=Math.max(0,(n-Vu)/1e3),t=Math.min(.1,e);if(Vu=n,Xu.freeze)return;pa&&!document.hidden&&e<.5&&Sr.push(e*1e3),xr+=t*(Ks.matches?.35:1),!document.hidden&&e<.5&&_x(e);let s;ha?(s=ha.frame(0),Lu(ha.look,xr)):fe?(s=fe.frame(t),fe.beat>fa&&(fa=fe.beat,fa===vt.beats.length-1&&Kp()),fe.beat!==Op&&(Op=fe.beat,Mn()),Lu(fe.look,xr),yx(s,t)):(s=pp(),Lu(af,xr)),Ht.update(t,xr,s),Gu&&js.info.reset(),Ht.render();let i=on.clientWidth,a=on.clientHeight;if(dx(s,i,a),fe){rn.update(),Jp.update(fe.beat,fe.p);let r=fe.held&&!fe.playing,l=r?Gl&&!rn.currentDone()?cx:lx:mx();l!==Bu&&(Bu=l,px.innerHTML=r?l:oe(l));let o=ha?ua:gx(s);o!==ua&&(ua=o,fx.textContent=o,Hp=n);let c=`${fe.beat}|${fe.cutaway}|${s.view||""}`;c!==zu&&!s.zoom&&!ha&&n-Hp>700&&(zu=c,Gp.textContent!==o&&(Gp.textContent=o)),!fe.playing&&Tr.getAttribute("aria-label")==="Pause"&&Mn(),pn.update(fe.current.kind,fe.p,fe.playing,fe.current.kind==="stage"?fe.current.stage.id:null),Mr&&Mr.update(fe)}else{let r=`${W.view.start} Scale bar: ${$l}.`;r!==ua&&(ua=r,Ve("start-desc").textContent=r)}}sx();document.body.classList.add("starting");va();var Fu=_i.get("tier");nn[Fu]?(Pn=!1,Ln(Fu),ws=`Graphics: ${nn[Fu].label} (chosen in the address)`):nn[At.tier]?(Pn=!1,Ln(At.tier),ws=`Graphics: ${nn[At.tier].label} (chosen by hand)`):Ln("medium");Qs();requestAnimationFrame(n=>{Vu=n,cf(n)});Pn?Yp(!0):ku(!0);Qs();if("serviceWorker"in navigator&&(location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname))){let n=()=>navigator.serviceWorker.register("sw.js").catch(()=>{});document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}var xx=Gu?kp({renderer:js,title:bn.title,tiers:nn,state:()=>({tier:In,auto:Pn,scale:yi,status:ws,benchMs:Xp}),busy:()=>pa,begin(){let n={tier:In,auto:Pn,scale:yi,playing:!!fe&&fe.playing};return Pn=!1,fe&&(fe.playing=!1),()=>{Ln(n.tier),yi=n.scale,va(),Pn=n.auto,fe&&(fe.playing=n.playing,Mn()),Qs()}},setTier:Ln,pose(n){ha=n},makePose(n,e,t){let s=new gr(Tu(n,"nuclear"));return s.goto(typeof e=="number"?e:s.beats.findIndex(i=>i.kind===e),t),s.playing=!1,s.label=`${$n.find(i=>i.id===n).label}: ${s.current.name}`,s}}):null;function bx(){let n=new Set,e=t=>{if(Array.isArray(t))t.forEach(e);else if(t&&typeof t=="object"){typeof t.source=="string"&&t.status&&n.add(t.source);for(let s in t)s!=="source"&&e(t[s])}};e($n),e(Se),Ve("about-list").innerHTML=W.about.map(t=>`<li>${oe(t)}</li>`).join(""),Ve("about-sources").innerHTML=[...n].sort().map(t=>`<li>${oe(t)}</li>`).join("")+`<li>Atomic masses: ${oe(hr._about.source)}</li><li>Origin of the elements: ${oe(gt._about.source)} ${oe(gt._about.license)}</li>`}function Sx(n){if(!Yt[n.id])return null;let e=Ul(n.id,Ft);return e?e.answer:null}Object.defineProperties(Xu,Object.getOwnPropertyDescriptors({get director(){return fe},get run(){return vt},get panel(){return rn},setTier:Ln,TIERS:nn,renderer:js,view:Ht,startRun:$u,get tier(){return In},get status(){return ws},progress:ga,answer:Sx,perf:xx}));window.__sim=Xu;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
