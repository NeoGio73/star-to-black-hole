var yh=0,yc=1,xh=2;var Or=1,bh=2,Hs=3,ki=0,$t=1,vn=2,An=0,Gs=1,zn=2,xc=3,bc=4,Mh=5;var is=100,Sh=101,wh=102,Th=103,Ah=104,Eh=200,Ch=201,Rh=202,Ph=203,Mc=204,Sc=205,Ih=206,Lh=207,Nh=208,Dh=209,Uh=210,Fh=211,Oh=212,kh=213,Bh=214,Xa=0,Ya=1,Ja=2,Ns=3,Ka=4,ja=5,Qa=6,eo=7,wc=0,zh=1,Vh=2,Vn=0,kr=1,Br=2,zr=3,ss=4,Vr=5,Hr=6,Gr=7;var Tc=300,Bi=301,rs=302,Ao=303,Eo=304,Wr=306,to=1e3,Yn=1001,no=1002,Gt=1003,Hh=1004;var $r=1005;var Wt=1006,Co=1007;var zi=1008;var yn=1009,Ac=1010,Ec=1011,Ws=1012,Ro=1013,Hn=1014,Gn=1015,kt=1016,Po=1017,Io=1018,$s=1020,Cc=35902,Rc=35899,Pc=1021,Ic=1022,En=1023,Kn=1026,Vi=1027,Lc=1028,Lo=1029,Hi=1030,No=1031;var Do=1033,qr=33776,Zr=33777,Xr=33778,Yr=33779,Uo=35840,Fo=35841,Oo=35842,ko=35843,Bo=36196,zo=37492,Vo=37496,Ho=37488,Go=37489,Jr=37490,Wo=37491,$o=37808,qo=37809,Zo=37810,Xo=37811,Yo=37812,Jo=37813,Ko=37814,jo=37815,Qo=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,rl=36492,al=36494,ol=36495,ll=36283,cl=36284,Kr=36285,ul=36286;var yr=2300,io=2301,qa=2302,dc=2303,pc=2400,fc=2401,mc=2402;var Gh=3200;var Nc=0,Wh=1,mi="",ln="srgb",xr="srgb-linear",br="linear",lt="srgb";var Za=7680;var $h=519,qh=512,Zh=513,Xh=514,hl=515,Yh=516,Jh=517,dl=518,Kh=519,jh=35044;var Dc="300 es",Bn=2e3,Mr=2001;function of(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function lf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qh(){let n=Sr("canvas");return n.style.display="block",n}var Ku={},Ds=null;function Uc(...n){let e="THREE."+n.shift();Ds?Ds("log",e,...n):console.log(e,...n)}function ed(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=ed(n);let e="THREE."+n.shift();if(Ds)Ds("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=ed(n);let e="THREE."+n.shift();if(Ds)Ds("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ts(...n){let e=n.join(" ");e in Ku||(Ku[e]=!0,Ve(...n))}function td(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var nd={[Xa]:Ya,[Ja]:Qa,[Ka]:eo,[Ns]:ja,[Ya]:Xa,[Qa]:Ja,[eo]:Ka,[ja]:Ns},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,_r=Math.PI/180,Us=180/Math.PI;function qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Fc(n,e){return(n%e+e)%e}function cf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function uf(n,e,t){return n!==e?(t-n)/(e-n):0}function vr(n,e,t){return(1-t)*n+t*e}function hf(n,e,t,i){return vr(n,e,1-Math.exp(-t*i))}function df(n,e=1){return e-Math.abs(Fc(n,e*2)-e)}function pf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ff(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gf(n,e){return n+Math.random()*(e-n)}function _f(n){return n*(.5-Math.random())}function vf(n){n!==void 0&&(ju=n);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yf(n){return n*_r}function xf(n){return n*Us}function bf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Mf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wf(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),p=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*p,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*p,o*c);break;case"ZXZ":n.set(l*p,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*_,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*_,o*c);break;case"ZYZ":n.set(l*_,l*f,o*h,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function on(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Wn={DEG2RAD:_r,RAD2DEG:Us,generateUUID:qs,clamp:nt,euclideanModulo:Fc,mapLinear:cf,inverseLerp:uf,lerp:vr,damp:hf,pingpong:df,smoothstep:pf,smootherstep:ff,randInt:mf,randFloat:gf,randFloatSpread:_f,seededRandom:vf,degToRad:yf,radToDeg:xf,isPowerOfTwo:bf,ceilPowerOfTwo:Mf,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:wf,normalize:on,denormalize:Is},Vc=class Vc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vc.prototype.isVector2=!0;var Fe=Vc,Qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],u=r[a+0],f=r[a+1],_=r[a+2],b=r[a+3];if(p!==b||l!==u||c!==f||h!==_){let m=l*u+c*f+h*_+p*b;m<0&&(u=-u,f=-f,_=-_,b=-b,m=-m);let d=1-o;if(m<.9995){let M=Math.acos(m),C=Math.sin(M);d=Math.sin(d*M)/C,o=Math.sin(o*M)/C,l=l*d+u*o,c=c*d+f*o,h=h*d+_*o,p=p*d+b*o}else{l=l*d+u*o,c=c*d+f*o,h=h*d+_*o,p=p*d+b*o;let M=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=M,c*=M,h*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*p+l*f-c*u,e[t+1]=l*_+h*u+c*p-o*f,e[t+2]=c*_+h*f+o*u-l*p,e[t+3]=h*_-o*p-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),u=l(i/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*f*_,this._y=c*f*p-u*h*_,this._z=c*h*_+u*f*p,this._w=c*h*p-u*f*_;break;case"YXZ":this._x=u*h*p+c*f*_,this._y=c*f*p-u*h*_,this._z=c*h*_-u*f*p,this._w=c*h*p+u*f*_;break;case"ZXY":this._x=u*h*p-c*f*_,this._y=c*f*p+u*h*_,this._z=c*h*_+u*f*p,this._w=c*h*p-u*f*_;break;case"ZYX":this._x=u*h*p-c*f*_,this._y=c*f*p+u*h*_,this._z=c*h*_-u*f*p,this._w=c*h*p+u*f*_;break;case"YZX":this._x=u*h*p+c*f*_,this._y=c*f*p+u*h*_,this._z=c*h*_-u*f*p,this._w=c*h*p-u*f*_;break;case"XZY":this._x=u*h*p-c*f*_,this._y=c*f*p-u*h*_,this._z=c*h*_+u*f*p,this._w=c*h*p+u*f*_;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=i+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hc=class Hc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hc.prototype.isVector3=!0;var H=Hc,ql=new H,Qu=new Qn,Gc=class Gc{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],f=i[5],_=i[8],b=s[0],m=s[3],d=s[6],M=s[1],C=s[4],y=s[7],x=s[2],w=s[5],T=s[8];return r[0]=a*b+o*M+l*x,r[3]=a*m+o*C+l*w,r[6]=a*d+o*y+l*T,r[1]=c*b+h*M+p*x,r[4]=c*m+h*C+p*w,r[7]=c*d+h*y+p*T,r[2]=u*b+f*M+_*x,r[5]=u*m+f*C+_*w,r[8]=u*d+f*y+_*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=t*p+i*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=p*b,e[1]=(s*c-h*i)*b,e[2]=(o*i-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gc.prototype.isMatrix3=!0;var $e=Gc,Zl=new $e,eh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){let n={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xr]:{primaries:e,whitePoint:i,transfer:br,toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var et=Tf();function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vs,so=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vs===void 0&&(vs=Sr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ui(t[i]/255)*255):t[i]=ui(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Af=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xl(s[a].image)):r.push(Xl(s[a]))}else r=Xl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?so.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Ef=0,Yl=new H,un=class n extends jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=Wt,a=zi,o=En,l=yn,c=n.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=qs(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case to:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case to:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Tc;un.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],_=l[9],b=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+b)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,y=(f+1)/2,x=(d+1)/2,w=(h+u)/4,T=(p+b)/4,g=(_+m)/4;return C>y&&C>x?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=w/i,r=T/i):y>x?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=g/s):x<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),i=T/r,s=g/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-_)*(m-_)+(p-b)*(p-b)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(p-b)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var wt=Wc,ro=class extends jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new un(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends ro{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wr=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var To=class To{constructor(e,t,i,s,r,a,o,l,c,h,p,u,f,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,u,f,_,b,m)}set(e,t,i,s,r,a,o,l,c,h,p,u,f,_,b,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=u,d[3]=f,d[7]=_,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*p,_=o*h,b=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+_*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*p,_=c*h,b=c*p;t[0]=u+b*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*p,_=c*h,b=c*p;t[0]=u-b*o,t[4]=-a*p,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*p,_=o*h,b=o*p;t[0]=l*h,t[4]=_*c-f,t[8]=u*c+b,t[1]=l*p,t[5]=b*c+u,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,_=o*l,b=o*c;t[0]=l*h,t[4]=b-u*p,t[8]=_*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+_,t[10]=u-b*p}else if(e.order==="XZY"){let u=a*l,f=a*c,_=o*l,b=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+b,t[5]=a*h,t[9]=f*p-_,t[2]=_*p-f,t[6]=o*h,t[10]=b*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cf,e,Rf)}lookAt(e,t,i){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ti.crossVectors(i,fn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ti.crossVectors(i,fn)),Ti.normalize(),Ta.crossVectors(fn,Ti),s[0]=Ti.x,s[4]=Ta.x,s[8]=fn.x,s[1]=Ti.y,s[5]=Ta.y,s[9]=fn.y,s[2]=Ti.z,s[6]=Ta.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],f=i[13],_=i[2],b=i[6],m=i[10],d=i[14],M=i[3],C=i[7],y=i[11],x=i[15],w=s[0],T=s[4],g=s[8],A=s[12],R=s[1],L=s[5],P=s[9],F=s[13],I=s[2],B=s[6],J=s[10],X=s[14],N=s[3],k=s[7],$=s[11],G=s[15];return r[0]=a*w+o*R+l*I+c*N,r[4]=a*T+o*L+l*B+c*k,r[8]=a*g+o*P+l*J+c*$,r[12]=a*A+o*F+l*X+c*G,r[1]=h*w+p*R+u*I+f*N,r[5]=h*T+p*L+u*B+f*k,r[9]=h*g+p*P+u*J+f*$,r[13]=h*A+p*F+u*X+f*G,r[2]=_*w+b*R+m*I+d*N,r[6]=_*T+b*L+m*B+d*k,r[10]=_*g+b*P+m*J+d*$,r[14]=_*A+b*F+m*X+d*G,r[3]=M*w+C*R+y*I+x*N,r[7]=M*T+C*L+y*B+x*k,r[11]=M*g+C*P+y*J+x*$,r[15]=M*A+C*F+y*X+x*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],f=e[14],_=e[3],b=e[7],m=e[11],d=e[15],M=l*f-c*u,C=o*f-c*p,y=o*u-l*p,x=a*f-c*h,w=a*u-l*h,T=a*p-o*h;return t*(b*M-m*C+d*y)-i*(_*M-m*x+d*w)+s*(_*C-b*x+d*T)-r*(_*y-b*w+m*T)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],f=e[11],_=e[12],b=e[13],m=e[14],d=e[15],M=t*o-i*a,C=t*l-s*a,y=t*c-r*a,x=i*l-s*o,w=i*c-r*o,T=s*c-r*l,g=h*b-p*_,A=h*m-u*_,R=h*d-f*_,L=p*m-u*b,P=p*d-f*b,F=u*d-f*m,I=M*F-C*P+y*L+x*R-w*A+T*g;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return e[0]=(o*F-l*P+c*L)*B,e[1]=(s*P-i*F-r*L)*B,e[2]=(b*T-m*w+d*x)*B,e[3]=(u*w-p*T-f*x)*B,e[4]=(l*R-a*F-c*A)*B,e[5]=(t*F-s*R+r*A)*B,e[6]=(m*y-_*T-d*C)*B,e[7]=(h*T-u*y+f*C)*B,e[8]=(a*P-o*R+c*g)*B,e[9]=(i*R-t*P-r*g)*B,e[10]=(_*w-b*y+d*M)*B,e[11]=(p*y-h*w-f*M)*B,e[12]=(o*A-a*L-l*g)*B,e[13]=(t*L-i*A+s*g)*B,e[14]=(b*C-_*x-m*M)*B,e[15]=(h*x-p*C+u*M)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,u=r*c,f=r*h,_=r*p,b=a*h,m=a*p,d=o*p,M=l*c,C=l*h,y=l*p,x=i.x,w=i.y,T=i.z;return s[0]=(1-(b+d))*x,s[1]=(f+y)*x,s[2]=(_-C)*x,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(u+d))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(_+C)*T,s[9]=(m-M)*T,s[10]=(1-(u+b))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,p=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=p,Un.elements[9]*=p,Un.elements[10]*=p,t.setFromRotationMatrix(Un),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Bn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Mr)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Bn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===Mr)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};To.prototype.isMatrix4=!0;var Tt=To,ys=new H,Un=new Tt,Cf=new H(0,0,0),Rf=new H(1,1,1),Ti=new H,Ta=new H,fn=new H,nh=new Tt,ih=new Qn,Ii=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pf=0,sh=new H,xs=new Qn,ri=new Tt,Aa=new H,pr=new H,If=new H,Lf=new Qn,rh=new H(1,0,0),ah=new H(0,1,0),oh=new H(0,0,1),lh={type:"added"},Nf={type:"removed"},bs={type:"childadded",child:null},Jl={type:"childremoved",child:null},gn=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Ii,i=new Qn,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new $e}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(rh,e)}rotateY(e){return this.rotateOnAxis(ah,e)}rotateZ(e){return this.rotateOnAxis(oh,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rh,e)}translateY(e){return this.translateOnAxis(ah,e)}translateZ(e){return this.translateOnAxis(oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Aa.copy(e):Aa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(pr,Aa,this.up):ri.lookAt(Aa,pr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ri),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),bs.child=e,this.dispatchEvent(bs),bs.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nf),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,If),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new H(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),d=this._getHandJoint(c,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Fc(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kl(a,r,e+1/3),this.g=Kl(a,r,e),this.b=Kl(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=id[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return et.workingToColorSpace(jt.copy(this),e),Math.round(nt(jt.r*255,0,255))*65536+Math.round(nt(jt.g*255,0,255))*256+Math.round(nt(jt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(jt.copy(this),t);let i=jt.r,s=jt.g,r=jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=ln){et.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,s=jt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Ea);let i=vr(Ai.h,Ea.h,t),s=vr(Ai.s,Ea.s,t),r=vr(Ai.l,Ea.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Oe;Oe.NAMES=id;var ks=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new H,ai=new H,jl=new H,oi=new H,Ms=new H,Ss=new H,ch=new H,Ql=new H,ec=new H,tc=new H,nc=new wt,ic=new wt,sc=new wt,Pi=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),ai.subVectors(i,t),jl.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ai),l=Fn.dot(jl),c=ai.dot(ai),h=ai.dot(jl),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,i),sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nc,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),ai.subVectors(e,t),Fn.cross(ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,i),Ss.subVectors(r,i),Ql.subVectors(e,i);let l=Ms.dot(Ql),c=Ss.dot(Ql);if(l<=0&&c<=0)return t.copy(i);ec.subVectors(e,s);let h=Ms.dot(ec),p=Ss.dot(ec);if(h>=0&&p<=h)return t.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ms,a);tc.subVectors(e,r);let f=Ms.dot(tc),_=Ss.dot(tc);if(_>=0&&f<=_)return t.copy(r);let b=f*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Ss,o);let m=h*_-f*p;if(m<=0&&p-h>=0&&f-_>=0)return ch.subVectors(r,s),o=(p-h)/(p-h+(f-_)),t.copy(s).addScaledVector(ch,o);let d=1/(m+b+u);return a=b*d,o=u*d,t.copy(i).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),Ra.subVectors(this.max,fr),ws.subVectors(e.a,fr),Ts.subVectors(e.b,fr),As.subVectors(e.c,fr),Ei.subVectors(Ts,ws),Ci.subVectors(As,Ts),Ki.subVectors(ws,As);let t=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-Ki.z,Ki.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,Ki.z,0,-Ki.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-Ki.y,Ki.x,0];return!rc(t,ws,Ts,As,Ra)||(t=[1,0,0,0,1,0,0,0,1],!rc(t,ws,Ts,As,Ra))?!1:(Pa.crossVectors(Ei,Ci),t=[Pa.x,Pa.y,Pa.z],rc(t,ws,Ts,As,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new H,new H,new H,new H,new H,new H,new H,new H],On=new H,Ca=new Li,ws=new H,Ts=new H,As=new H,Ei=new H,Ci=new H,Ki=new H,fr=new H,Ra=new H,Pa=new H,ji=new H;function rc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ji.fromArray(n,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),h=i.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ut=new H,Ia=new Fe,Uf=0,Pt=class extends jn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Is(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Is(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Is(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ar=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Er=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ff=new Li,mr=new H,ac=new H,ns=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ff.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(ac)),this.expandByPoint(mr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Of=0,Tn=new Tt,oc=new gn,Es=new H,mn=new Li,gr=new Li,Ht=new H,Ot=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?Er:Ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(mn.min,gr.min),mn.expandByPoint(Ht),Ht.addVectors(mn.max,gr.max),mn.expandByPoint(Ht)):(mn.expandByPoint(gr.min),mn.expandByPoint(gr.max))}mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),Ht.add(Es)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let g=0;g<i.count;g++)o[g]=new H,l[g]=new H;let c=new H,h=new H,p=new H,u=new Fe,f=new Fe,_=new Fe,b=new H,m=new H;function d(g,A,R){c.fromBufferAttribute(i,g),h.fromBufferAttribute(i,A),p.fromBufferAttribute(i,R),u.fromBufferAttribute(r,g),f.fromBufferAttribute(r,A),_.fromBufferAttribute(r,R),h.sub(c),p.sub(c),f.sub(u),_.sub(u);let L=1/(f.x*_.y-_.x*f.y);isFinite(L)&&(b.copy(h).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(L),m.copy(p).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(L),o[g].add(b),o[A].add(b),o[R].add(b),l[g].add(m),l[A].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let g=0,A=M.length;g<A;++g){let R=M[g],L=R.start,P=R.count;for(let F=L,I=L+P;F<I;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let C=new H,y=new H,x=new H,w=new H;function T(g){x.fromBufferAttribute(s,g),w.copy(x);let A=o[g];C.copy(A),C.sub(x.multiplyScalar(x.dot(A))).normalize(),y.crossVectors(w,A);let L=y.dot(l[g])<0?-1:1;a.setXYZW(g,C.x,C.y,C.z,L)}for(let g=0,A=M.length;g<A;++g){let R=M[g],L=R.start,P=R.count;for(let F=L,I=L+P;F<I;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,p=new H;if(e)for(let u=0,f=e.count;u<f;u+=3){let _=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let d=0;d<h;d++)u[_++]=c[f++]}return new Pt(u,h,p)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lc=new H,kf=new H,Bf=new $e,kn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lc.subVectors(i,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bf.getNormalMatrix(e),s=this.coplanarPoint(lc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zf=0,Ni=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Gs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new kn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new H,cc=new H,La=new H,Na=new H,Cr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cc.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(La),o=Na.dot(this.direction),l=-Na.dot(La),c=Na.lengthSq(),h=Math.abs(1-a*a),p,u,f,_;if(h>0)if(p=a*l-o,u=a*o-l,_=r*h,p>=0)if(u>=-_)if(u<=_){let b=1/h;p*=b,u*=b,f=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(cc).addScaledVector(La,u),f}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,f=e.z-a.z,_=t.x-a.x,b=t.y-a.y,m=t.z-a.z,d=i.x-a.x,M=i.y-a.y,C=i.z-a.z,y=Math.abs(l),x=Math.abs(c),w=Math.abs(h),T,g,A,R,L,P,F,I,B,J,X,N;if(y>=x&&y>=w?(A=l,P=p,B=_,N=d,l>=0?(T=c,g=h,R=u,L=f,F=b,I=m,J=M,X=C):(T=h,g=c,R=f,L=u,F=m,I=b,J=C,X=M)):x>=w?(A=c,P=u,B=b,N=M,c>=0?(T=h,g=l,R=f,L=p,F=m,I=_,J=C,X=d):(T=l,g=h,R=p,L=f,F=_,I=m,J=d,X=C)):(A=h,P=f,B=m,N=C,h>=0?(T=l,g=c,R=p,L=u,F=_,I=b,J=d,X=M):(T=c,g=l,R=u,L=p,F=b,I=_,J=M,X=d)),A===0)return null;let k=T/A,$=g/A,G=1/A,te=R-k*P,oe=L-$*P,ye=F-k*B,xe=I-$*B,He=J-k*N,W=X-$*N,z=He*xe-W*ye,ce=te*W-oe*He,Re=ye*oe-xe*te;if(s){if(z<0||ce<0||Re<0)return null}else if((z<0||ce<0||Re<0)&&(z>0||ce>0||Re>0))return null;let Me=z+ce+Re;if(Me===0)return null;let qe=G*(z*P+ce*B+Re*N);return(Me>0?qe<0:qe>0)?null:this.at(qe/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uh=new Tt,Qi=new Cr,Da=new ns,hh=new H,Ua=new H,Fa=new H,Oa=new H,uc=new H,ka=new H,dh=new H,Ba=new H,vt=class extends gn{constructor(e=new Ot,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(uc.fromBufferAttribute(p,e),a?ka.addScaledVector(uc,h):ka.addScaledVector(uc.sub(t),h))}t.add(ka)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Da.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Da,hh)===null||Qi.origin.distanceToSquared(hh)>(e.far-e.near)**2))&&(uh.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(uh),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],d=a[m.materialIndex],M=Math.max(m.start,f.start),C=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,x=C;y<x;y+=3){let w=o.getX(y),T=o.getX(y+1),g=o.getX(y+2);s=za(this,d,e,i,c,h,p,w,T,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=_,d=b;m<d;m+=3){let M=o.getX(m),C=o.getX(m+1),y=o.getX(m+2);s=za(this,a,e,i,c,h,p,M,C,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],d=a[m.materialIndex],M=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,x=C;y<x;y+=3){let w=y,T=y+1,g=y+2;s=za(this,d,e,i,c,h,p,w,T,g),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=_,d=b;m<d;m+=3){let M=m,C=m+1,y=m+2;s=za(this,a,e,i,c,h,p,M,C,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Vf(n,e,t,i,s,r,a,o){let l;if(e.side===$t?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ki,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ba);return c<t.near||c>t.far?null:{distance:c,point:Ba.clone(),object:n}}function za(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ua),n.getVertexPosition(l,Fa),n.getVertexPosition(c,Oa);let h=Vf(n,e,t,i,Ua,Fa,Oa,dh);if(h){let p=new H;Pi.getBarycoord(dh,Ua,Fa,Oa,p),s&&(h.uv=Pi.getInterpolatedAttribute(s,o,l,c,p,new Fe)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,o,l,c,p,new Fe)),a&&(h.normal=Pi.getInterpolatedAttribute(a,o,l,c,p,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};Pi.getNormal(Ua,Fa,Oa,u.normal),h.face=u,h.barycoord=p}return h}var oo=class extends un{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Gt,h=Gt,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=new ns,Hf=new Fe(.5,.5),Va=new H,Rr=class{constructor(e=new kn,t=new kn,i=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],f=r[7],_=r[8],b=r[9],m=r[10],d=r[11],M=r[12],C=r[13],y=r[14],x=r[15];if(s[0].setComponents(c-a,f-h,d-_,x-M).normalize(),s[1].setComponents(c+a,f+h,d+_,x+M).normalize(),s[2].setComponents(c+o,f+p,d+b,x+C).normalize(),s[3].setComponents(c-o,f-p,d-b,x-C).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,d-m,x-y).normalize();else if(s[4].setComponents(c-l,f-u,d-m,x-y).normalize(),t===Bn)s[5].setComponents(c+l,f+u,d+m,x+y).normalize();else if(t===Mr)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=Hf.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lo=class extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ph=new Tt,gc=new Cr,Ha=new ns,Ga=new H,Bs=class extends gn{constructor(e=new Ot,t=new lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;ph.copy(s).invert(),gc.copy(e.ray).applyMatrix4(ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=u,b=f;_<b;_++){let m=c.getX(_);Ga.fromBufferAttribute(p,m),fh(Ga,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let _=u,b=f;_<b;_++)Ga.fromBufferAttribute(p,_),fh(Ga,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fh(n,e,t,i,s,r,a){let o=gc.distanceSqToPoint(n);if(o<t){let l=new H;gc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends un{constructor(e=[],t=Bi,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Di=class extends un{constructor(e,t,i=Hn,s,r,a,o=Gt,l=Gt,c,h=Kn,p=1){if(h!==Kn&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},co=class extends Di{constructor(e,t=Hn,i=Bi,s,r,a=Gt,o=Gt,l,c=Kn){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zs=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,f=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(p,2));function _(b,m,d,M,C,y,x,w,T,g,A){let R=y/T,L=x/g,P=y/2,F=x/2,I=w/2,B=T+1,J=g+1,X=0,N=0,k=new H;for(let $=0;$<J;$++){let G=$*L-F;for(let te=0;te<B;te++){let oe=te*R-P;k[b]=oe*M,k[m]=G*C,k[d]=I,c.push(k.x,k.y,k.z),k[b]=0,k[m]=0,k[d]=w>0?1:-1,h.push(k.x,k.y,k.z),p.push(te/T),p.push(1-$/g),X+=1}}for(let $=0;$<g;$++)for(let G=0;G<T;G++){let te=u+G+B*$,oe=u+G+B*($+1),ye=u+(G+1)+B*($+1),xe=u+(G+1)+B*$;l.push(te,oe,xe),l.push(oe,ye,xe),N+=6}o.addGroup(f,N,A),f+=N,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Lr=class n extends Ot{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new H,h=new Fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=i+p/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var di=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,u=t/l,f=[],_=[],b=[],m=[];for(let d=0;d<h;d++){let M=d*u-a;for(let C=0;C<c;C++){let y=C*p-r;_.push(y,-M,0),b.push(0,0,1),m.push(C/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let C=M+c*d,y=M+c*(d+1),x=M+1+c*(d+1),w=M+1+c*d;f.push(C,y,w),f.push(y,x,w)}this.setIndex(f),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(b,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Nr=class n extends Ot{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/s,f=new H,_=new Fe;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let d=r+m/i*a;f.x=p*Math.cos(d),f.y=p*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,h.push(_.x,_.y)}p+=u}for(let b=0;b<s;b++){let m=b*(i+1);for(let d=0;d<i;d++){let M=d+m,C=M,y=M+i+1,x=M+i+2,w=M+1;o.push(C,y,w),o.push(y,x,w)}}this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var pi=class n extends Ot{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new H,u=new H,f=[],_=[],b=[],m=[];for(let d=0;d<=i;d++){let M=[],C=d/i,y=a+C*o,x=e*Math.cos(y),w=Math.sqrt(e*e-x*x),T=0;d===0&&a===0?T=.5/t:d===i&&l===Math.PI&&(T=-.5/t);for(let g=0;g<=t;g++){let A=g/t,R=s+A*r;p.x=-w*Math.cos(R),p.y=x,p.z=w*Math.sin(R),_.push(p.x,p.y,p.z),u.copy(p).normalize(),b.push(u.x,u.y,u.z),m.push(A+T,1-C),M.push(c++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){let C=h[d][M+1],y=h[d][M],x=h[d+1][M],w=h[d+1][M+1];(d!==0||a>0)&&f.push(C,y,w),(d!==i-1||l<Math.PI)&&f.push(y,x,w)}this.setIndex(f),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(b,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function as(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mh(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function en(n){let e={};for(let t=0;t<n.length;t++){let i=as(n[t]);for(let s in i)e[s]=i[s]}return e}function mh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Oc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var gi={clone:as,merge:en},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=Gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vs=class extends ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var uo=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ui=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},po=class extends Ui{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fc:r=e,o=2*t-i;break;case mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:a=e,l=2*i-t;break;case mc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(i-t)/(s-t),b=_*_,m=b*_,d=-u*m+2*u*b-u*_,M=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*_+1,C=(-1-f)*m+(1.5+f)*b+.5*_,y=f*m-f*b;for(let x=0;x!==o;++x)r[x]=d*a[h+x]+M*a[c+x]+C*a[l+x]+y*a[p+x];return r}},fo=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},mo=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},go=class extends Ui{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(i-t)/(s-t),b=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*_;return r}let u=o*2,f=e-1;for(let _=0;_!==o;++_){let b=a[c+_],m=a[l+_],d=f*u+_*2,M=p[d],C=p[d+1],y=e*u+_*2,x=h[y],w=h[y+1],T=Zf(i,t,M,x,s);r[_]=sd(T,b,C,w,m)}return r}};function sd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function qf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Zf(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=sd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=qf(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hc(e.settings)&&(i.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break;case dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hc(this.settings)&&(gh(this.settings.inTangents,e),gh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&lf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,u=p-i,f=p+i;for(let _=0;_!==i;++_){let b=t[p+_];if(b!==t[u+_]||b!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=io;var Fi=class extends _n{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=yr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};_o.prototype.ValueTypeName="color";var vo=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};vo.prototype.ValueTypeName="number";var yo=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Dr=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends _n{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=yr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};xo.prototype.ValueTypeName="vector";var bo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],_=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new bo,Mo=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=new H,$a=new Qn,Xn=new H,Ur=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,$a,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,$a,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Wa,$a,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,$a,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new H,_h=new Fe,vh=new Fe,Qt=class extends Ur{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,_h,vh),t.subVectors(vh,_h)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fi=class extends Ur{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rs=-90,Ps=1,So=class extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Rs,Ps,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Rs,Ps,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Rs,Ps,e,t);a.layers=this.layers,this.add(a);let o=new Qt(Rs,Ps,e,t);o.layers=this.layers,this.add(o);let l=new Qt(Rs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Rs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},wo=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Fr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Xf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xf(){this._document.hidden===!1&&this.reset()}var kc="\\[\\]\\.:\\/",Yf=new RegExp("["+kc+"]","g"),Bc="[^"+kc+"]",Jf="[^"+kc.replace("\\.","")+"]",Kf=/((?:WC+[\/:])*)/.source.replace("WC",Bc),jf=/(WCOD+)?/.source.replace("WCOD",Jf),Qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),tm=new RegExp("^"+Kf+jf+Qf+em+"$"),nm=["material","materials","bones","map"],_c=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=_c;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dx=new Float32Array(1);var $c=class $c{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};$c.prototype.isMatrix2=!0;var vc=$c;function zc(n,e,t,i){let s=im(i);switch(t){case Pc:return n*e;case Lc:return n*e/s.components*s.byteLength;case Lo:return n*e/s.components*s.byteLength;case Hi:return n*e*2/s.components*s.byteLength;case No:return n*e*2/s.components*s.byteLength;case Ic:return n*e*3/s.components*s.byteLength;case En:return n*e*4/s.components*s.byteLength;case Do:return n*e*4/s.components*s.byteLength;case qr:case Zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xr:case Yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:case ko:return Math.max(n,16)*Math.max(e,8)/4;case Uo:case Oo:return Math.max(n,8)*Math.max(e,8)/2;case Bo:case zo:case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Jr:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rl:case al:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ll:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kr:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function im(n){switch(n){case yn:case Ac:return{byteLength:1,components:1};case Ws:case Ec:case kt:return{byteLength:2,components:1};case Po:case Io:return{byteLength:2,components:4};case Hn:case Ro:case Gn:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ed(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rm(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,h);else{p.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<p.length;f++){let _=p[u],b=p[f];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++u,p[u]=b)}p.length=u+1;for(let f=0,_=p.length;f<_;f++){let b=p[f];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,rg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o0=`uniform sampler2D t2D;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,m0=`#define DISTANCE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,b0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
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
}`,w0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,E0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,I0=`#define STANDARD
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
}`,L0=`#define TOON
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
}`,N0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:am,alphahash_pars_fragment:om,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:um,alphatest_pars_fragment:hm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:fm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:_m,bsdfs:vm,iridescence_fragment:ym,bumpmap_pars_fragment:xm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:wm,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Em,color_vertex:Cm,common:Rm,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Lm,displacementmap_vertex:Nm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Um,colorspace_fragment:Fm,colorspace_pars_fragment:Om,envmap_fragment:km,envmap_common_pars_fragment:Bm,envmap_pars_fragment:zm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:jm,envmap_vertex:Hm,fog_vertex:Gm,fog_pars_vertex:Wm,fog_fragment:$m,fog_pars_fragment:qm,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:Xm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Jm,lights_pars_begin:Km,lights_toon_fragment:Qm,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:og,lightprobes_pars_fragment:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:fg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:vg,morphinstance_vertex:yg,morphcolor_vertex:xg,morphnormal_vertex:bg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:wg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Eg,normal_vertex:Cg,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Ng,opaque_fragment:Dg,packing:Ug,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:kg,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Wg,shadowmask_pars_fragment:$g,skinbase_vertex:qg,skinning_pars_vertex:Zg,skinning_vertex:Xg,skinnormal_vertex:Yg,specularmap_fragment:Jg,specularmap_pars_fragment:Kg,tonemapping_fragment:jg,tonemapping_pars_fragment:Qg,transmission_fragment:e0,transmission_pars_fragment:t0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:r0,background_vert:a0,background_frag:o0,backgroundCube_vert:l0,backgroundCube_frag:c0,cube_vert:u0,cube_frag:h0,depth_vert:d0,depth_frag:p0,distance_vert:f0,distance_frag:m0,equirect_vert:g0,equirect_frag:_0,linedashed_vert:v0,linedashed_frag:y0,meshbasic_vert:x0,meshbasic_frag:b0,meshlambert_vert:M0,meshlambert_frag:S0,meshmatcap_vert:w0,meshmatcap_frag:T0,meshnormal_vert:A0,meshnormal_frag:E0,meshphong_vert:C0,meshphong_frag:R0,meshphysical_vert:P0,meshphysical_frag:I0,meshtoon_vert:L0,meshtoon_frag:N0,points_vert:D0,points_frag:U0,shadow_vert:F0,shadow_frag:O0,sprite_vert:k0,sprite_frag:B0},_e={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ti={basic:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:en([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:en([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:en([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:en([_e.points,_e.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:en([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:en([_e.common,_e.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:en([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:en([_e.sprite,_e.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:en([_e.common,_e.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:en([_e.lights,_e.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ti.physical={uniforms:en([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var pl={r:0,b:0,g:0},z0=new Tt,Cd=new $e;Cd.set(-1,0,0,0,1,0,0,0,1);function V0(n,e,t,i,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,h=null,p=0,u=null;function f(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let y=M.backgroundBlurriness>0;C=e.get(C,y)}return C}function _(M){let C=!1,y=f(M);y===null?m(a,o):y&&y.isColor&&(m(y,1),C=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(M,C){let y=f(C);y&&(y.isCubeTexture||y.mapping===Wr)?(c===void 0&&(c=new vt(new zs(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:as(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cd),c.material.toneMapped=et.getTransfer(y.colorSpace)!==lt,(h!==y||p!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new vt(new di(2,2),new ot({name:"BackgroundMaterial",uniforms:as(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=et.getTransfer(y.colorSpace)!==lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,p=y.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,C){M.getRGB(pl,Oc(n)),t.buffers.color.setClear(pl.r,pl.g,pl.b,C,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:_,addToRenderList:b,dispose:d}}function H0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,P,F,I,B){let J=!1,X=p(L,I,F,P);r!==X&&(r=X,c(r.object)),J=f(L,I,F,B),J&&_(L,I,F,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(L,P,F,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function p(L,P,F,I){let B=I.wireframe===!0,J=i[P.id];J===void 0&&(J={},i[P.id]=J);let X=L.isInstancedMesh===!0?L.id:0,N=J[X];N===void 0&&(N={},J[X]=N);let k=N[F.id];k===void 0&&(k={},N[F.id]=k);let $=k[B];return $===void 0&&($=u(l()),k[B]=$),$}function u(L){let P=[],F=[],I=[];for(let B=0;B<t;B++)P[B]=0,F[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,P,F,I){let B=r.attributes,J=P.attributes,X=0,N=F.getAttributes();for(let k in N)if(N[k].location>=0){let G=B[k],te=J[k];if(te===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),G===void 0||G.attribute!==te||te&&G.data!==te.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function _(L,P,F,I){let B={},J=P.attributes,X=0,N=F.getAttributes();for(let k in N)if(N[k].location>=0){let G=J[k];G===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(G=L.instanceColor));let te={};te.attribute=G,G&&G.data&&(te.data=G.data),B[k]=te,X++}r.attributes=B,r.attributesNum=X,r.index=I}function b(){let L=r.newAttributes;for(let P=0,F=L.length;P<F;P++)L[P]=0}function m(L){d(L,0)}function d(L,P){let F=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;F[L]=1,I[L]===0&&(n.enableVertexAttribArray(L),I[L]=1),B[L]!==P&&(n.vertexAttribDivisor(L,P),B[L]=P)}function M(){let L=r.newAttributes,P=r.enabledAttributes;for(let F=0,I=P.length;F<I;F++)P[F]!==L[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function C(L,P,F,I,B,J,X){X===!0?n.vertexAttribIPointer(L,P,F,B,J):n.vertexAttribPointer(L,P,F,I,B,J)}function y(L,P,F,I){b();let B=I.attributes,J=F.getAttributes(),X=P.defaultAttributeValues;for(let N in J){let k=J[N];if(k.location>=0){let $=B[N];if($===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let G=$.normalized,te=$.itemSize,oe=e.get($);if(oe===void 0)continue;let ye=oe.buffer,xe=oe.type,He=oe.bytesPerElement,W=xe===n.INT||xe===n.UNSIGNED_INT||$.gpuType===Ro;if($.isInterleavedBufferAttribute){let z=$.data,ce=z.stride,Re=$.offset;if(z.isInstancedInterleavedBuffer){for(let Me=0;Me<k.locationSize;Me++)d(k.location+Me,z.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Me=0;Me<k.locationSize;Me++)m(k.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let Me=0;Me<k.locationSize;Me++)C(k.location+Me,te/k.locationSize,xe,G,ce*He,(Re+te/k.locationSize*Me)*He,W)}else{if($.isInstancedBufferAttribute){for(let z=0;z<k.locationSize;z++)d(k.location+z,$.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let z=0;z<k.locationSize;z++)m(k.location+z);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let z=0;z<k.locationSize;z++)C(k.location+z,te/k.locationSize,xe,G,te*He,te/k.locationSize*z*He,W)}}else if(X!==void 0){let G=X[N];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(k.location,G);break;case 3:n.vertexAttrib3fv(k.location,G);break;case 4:n.vertexAttrib4fv(k.location,G);break;default:n.vertexAttrib1fv(k.location,G)}}}}M()}function x(){A();for(let L in i){let P=i[L];for(let F in P){let I=P[F];for(let B in I){let J=I[B];for(let X in J)h(J[X].object),delete J[X];delete I[B]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let P=i[L.id];for(let F in P){let I=P[F];for(let B in I){let J=I[B];for(let X in J)h(J[X].object),delete J[X];delete I[B]}}delete i[L.id]}function T(L){for(let P in i){let F=i[P];for(let I in F){let B=F[I];if(B[L.id]===void 0)continue;let J=B[L.id];for(let X in J)h(J[X].object),delete J[X];delete B[L.id]}}}function g(L){for(let P in i){let F=i[P],I=L.isInstancedMesh===!0?L.id:0,B=F[I];if(B!==void 0){for(let J in B){let X=B[J];for(let N in X)h(X[N].object),delete X[N];delete B[J]}delete F[I],Object.keys(F).length===0&&delete i[P]}}}function A(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:x,releaseStatesOfGeometry:w,releaseStatesOfObject:g,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function G0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==En&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let g=T===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==yn&&T!==Gn&&!g&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:y,maxSamples:x,samples:w}}function $0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new kn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||i!==0||s;return s=u,i=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,f){let _=p.clippingPlanes,b=p.clipIntersection,m=p.clipShadows,d=n.get(p);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,C=M*4,y=d.clippingState||null;l.value=y,y=h(_,u,C,f);for(let x=0;x!==C;++x)y[x]=t[x];d.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,u,f,_){let b=p!==null?p.length:0,m=null;if(b!==0){if(m=l.value,_!==!0||m===null){let d=f+b*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let C=0,y=f;C!==b;++C,y+=4)a.copy(p[C]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Xs=4,q0=6,Z0=20,X0=256,jr=new fi,ad=new Oe,qc=null,Zc=0,Xc=0,Yc=!1,Y0=new H,os=new H,ml=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Y0}=r;qc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(qc,Zc,Xc),this._renderer.xr.enabled=Yc,e.scissorTest=!1,Zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:kt,format:En,colorSpace:xr,depthBuffer:!1},s=od(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=J0(r)),this._blurMaterial=j0(r,e,t),this._ggxMaterial=K0(r,e,t)}return s}_compileMaterial(e){let t=new vt(new Ot,e);this._renderer.compile(t,jr)}_sceneToCubeUV(e,t,i,s,r){let l=new Qt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,f=p.toneMapping;p.getClearColor(ad),p.toneMapping=Vn,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new zs,new hi({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,d=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,d=!0):(m.color.copy(ad),d=!0);for(let C=0;C<6;C++){let y=C%3;y===0?(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[C],r.y,r.z)):y===1?(l.up.set(0,0,c[C]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[C],r.z)):(l.up.set(0,c[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[C]));let x=this._cubeSize;Zs(s,y*x,C>2?x:0,x,x),p.setRenderTarget(s),d&&p.render(b,l),p.render(e,l)}p.toneMapping=f,p.autoClear=u,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Bi||e.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Zs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,jr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),p=Math.sqrt(c*c-h*h),u=c*1.25,f=p*u,{_lodMax:_}=this,b=this._sizeLods[i],m=3*b*(i>_-Xs?i-_+Xs:0),d=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=_-t,Zs(r,m,d,3*b,2*b),s.setRenderTarget(r),s.render(o,jr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-i,Zs(e,m,d,3*b,2*b),s.setRenderTarget(e),s.render(o,jr)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],p=3*h*(s>this._lodMax-Xs?s-this._lodMax+Xs:0),u=4*(this._cubeSize-h);Zs(t,p,u,3*h,2*h),a.setRenderTarget(t),a.render(l,jr)}};function J0(n){let e=[],t=[],i=n,s=n-Xs+1+q0;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],p=6,u=6,f=3,_=new Float32Array(f*u*p),b=new Float32Array(f*u*p);for(let d=0;d<p;d++){let M=d%3*2/3-1,C=d>2?0:-1,y=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];_.set(y,f*u*d);for(let x=0;x<u;x++){let w=h[x*2]*2-1,T=h[x*2+1]*2-1;d===0?os.set(1,T,w):d===1?os.set(-w,1,-T):d===2?os.set(-w,T,1):d===3?os.set(-1,T,-w):d===4?os.set(-w,-1,T):os.set(w,T,-1),os.toArray(b,(d*u+x)*f)}}let m=new Ot;m.setAttribute("position",new Pt(_,f)),m.setAttribute("outputDirection",new Pt(b,f)),t.push(new vt(m,null)),i>Xs&&i--}return{lodMeshes:t,sizeLods:e}}function od(n,e,t){let i=new At(n,e,t);return i.texture.mapping=Wr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function K0(n,e,t){return new ot({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:X0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vl(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function j0(n,e,t){return new ot({name:"SphericalGaussianBlur",defines:{SAMPLES:Z0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:vl(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function ld(){return new ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function cd(){return new ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function vl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var gl=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new ot({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:An});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=Wt),new So(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function Q0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ao||f===Eo)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new gl(_.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,_=f===Ao||f===Eo,b=f===Bi||f===rs;if(_||b){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new ml(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return _&&M&&M.height>0||b&&M&&l(M)?(i===null&&(i=new ml(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ao?u.mapping=Bi:f===Eo&&(u.mapping=rs),u}function l(u){let f=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function e_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ts("WebGLRenderer: "+i+" extension not supported."),s}}}function t_(n,e,t,i){let s={},r=new WeakMap;function a(p){let u=p.target;u.index!==null&&e.remove(u.index);for(let _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(p,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(p){let u=p.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(p){let u=[],f=p.index,_=p.attributes.position,b=0;if(_===void 0)return;if(f!==null){let M=f.array;b=f.version;for(let C=0,y=M.length;C<y;C+=3){let x=M[C+0],w=M[C+1],T=M[C+2];u.push(x,w,w,T,T,x)}}else{let M=_.array;b=_.version;for(let C=0,y=M.length/3-1;C<y;C+=3){let x=C+0,w=C+1,T=C+2;u.push(x,w,w,T,T,x)}}let m=new(_.count>=65535?Er:Ar)(u,1);m.version=b;let d=r.get(p);d&&e.remove(d),r.set(p,m)}function h(p){let u=r.get(p);if(u){let f=p.index;f!==null&&u.version<f.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function n_(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*a),t.update(u,i,1)}function c(p,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,p*a,f),t.update(u,i,f))}function h(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,f);let b=0;for(let m=0;m<f;m++)b+=u[m];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function i_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function s_(n,e,t){let i=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==p){let A=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;f===!0&&(C=1),_===!0&&(C=2),b===!0&&(C=3);let y=o.attributes.position.count*C,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*x*4*p),T=new wr(w,y,x,p);T.type=Gn,T.needsUpdate=!0;let g=C*4;for(let R=0;R<p;R++){let L=m[R],P=d[R],F=M[R],I=y*x*4*R;for(let B=0;B<L.count;B++){let J=B*g;f===!0&&(s.fromBufferAttribute(L,B),w[I+J+0]=s.x,w[I+J+1]=s.y,w[I+J+2]=s.z,w[I+J+3]=0),_===!0&&(s.fromBufferAttribute(P,B),w[I+J+4]=s.x,w[I+J+5]=s.y,w[I+J+6]=s.z,w[I+J+7]=0),b===!0&&(s.fromBufferAttribute(F,B),w[I+J+8]=s.x,w[I+J+9]=s.y,w[I+J+10]=s.z,w[I+J+11]=F.itemSize===4?s.w:1)}}u={count:p,texture:T,size:new Fe(y,x)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function r_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var a_={[kr]:"LINEAR_TONE_MAPPING",[Br]:"REINHARD_TONE_MAPPING",[zr]:"CINEON_TONE_MAPPING",[ss]:"ACES_FILMIC_TONE_MAPPING",[Hr]:"AGX_TONE_MAPPING",[Gr]:"NEUTRAL_TONE_MAPPING",[Vr]:"CUSTOM_TONE_MAPPING"};function o_(n,e,t,i,s,r){let a=new At(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ot;c.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new bt([0,2,0,0,2,0],2));let h=new Vs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new vt(c,h),u=new fi(-1,1,1,-1,0,1),f=null,_=null,b=!1,m,d=null,M=[],C=!1;this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let w=0;w<M.length;w++){let T=M[w];T.setSize&&T.setSize(y,x)}},this.setEffects=function(y){M=y,C=M.length>0&&M[0].isRenderPass===!0;let x=a.width,w=a.height;M.length>0&&o===null&&(o=new At(x,w,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new At(x,w,{type:kt,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<M.length;T++){let g=M[T];g.setSize&&g.setSize(x,w)}},this.begin=function(y,x){if(b||y.toneMapping===Vn&&M.length===0)return!1;if(d=x,x!==null){let w=x.width,T=x.height;(a.width!==w||a.height!==T)&&this.setSize(w,T)}return C===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Vn,!0},this.hasRenderPass=function(){return C},this.end=function(y,x){y.toneMapping=m,b=!0;let w=a,T=o;for(let g=0;g<M.length;g++){let A=M[g];A.enabled!==!1&&(A.render(y,T,w,x),A.needsSwap!==!1&&(w=T,T=T===o?l:o))}if(f!==y.outputColorSpace||_!==y.toneMapping){f=y.outputColorSpace,_=y.toneMapping,h.defines={},et.getTransfer(f)===lt&&(h.defines.SRGB_TRANSFER="");let g=a_[_];g&&(h.defines[g]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(d),y.render(p,u),d=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Rd=new un,jc=new Di(1,1),Pd=new wr,Id=new ao,Ld=new Pr,ud=[],hd=[],dd=new Float32Array(16),pd=new Float32Array(9),fd=new Float32Array(4);function Js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ud[s];if(r===void 0&&(r=new Float32Array(s),ud[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yl(n,e){let t=hd[e];t===void 0&&(t=new Int32Array(e),hd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function l_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function d_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;fd.set(i),n.uniformMatrix2fv(this.addr,!1,fd),zt(t,i)}}function p_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;pd.set(i),n.uniformMatrix3fv(this.addr,!1,pd),zt(t,i)}}function f_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;dd.set(i),n.uniformMatrix4fv(this.addr,!1,dd),zt(t,i)}}function m_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function y_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function S_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jc.compareFunction=t.isReversedDepthBuffer()?dl:hl,r=jc):r=Rd,t.setTexture2D(e||r,s)}function w_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Id,s)}function T_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ld,s)}function A_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pd,s)}function E_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return u_;case 35666:return h_;case 35674:return d_;case 35675:return p_;case 35676:return f_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return x_;case 36295:return b_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function C_(n,e){n.uniform1fv(this.addr,e)}function R_(n,e){let t=Js(e,this.size,2);n.uniform2fv(this.addr,t)}function P_(n,e){let t=Js(e,this.size,3);n.uniform3fv(this.addr,t)}function I_(n,e){let t=Js(e,this.size,4);n.uniform4fv(this.addr,t)}function L_(n,e){let t=Js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N_(n,e){let t=Js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function D_(n,e){let t=Js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function U_(n,e){n.uniform1iv(this.addr,e)}function F_(n,e){n.uniform2iv(this.addr,e)}function O_(n,e){n.uniform3iv(this.addr,e)}function k_(n,e){n.uniform4iv(this.addr,e)}function B_(n,e){n.uniform1uiv(this.addr,e)}function z_(n,e){n.uniform2uiv(this.addr,e)}function V_(n,e){n.uniform3uiv(this.addr,e)}function H_(n,e){n.uniform4uiv(this.addr,e)}function G_(n,e,t){let i=this.cache,s=e.length,r=yl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jc:a=Rd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function W_(n,e,t){let i=this.cache,s=e.length,r=yl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Id,r[a])}function $_(n,e,t){let i=this.cache,s=e.length,r=yl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ld,r[a])}function q_(n,e,t){let i=this.cache,s=e.length,r=yl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pd,r[a])}function Z_(n){switch(n){case 5126:return C_;case 35664:return R_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return N_;case 35676:return D_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return B_;case 36294:return z_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return q_}}var Qc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}},eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z_(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function md(n,e){n.seq.push(e),n.map[e.id]=e}function X_(n,e,t){let i=n.name,s=i.length;for(Jc.lastIndex=0;;){let r=Jc.exec(i),a=Jc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){md(t,c===void 0?new Qc(o,n,e):new eu(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new tu(o),md(t,p)),t=p}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);X_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function gd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Y_=37297,J_=0;function K_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var _d=new $e;function j_(n){et._getMatrix(_d,et.workingColorSpace,n);let e=`mat3( ${_d.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case br:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+K_(n.getShaderSource(e),o)}else return r}function Q_(n,e){let t=j_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ev={[kr]:"Linear",[Br]:"Reinhard",[zr]:"Cineon",[ss]:"ACESFilmic",[Hr]:"AgX",[Gr]:"Neutral",[Vr]:"Custom"};function tv(n,e){let t=ev[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fl=new H;function nv(){et.getLuminanceCoefficients(fl);let n=fl.x.toFixed(4),e=fl.y.toFixed(4),t=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function sv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ea(n){return n!==""}function yd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace(av,lv)}var ov=new Map;function lv(n,e){let t=Je[e];if(t===void 0){let i=ov.get(e);if(i!==void 0)t=Je[i],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return nu(t)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(n){return n.replace(cv,uv)}function uv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var hv={[Or]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function dv(n){return hv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pv={[Bi]:"ENVMAP_TYPE_CUBE",[rs]:"ENVMAP_TYPE_CUBE",[Wr]:"ENVMAP_TYPE_CUBE_UV"};function fv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":pv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var mv={[rs]:"ENVMAP_MODE_REFRACTION"};function gv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[wc]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[Vh]:"ENVMAP_BLENDING_ADD"};function vv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_v[n.combine]||"ENVMAP_BLENDING_NONE"}function yv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=dv(t),c=fv(t),h=gv(t),p=vv(t),u=yv(t),f=iv(t),_=sv(r),b=s.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ea).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ea).join(`
`),d.length>0&&(d+=`
`)):(m=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),d=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Vn?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Q_("linearToOutputTexel",t.outputColorSpace),nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=nu(a),a=yd(a,t),a=xd(a,t),o=nu(o),o=yd(o,t),o=xd(o,t),a=bd(a),o=bd(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let C=M+m+a,y=M+d+o,x=gd(s,s.VERTEX_SHADER,C),w=gd(s,s.FRAGMENT_SHADER,y);s.attachShader(b,x),s.attachShader(b,w),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function T(L){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(b)||"",F=s.getShaderInfoLog(x)||"",I=s.getShaderInfoLog(w)||"",B=P.trim(),J=F.trim(),X=I.trim(),N=!0,k=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,x,w);else{let $=vd(s,x,"vertex"),G=vd(s,w,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+$+`
`+G)}else B!==""?Ve("WebGLProgram: Program Info Log:",B):(J===""||X==="")&&(k=!1);k&&(L.diagnostics={runnable:N,programLog:B,vertexShader:{log:J,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(x),s.deleteShader(w),g=new Ys(s,b),A=rv(s,b)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(b,Y_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=w,this}var bv=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new su(e),t.set(e,i)),i}},su=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function Mv(n){return n===Hi||n===Jr||n===Kr}function Sv(n,e,t,i,s,r){let a=new Tr,o=new iu,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return l.add(g),g===0?"uv":`uv${g}`}function b(g,A,R,L,P,F){let I=L.fog,B=P.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||J,X),k=N&&N.mapping===Wr?N.image.height:null,$=f[g.type];g.precision!==null&&(u=i.getMaxPrecision(g.precision),u!==g.precision&&Ve("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let G=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=G!==void 0?G.length:0,oe=0;B.morphAttributes.position!==void 0&&(oe=1),B.morphAttributes.normal!==void 0&&(oe=2),B.morphAttributes.color!==void 0&&(oe=3);let ye,xe,He,W;if($){let gt=ti[$];ye=gt.vertexShader,xe=gt.fragmentShader}else{ye=g.vertexShader,xe=g.fragmentShader;let gt=o.getVertexShaderStage(g),ut=o.getFragmentShaderStage(g);o.update(g,gt,ut),He=gt.id,W=ut.id}let z=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,Me=P.isBatchedMesh===!0,qe=!!g.map,Ct=!!g.matcap,Ke=!!N,st=!!g.aoMap,dt=!!g.lightMap,je=!!g.bumpMap&&g.wireframe===!1,ze=!!g.normalMap,De=!!g.displacementMap,Xe=!!g.emissiveMap,Qe=!!g.metalnessMap,ct=!!g.roughnessMap,D=g.anisotropy>0,rt=g.clearcoat>0,it=g.dispersion>0,E=g.retroreflectivity>0,v=g.iridescence>0,V=g.sheen>0,Y=g.transmission>0,Q=D&&!!g.anisotropyMap,se=rt&&!!g.clearcoatMap,le=rt&&!!g.clearcoatNormalMap,ee=rt&&!!g.clearcoatRoughnessMap,ne=v&&!!g.iridescenceMap,ue=v&&!!g.iridescenceThicknessMap,Ae=V&&!!g.sheenColorMap,ge=V&&!!g.sheenRoughnessMap,de=!!g.specularMap,Le=!!g.specularColorMap,ke=!!g.specularIntensityMap,Ze=Y&&!!g.transmissionMap,O=Y&&!!g.thicknessMap,pe=!!g.gradientMap,ie=!!g.alphaMap,fe=g.alphaTest>0,Se=!!g.alphaHash,re=!!g.extensions,Ne=Vn;g.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let Pe={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:ye,fragmentShader:xe,defines:g.defines,customVertexShaderID:He,customFragmentShaderID:W,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:Me,batchingColor:Me&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qe,matcap:Ct,envMap:Ke,envMapMode:Ke&&N.mapping,envMapCubeUVHeight:k,aoMap:st,lightMap:dt,bumpMap:je,normalMap:ze,displacementMap:De,emissiveMap:Xe,normalMapObjectSpace:ze&&g.normalMapType===Wh,normalMapTangentSpace:ze&&g.normalMapType===Nc,packedNormalMap:ze&&g.normalMapType===Nc&&Mv(g.normalMap.format),metalnessMap:Qe,roughnessMap:ct,anisotropy:D,anisotropyMap:Q,clearcoat:rt,clearcoatMap:se,clearcoatNormalMap:le,clearcoatRoughnessMap:ee,dispersion:it,retroreflection:E,iridescence:v,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:V,sheenColorMap:Ae,sheenRoughnessMap:ge,specularMap:de,specularColorMap:Le,specularIntensityMap:ke,transmission:Y,transmissionMap:Ze,thicknessMap:O,gradientMap:pe,opaque:g.transparent===!1&&g.blending===Gs&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:fe,alphaHash:Se,combine:g.combine,mapUv:qe&&_(g.map.channel),aoMapUv:st&&_(g.aoMap.channel),lightMapUv:dt&&_(g.lightMap.channel),bumpMapUv:je&&_(g.bumpMap.channel),normalMapUv:ze&&_(g.normalMap.channel),displacementMapUv:De&&_(g.displacementMap.channel),emissiveMapUv:Xe&&_(g.emissiveMap.channel),metalnessMapUv:Qe&&_(g.metalnessMap.channel),roughnessMapUv:ct&&_(g.roughnessMap.channel),anisotropyMapUv:Q&&_(g.anisotropyMap.channel),clearcoatMapUv:se&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(g.sheenRoughnessMap.channel),specularMapUv:de&&_(g.specularMap.channel),specularColorMapUv:Le&&_(g.specularColorMap.channel),specularIntensityMapUv:ke&&_(g.specularIntensityMap.channel),transmissionMapUv:Ze&&_(g.transmissionMap.channel),thicknessMapUv:O&&_(g.thicknessMap.channel),alphaMapUv:ie&&_(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ze||D),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(qe||ie),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&ze===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ce,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:oe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:qe&&g.map.isVideoTexture===!0&&et.getTransfer(g.map.colorSpace)===lt,decodeVideoTextureEmissive:Xe&&g.emissiveMap.isVideoTexture===!0&&et.getTransfer(g.emissiveMap.colorSpace)===lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===vn,flipSided:g.side===$t,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:re&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&g.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function m(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)A.push(R),A.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(d(A,g),M(A,g),A.push(n.outputColorSpace)),A.push(g.customProgramCacheKey),A.join()}function d(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapCubeUVHeight),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.morphAttributeCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbes),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function M(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function C(g){let A=f[g.type],R;if(A){let L=ti[A];R=gi.clone(L.uniforms)}else R=g.uniforms;return R}function y(g,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new xv(n,A,g,s),c.push(R),h.set(A,R)),R}function x(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:C,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:T}}function wv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Tv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,b,m,d){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:d},n[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=_,M.materialVariant=a(u),M.groupOrder=b,M.renderOrder=u.renderOrder,M.z=m,M.group=d),e++,M}function l(u,f,_,b,m,d,M){M.reversedDepth===!0&&(m=-m);let C=o(u,f,_,b,m,d);_.transmission>0?i.push(C):_.transparent===!0?s.push(C):t.push(C)}function c(u,f,_,b,m,d){let M=o(u,f,_,b,m,d);_.transmission>0?i.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||Tv),i.length>1&&i.sort(f||Sd),s.length>1&&s.sort(f||Sd)}function p(){for(let u=e,f=n.length;u<f;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Av(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new wd,n.set(i,[a])):s>=r.length?(a=new wd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ev(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Oe};break;case"SpotLight":t={position:new H,direction:new H,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Cv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Rv=0;function Pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){let e=new Ev,t=Cv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new Tt,a=new Tt;function o(c){let h=0,p=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,_=0,b=0,m=0,d=0,M=0,C=0,y=0,x=0,w=0,T=0,g=0,A=0,R=0;c.sort(Pv);for(let P=0,F=c.length;P<F;P++){let I=c[P],B=I.color,J=I.intensity,X=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Hi?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*J,p+=B.g*J,u+=B.b*J;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],J);R++}else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,G=t.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[_]=G,i.sunShadowMap[_]=N;let te=$.getViewportCount();for(let oe=0;oe<te;oe++)i.sunShadowMatrix[b+oe]=$.getMatrix(oe),i.sunShadowCascade[b+oe]=$._cascadeData[oe];b+=te,_++}i.sun[f]=k,f++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,G=t.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=I.shadow.matrix,x++}i.directional[m]=k,m++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(B).multiplyScalar(J),k.distance=X,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[M]=k;let $=I.shadow;if(I.map&&(i.spotLightMap[g]=I.map,g++,$.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[M]=$.matrix,I.castShadow){let G=t.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[M]=G,i.spotShadowMap[M]=N,T++}M++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(B).multiplyScalar(J),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[C]=k,C++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let $=I.shadow,G=t.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[d]=G,i.pointShadowMap[d]=N,i.pointShadowMatrix[d]=I.shadow.matrix,w++}i.point[d]=k,d++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(J),k.groundColor.copy(I.groundColor).multiplyScalar(J),i.hemi[y]=k,y++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==d||L.spotLength!==M||L.rectAreaLength!==C||L.hemiLength!==y||L.numSunShadows!==_||L.numDirectionalShadows!==x||L.numPointShadows!==w||L.numSpotShadows!==T||L.numSpotMaps!==g||L.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=C,i.point.length=d,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+g-A,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,L.sunLength=f,L.directionalLength=m,L.pointLength=d,L.spotLength=M,L.rectAreaLength=C,L.hemiLength=y,L.numSunShadows=_,L.numDirectionalShadows=x,L.numPointShadows=w,L.numSpotShadows=T,L.numSpotMaps=g,L.numLightProbes=R,i.version=Rv++)}function l(c,h){let p=0,u=0,f=0,_=0,b=0,m=0,d=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let y=c[M];if(y.isSunLight){let x=i.sun[p];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(d),p++}else if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),u++}else if(y.isSpotLight){let x=i.spot[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),_++}else if(y.isRectAreaLight){let x=i.rectArea[b];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),a.identity(),r.copy(y.matrixWorld),r.premultiply(d),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){let x=i.hemi[m];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function Td(n){let e=new Iv(n),t=[],i=[],s=[];function r(u){p.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let p={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Lv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Td(n),e.set(s,[o])):r>=a.length?(o=new Td(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Uv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Fv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ad=new Tt,Qr=new H,Kc=new H;function Ov(n,e,t){let i=new Rr,s=new Fe,r=new Fe,a=new wt,o=new uo,l=new ho,c={},h=t.maxTextureSize,p={[ki]:$t,[$t]:ki,[vn]:vn},u=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Nv,fragmentShader:Dv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Ot;_.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let d=this.type;this.render=function(w,T,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===bh&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let A=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),P=n.state;P.setBlending(An),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=d!==this.type;F&&T.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=w.length;I<B;I++){let J=w[I],X=J.shadow;if(X===void 0){Ve("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let N=X.getFrameExtents();s.multiply(N),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,X.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=k,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Hs){if(J.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new At(s.x,s.y,{format:Hi,type:kt,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new Di(s.x,s.y,Gn),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=Kn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gt,X.map.depthTexture.magFilter=Gt}else J.isPointLight?(X.map=new gl(s.x),X.map.depthTexture=new co(s.x,Hn)):(X.map=new At(s.x,s.y),X.map.depthTexture=new Di(s.x,s.y,Hn)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=Kn,this.type===Or?(X.map.depthTexture.compareFunction=k?dl:hl,X.map.depthTexture.minFilter=Wt,X.map.depthTexture.magFilter=Wt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gt,X.map.depthTexture.magFilter=Gt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let $=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,g);for(let G=0;G<$;G++){let te=X.getCamera(G);if(J.isPointLight){let oe=X.camera,ye=X.matrix,xe=J.distance||oe.far;xe!==oe.far&&(oe.far=xe,oe.updateProjectionMatrix()),Qr.setFromMatrixPosition(J.matrixWorld),oe.position.copy(Qr),Kc.copy(oe.position),Kc.add(Uv[G]),oe.up.copy(Fv[G]),oe.lookAt(Kc),oe.updateMatrixWorld(),ye.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Ad.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ad,oe.coordinateSystem,oe.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,G),n.clear();else{G===0&&(n.setRenderTarget(X.map),n.clear());let oe=X.getViewport(G);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),P.viewport(a)}i=X.getFrustum(G),y(T,g,te,J,this.type)}X.isPointLightShadow!==!0&&this.type===Hs&&M(X,g),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(A,R,L)};function M(w,T){let g=e.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new At(s.x,s.y,{format:Hi,type:kt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,g,u,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,g,f,b,null)}function C(w,T,g,A){let R=null,L=g.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=g.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=R.uuid,F=T.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let B=I[F];B===void 0&&(B=R.clone(),I[F]=B,T.addEventListener("dispose",x)),R=B}if(R.visible=T.visible,R.wireframe=T.wireframe,A===Hs?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:p[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,g.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=n.properties.get(R);P.light=g}return R}function y(w,T,g,A,R){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Hs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,w.matrixWorld);let F=e.update(w),I=w.material;if(Array.isArray(I)){let B=F.groups;for(let J=0,X=B.length;J<X;J++){let N=B[J],k=I[N.materialIndex];if(k&&k.visible){let $=C(w,k,A,R);w.onBeforeShadow(n,w,T,g,F,$,N),n.renderBufferDirect(g,null,F,$,w,N),w.onAfterShadow(n,w,T,g,F,$,N)}}}else if(I.visible){let B=C(w,I,A,R);w.onBeforeShadow(n,w,T,g,F,B,null),n.renderBufferDirect(g,null,F,B,w,null),w.onAfterShadow(n,w,T,g,F,B,null)}}let P=w.children;for(let F=0,I=P.length;F<I;F++)y(P[F],T,g,A,R)}function x(w){w.target.removeEventListener("dispose",x);for(let g in c){let A=c[g],R=w.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function kv(n,e){function t(){let O=!1,pe=new wt,ie=null,fe=new wt(0,0,0,0);return{setMask:function(Se){ie!==Se&&!O&&(n.colorMask(Se,Se,Se,Se),ie=Se)},setLocked:function(Se){O=Se},setClear:function(Se,re,Ne,Pe,gt){gt===!0&&(Se*=Pe,re*=Pe,Ne*=Pe),pe.set(Se,re,Ne,Pe),fe.equals(pe)===!1&&(n.clearColor(Se,re,Ne,Pe),fe.copy(pe))},reset:function(){O=!1,ie=null,fe.set(-1,0,0,0)}}}function i(){let O=!1,pe=!1,ie=null,fe=null,Se=null;return{setReversed:function(re){if(pe!==re){let Ne=e.get("EXT_clip_control");re?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),pe=re;let Pe=Se;Se=null,this.setClear(Pe)}},getReversed:function(){return pe},setTest:function(re){re?z(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(re){ie!==re&&!O&&(n.depthMask(re),ie=re)},setFunc:function(re){if(pe&&(re=nd[re]),fe!==re){switch(re){case Xa:n.depthFunc(n.NEVER);break;case Ya:n.depthFunc(n.ALWAYS);break;case Ja:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case ja:n.depthFunc(n.GEQUAL);break;case Qa:n.depthFunc(n.GREATER);break;case eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=re}},setLocked:function(re){O=re},setClear:function(re){Se!==re&&(Se=re,pe&&(re=1-re),n.clearDepth(re))},reset:function(){O=!1,ie=null,fe=null,Se=null,pe=!1}}}function s(){let O=!1,pe=null,ie=null,fe=null,Se=null,re=null,Ne=null,Pe=null,gt=null;return{setTest:function(ut){O||(ut?z(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(ut){pe!==ut&&!O&&(n.stencilMask(ut),pe=ut)},setFunc:function(ut,Dn,qn){(ie!==ut||fe!==Dn||Se!==qn)&&(n.stencilFunc(ut,Dn,qn),ie=ut,fe=Dn,Se=qn)},setOp:function(ut,Dn,qn){(re!==ut||Ne!==Dn||Pe!==qn)&&(n.stencilOp(ut,Dn,qn),re=ut,Ne=Dn,Pe=qn)},setLocked:function(ut){O=ut},setClear:function(ut){gt!==ut&&(n.clearStencil(ut),gt=ut)},reset:function(){O=!1,pe=null,ie=null,fe=null,Se=null,re=null,Ne=null,Pe=null,gt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},p={},u={},f=new WeakMap,_=[],b=null,m=!1,d=null,M=null,C=null,y=null,x=null,w=null,T=null,g=new Oe(0,0,0),A=0,R=!1,L=null,P=null,F=null,I=null,B=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,N=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=N>=1):k.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=N>=2);let $=null,G={},te=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),ye=new wt().fromArray(te),xe=new wt().fromArray(oe);function He(O,pe,ie,fe){let Se=new Uint8Array(4),re=n.createTexture();n.bindTexture(O,re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ie;Ne++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(pe+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return re}let W={};W[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(n.DEPTH_TEST),a.setFunc(Ns),je(!1),ze(yc),z(n.CULL_FACE),st(An);function z(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function ce(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Re(O,pe){return u[O]!==pe?(n.bindFramebuffer(O,pe),u[O]=pe,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Me(O,pe){let ie=_,fe=!1;if(O){ie=f.get(pe),ie===void 0&&(ie=[],f.set(pe,ie));let Se=O.textures;if(ie.length!==Se.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ne=Se.length;re<Ne;re++)ie[re]=n.COLOR_ATTACHMENT0+re;ie.length=Se.length,fe=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,fe=!0);fe&&n.drawBuffers(ie)}function qe(O){return b!==O?(n.useProgram(O),b=O,!0):!1}let Ct={[is]:n.FUNC_ADD,[Sh]:n.FUNC_SUBTRACT,[wh]:n.FUNC_REVERSE_SUBTRACT};Ct[Th]=n.MIN,Ct[Ah]=n.MAX;let Ke={[Eh]:n.ZERO,[Ch]:n.ONE,[Rh]:n.SRC_COLOR,[Mc]:n.SRC_ALPHA,[Uh]:n.SRC_ALPHA_SATURATE,[Nh]:n.DST_COLOR,[Ih]:n.DST_ALPHA,[Ph]:n.ONE_MINUS_SRC_COLOR,[Sc]:n.ONE_MINUS_SRC_ALPHA,[Dh]:n.ONE_MINUS_DST_COLOR,[Lh]:n.ONE_MINUS_DST_ALPHA,[Fh]:n.CONSTANT_COLOR,[Oh]:n.ONE_MINUS_CONSTANT_COLOR,[kh]:n.CONSTANT_ALPHA,[Bh]:n.ONE_MINUS_CONSTANT_ALPHA};function st(O,pe,ie,fe,Se,re,Ne,Pe,gt,ut){if(O===An){m===!0&&(ce(n.BLEND),m=!1);return}if(m===!1&&(z(n.BLEND),m=!0),O!==Mh){if(O!==d||ut!==R){if((M!==is||x!==is)&&(n.blendEquation(n.FUNC_ADD),M=is,x=is),ut)switch(O){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zn:n.blendFunc(n.ONE,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",O);break}else switch(O){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",O);break}C=null,y=null,w=null,T=null,g.set(0,0,0),A=0,d=O,R=ut}return}Se=Se||pe,re=re||ie,Ne=Ne||fe,(pe!==M||Se!==x)&&(n.blendEquationSeparate(Ct[pe],Ct[Se]),M=pe,x=Se),(ie!==C||fe!==y||re!==w||Ne!==T)&&(n.blendFuncSeparate(Ke[ie],Ke[fe],Ke[re],Ke[Ne]),C=ie,y=fe,w=re,T=Ne),(Pe.equals(g)===!1||gt!==A)&&(n.blendColor(Pe.r,Pe.g,Pe.b,gt),g.copy(Pe),A=gt),d=O,R=!1}function dt(O,pe){O.side===vn?ce(n.CULL_FACE):z(n.CULL_FACE);let ie=O.side===$t;pe&&(ie=!ie),je(ie),O.blending===Gs&&O.transparent===!1?st(An):st(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let fe=O.stencilWrite;o.setTest(fe),fe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Xe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(O){L!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),L=O)}function ze(O){O!==yh?(z(n.CULL_FACE),O!==P&&(O===yc?n.cullFace(n.BACK):O===xh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),P=O}function De(O){O!==F&&(X&&n.lineWidth(O),F=O)}function Xe(O,pe,ie){O?(z(n.POLYGON_OFFSET_FILL),(I!==pe||B!==ie)&&(I=pe,B=ie,a.getReversed()&&(pe=-pe),n.polygonOffset(pe,ie))):ce(n.POLYGON_OFFSET_FILL)}function Qe(O){O?z(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)}function ct(O){O===void 0&&(O=n.TEXTURE0+J-1),$!==O&&(n.activeTexture(O),$=O)}function D(O,pe,ie){ie===void 0&&($===null?ie=n.TEXTURE0+J-1:ie=$);let fe=G[ie];fe===void 0&&(fe={type:void 0,texture:void 0},G[ie]=fe),(fe.type!==O||fe.texture!==pe)&&($!==ie&&(n.activeTexture(ie),$=ie),n.bindTexture(O,pe||W[O]),fe.type=O,fe.texture=pe)}function rt(){let O=G[$];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function E(){try{n.compressedTexImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function v(){try{n.texSubImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function V(){try{n.texSubImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function Q(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function se(){try{n.texStorage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function le(){try{n.texStorage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function ee(){try{n.texImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function ne(){try{n.texImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function ue(O){return p[O]!==void 0?p[O]:n.getParameter(O)}function Ae(O,pe){p[O]!==pe&&(n.pixelStorei(O,pe),p[O]=pe)}function ge(O){ye.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ye.copy(O))}function de(O){xe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),xe.copy(O))}function Le(O,pe){let ie=c.get(pe);ie===void 0&&(ie=new WeakMap,c.set(pe,ie));let fe=ie.get(O);fe===void 0&&(fe=n.getUniformBlockIndex(pe,O.name),ie.set(O,fe))}function ke(O,pe){let fe=c.get(pe).get(O);l.get(pe)!==fe&&(n.uniformBlockBinding(pe,fe,O.__bindingPointIndex),l.set(pe,fe))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},$=null,G={},u={},f=new WeakMap,_=[],b=null,m=!1,d=null,M=null,C=null,y=null,x=null,w=null,T=null,g=new Oe(0,0,0),A=0,R=!1,L=null,P=null,F=null,I=null,B=null,ye.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:ce,bindFramebuffer:Re,drawBuffers:Me,useProgram:qe,setBlending:st,setMaterial:dt,setFlipSided:je,setCullFace:ze,setLineWidth:De,setPolygonOffset:Xe,setScissorTest:Qe,activeTexture:ct,bindTexture:D,unbindTexture:rt,compressedTexImage2D:it,compressedTexImage3D:E,texImage2D:ee,texImage3D:ne,pixelStorei:Ae,getParameter:ue,updateUBOMapping:Le,uniformBlockBinding:ke,texStorage2D:se,texStorage3D:le,texSubImage2D:v,texSubImage3D:V,compressedTexSubImage2D:Y,compressedTexSubImage3D:Q,scissor:ge,viewport:de,reset:Ze}}function Bv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,p=new Set,u,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(E,v){return _?new OffscreenCanvas(E,v):Sr("canvas")}function m(E,v,V){let Y=1,Q=it(E);if((Q.width>V||Q.height>V)&&(Y=V/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let se=Math.floor(Y*Q.width),le=Math.floor(Y*Q.height);u===void 0&&(u=b(se,le));let ee=v?b(se,le):u;return ee.width=se,ee.height=le,ee.getContext("2d").drawImage(E,0,0,se,le),Ve("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+se+"x"+le+")."),ee}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function d(E){return E.generateMipmaps}function M(E){n.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,v,V,Y,Q,se=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let le;Y&&(le=e.get("EXT_texture_norm16"),le||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===n.RED&&(V===n.FLOAT&&(ee=n.R32F),V===n.HALF_FLOAT&&(ee=n.R16F),V===n.UNSIGNED_BYTE&&(ee=n.R8),V===n.UNSIGNED_SHORT&&le&&(ee=le.R16_EXT),V===n.SHORT&&le&&(ee=le.R16_SNORM_EXT)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.R8UI),V===n.UNSIGNED_SHORT&&(ee=n.R16UI),V===n.UNSIGNED_INT&&(ee=n.R32UI),V===n.BYTE&&(ee=n.R8I),V===n.SHORT&&(ee=n.R16I),V===n.INT&&(ee=n.R32I)),v===n.RG&&(V===n.FLOAT&&(ee=n.RG32F),V===n.HALF_FLOAT&&(ee=n.RG16F),V===n.UNSIGNED_BYTE&&(ee=n.RG8),V===n.UNSIGNED_SHORT&&le&&(ee=le.RG16_EXT),V===n.SHORT&&le&&(ee=le.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RG8UI),V===n.UNSIGNED_SHORT&&(ee=n.RG16UI),V===n.UNSIGNED_INT&&(ee=n.RG32UI),V===n.BYTE&&(ee=n.RG8I),V===n.SHORT&&(ee=n.RG16I),V===n.INT&&(ee=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),V===n.UNSIGNED_INT&&(ee=n.RGB32UI),V===n.BYTE&&(ee=n.RGB8I),V===n.SHORT&&(ee=n.RGB16I),V===n.INT&&(ee=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),V===n.UNSIGNED_INT&&(ee=n.RGBA32UI),V===n.BYTE&&(ee=n.RGBA8I),V===n.SHORT&&(ee=n.RGBA16I),V===n.INT&&(ee=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_SHORT&&le&&(ee=le.RGB16_EXT),V===n.SHORT&&le&&(ee=le.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),v===n.RGBA){let ne=se?br:et.getTransfer(Q);V===n.FLOAT&&(ee=n.RGBA32F),V===n.HALF_FLOAT&&(ee=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ee=ne===lt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&le&&(ee=le.RGBA16_EXT),V===n.SHORT&&le&&(ee=le.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(E,v){let V;return E?v===null||v===Hn||v===$s?V=n.DEPTH24_STENCIL8:v===Gn?V=n.DEPTH32F_STENCIL8:v===Ws&&(V=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hn||v===$s?V=n.DEPTH_COMPONENT24:v===Gn?V=n.DEPTH_COMPONENT32F:v===Ws&&(V=n.DEPTH_COMPONENT16),V}function w(E,v){return d(E)===!0||E.isFramebufferTexture&&E.minFilter!==Gt&&E.minFilter!==Wt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function T(E){let v=E.target;v.removeEventListener("dispose",T),A(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&p.delete(v)}function g(E){let v=E.target;v.removeEventListener("dispose",g),L(v)}function A(E){let v=i.get(E);if(v.__webglInit===void 0)return;let V=E.source,Y=f.get(V);if(Y){let Q=Y[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&R(E),Object.keys(Y).length===0&&f.delete(V)}i.remove(E)}function R(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let V=E.source,Y=f.get(V);delete Y[v.__cacheKey],a.memory.textures--}function L(E){let v=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let Q=0;Q<v.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[Y]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=E.textures;for(let Y=0,Q=V.length;Y<Q;Y++){let se=i.get(V[Y]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(V[Y])}i.remove(E)}let P=0;function F(){P=0}function I(){return P}function B(E){P=E}function J(){let E=P;return E>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function X(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function N(E,v){let V=i.get(E);if(E.isVideoTexture&&D(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let Y=E.image;if(Y===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(V,E,v);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function k(E,v){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ce(V,E,v);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function $(E,v){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ce(V,E,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function G(E,v){let V=i.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&V.__version!==E.version){Re(V,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let te={[to]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[no]:n.MIRRORED_REPEAT},oe={[Gt]:n.NEAREST,[Hh]:n.NEAREST_MIPMAP_NEAREST,[$r]:n.NEAREST_MIPMAP_LINEAR,[Wt]:n.LINEAR,[Co]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},ye={[qh]:n.NEVER,[Kh]:n.ALWAYS,[Zh]:n.LESS,[hl]:n.LEQUAL,[Xh]:n.EQUAL,[dl]:n.GEQUAL,[Yh]:n.GREATER,[Jh]:n.NOTEQUAL};function xe(E,v){if(v.type===Gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Wt||v.magFilter===Co||v.magFilter===$r||v.magFilter===zi||v.minFilter===Wt||v.minFilter===Co||v.minFilter===$r||v.minFilter===zi)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,te[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,te[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,te[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,oe[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,oe[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Gt||v.minFilter!==$r&&v.minFilter!==zi||v.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function He(E,v){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",T));let Y=v.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let se=X(v);if(se!==E.__cacheKey){Q[se]===void 0&&(Q[se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[se].usedTimes++;let le=Q[E.__cacheKey];le!==void 0&&(Q[E.__cacheKey].usedTimes--,le.usedTimes===0&&R(v)),E.__cacheKey=se,E.__webglTexture=Q[se].texture}return V}function W(E,v,V){return Math.floor(Math.floor(E/V)/v)}function z(E,v,V,Y){let se=E.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,Y,v.data);else{se.sort((Ae,ge)=>Ae.start-ge.start);let le=0;for(let Ae=1;Ae<se.length;Ae++){let ge=se[le],de=se[Ae],Le=ge.start+ge.count,ke=W(de.start,v.width,4),Ze=W(ge.start,v.width,4);de.start<=Le+1&&ke===Ze&&W(de.start+de.count-1,v.width,4)===ke?ge.count=Math.max(ge.count,de.start+de.count-ge.start):(++le,se[le]=de)}se.length=le+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Ae=0,ge=se.length;Ae<ge;Ae++){let de=se[Ae],Le=Math.floor(de.start/4),ke=Math.ceil(de.count/4),Ze=Le%v.width,O=Math.floor(Le/v.width),pe=ke,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,Ze,O,pe,ie,V,Y,v.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function ce(E,v,V){let Y=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=n.TEXTURE_3D);let Q=He(E,v),se=v.source;t.bindTexture(Y,E.__webglTexture,n.TEXTURE0+V);let le=i.get(se);if(se.version!==le.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=et.getPrimaries(et.workingColorSpace),fe=v.colorSpace===mi?null:et.getPrimaries(v.colorSpace),Se=v.colorSpace===mi||ie===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ne=m(v.image,!1,s.maxTextureSize);ne=rt(v,ne);let ue=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),ge=y(v.internalFormat,ue,Ae,v.normalized,v.colorSpace,v.isVideoTexture);xe(Y,v);let de,Le=v.mipmaps,ke=v.isVideoTexture!==!0,Ze=le.__version===void 0||Q===!0,O=se.dataReady,pe=w(v,ne);if(v.isDepthTexture)ge=x(v.format===Vi,v.type),Ze&&(ke?t.texStorage2D(n.TEXTURE_2D,1,ge,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ge,ne.width,ne.height,0,ue,Ae,null));else if(v.isDataTexture)if(Le.length>0){ke&&Ze&&t.texStorage2D(n.TEXTURE_2D,pe,ge,Le[0].width,Le[0].height);for(let ie=0,fe=Le.length;ie<fe;ie++)de=Le[ie],ke?O&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,de.width,de.height,ue,Ae,de.data):t.texImage2D(n.TEXTURE_2D,ie,ge,de.width,de.height,0,ue,Ae,de.data);v.generateMipmaps=!1}else ke?(Ze&&t.texStorage2D(n.TEXTURE_2D,pe,ge,ne.width,ne.height),O&&z(v,ne,ue,Ae)):t.texImage2D(n.TEXTURE_2D,0,ge,ne.width,ne.height,0,ue,Ae,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ke&&Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ge,Le[0].width,Le[0].height,ne.depth);for(let ie=0,fe=Le.length;ie<fe;ie++)if(de=Le[ie],v.format!==En)if(ue!==null)if(ke){if(O)if(v.layerUpdates.size>0){let Se=zc(de.width,de.height,v.format,v.type);for(let re of v.layerUpdates){let Ne=de.data.subarray(re*Se/de.data.BYTES_PER_ELEMENT,(re+1)*Se/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,re,de.width,de.height,1,ue,Ne)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,ne.depth,ue,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,ge,de.width,de.height,ne.depth,0,de.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,ne.depth,ue,Ae,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,ge,de.width,de.height,ne.depth,0,ue,Ae,de.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ke&&Ze&&t.texStorage2D(n.TEXTURE_2D,pe,ge,Le[0].width,Le[0].height);for(let ie=0,fe=Le.length;ie<fe;ie++)de=Le[ie],v.format!==En?ue!==null?ke?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,de.width,de.height,ue,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,ge,de.width,de.height,0,de.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?O&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,de.width,de.height,ue,Ae,de.data):t.texImage2D(n.TEXTURE_2D,ie,ge,de.width,de.height,0,ue,Ae,de.data)}else if(v.isDataArrayTexture)if(ke){if(Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ge,ne.width,ne.height,ne.depth),O)if(v.layerUpdates.size>0){let ie=zc(ne.width,ne.height,v.format,v.type);for(let fe of v.layerUpdates){let Se=ne.data.subarray(fe*ie/ne.data.BYTES_PER_ELEMENT,(fe+1)*ie/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,ne.width,ne.height,1,ue,Ae,Se)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ue,Ae,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,ne.width,ne.height,ne.depth,0,ue,Ae,ne.data);else if(v.isData3DTexture)ke?(Ze&&t.texStorage3D(n.TEXTURE_3D,pe,ge,ne.width,ne.height,ne.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ue,Ae,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ge,ne.width,ne.height,ne.depth,0,ue,Ae,ne.data);else if(v.isFramebufferTexture){if(Ze)if(ke)t.texStorage2D(n.TEXTURE_2D,pe,ge,ne.width,ne.height);else{let ie=ne.width,fe=ne.height;for(let Se=0;Se<pe;Se++)t.texImage2D(n.TEXTURE_2D,Se,ge,ie,fe,0,ue,Ae,null),ie>>=1,fe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),ne.parentNode!==ie){ie.appendChild(ne),p.add(v),ie.onpaint=fe=>{let Se=fe.changedElements;for(let re of p)Se.includes(re.image)&&(re.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let Se=n.RGBA,re=n.RGBA,Ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Se,re,Ne,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Le.length>0){if(ke&&Ze){let ie=it(Le[0]);t.texStorage2D(n.TEXTURE_2D,pe,ge,ie.width,ie.height)}for(let ie=0,fe=Le.length;ie<fe;ie++)de=Le[ie],ke?O&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ue,Ae,de):t.texImage2D(n.TEXTURE_2D,ie,ge,ue,Ae,de);v.generateMipmaps=!1}else if(ke){if(Ze){let ie=it(ne);t.texStorage2D(n.TEXTURE_2D,pe,ge,ie.width,ie.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ae,ne)}else t.texImage2D(n.TEXTURE_2D,0,ge,ue,Ae,ne);d(v)&&M(Y),le.__version=se.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Re(E,v,V){if(v.image.length!==6)return;let Y=He(E,v),Q=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+V);let se=i.get(Q);if(Q.version!==se.__version||Y===!0){t.activeTexture(n.TEXTURE0+V);let le=et.getPrimaries(et.workingColorSpace),ee=v.colorSpace===mi?null:et.getPrimaries(v.colorSpace),ne=v.colorSpace===mi||le===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,Ae=v.image[0]&&v.image[0].isDataTexture,ge=[];for(let re=0;re<6;re++)!ue&&!Ae?ge[re]=m(v.image[re],!0,s.maxCubemapSize):ge[re]=Ae?v.image[re].image:v.image[re],ge[re]=rt(v,ge[re]);let de=ge[0],Le=r.convert(v.format,v.colorSpace),ke=r.convert(v.type),Ze=y(v.internalFormat,Le,ke,v.normalized,v.colorSpace),O=v.isVideoTexture!==!0,pe=se.__version===void 0||Y===!0,ie=Q.dataReady,fe=w(v,de);xe(n.TEXTURE_CUBE_MAP,v);let Se;if(ue){O&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Ze,de.width,de.height);for(let re=0;re<6;re++){Se=ge[re].mipmaps;for(let Ne=0;Ne<Se.length;Ne++){let Pe=Se[Ne];v.format!==En?Le!==null?O?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,0,0,Pe.width,Pe.height,Le,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,Ze,Pe.width,Pe.height,0,Pe.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,0,0,Pe.width,Pe.height,Le,ke,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,Ze,Pe.width,Pe.height,0,Le,ke,Pe.data)}}}else{if(Se=v.mipmaps,O&&pe){Se.length>0&&fe++;let re=it(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Ze,re.width,re.height)}for(let re=0;re<6;re++)if(Ae){O?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ge[re].width,ge[re].height,Le,ke,ge[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,ge[re].width,ge[re].height,0,Le,ke,ge[re].data);for(let Ne=0;Ne<Se.length;Ne++){let gt=Se[Ne].image[re].image;O?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,0,0,gt.width,gt.height,Le,ke,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,Ze,gt.width,gt.height,0,Le,ke,gt.data)}}else{O?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Le,ke,ge[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,Le,ke,ge[re]);for(let Ne=0;Ne<Se.length;Ne++){let Pe=Se[Ne];O?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,0,0,Le,ke,Pe.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,Ze,Le,ke,Pe.image[re])}}}d(v)&&M(n.TEXTURE_CUBE_MAP),se.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Me(E,v,V,Y,Q,se){let le=r.convert(V.format,V.colorSpace),ee=r.convert(V.type),ne=y(V.internalFormat,le,ee,V.normalized,V.colorSpace),ue=i.get(v),Ae=i.get(V);if(Ae.__renderTarget=v,!ue.__hasExternalTextures){let ge=Math.max(1,v.width>>se),de=Math.max(1,v.height>>se);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,se,ne,ge,de,v.depth,0,le,ee,null):t.texImage2D(Q,se,ne,ge,de,0,le,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ct(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,Ae.__webglTexture,0,Qe(v)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,Ae.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(E,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let Y=v.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,se=x(v.stencilBuffer,Q),le=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(v),se,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(v),se,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,se,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,E)}else{let Y=v.textures;for(let Q=0;Q<Y.length;Q++){let se=Y[Q],le=r.convert(se.format,se.colorSpace),ee=r.convert(se.type),ne=y(se.internalFormat,le,ee,se.normalized,se.colorSpace);ct(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(v),ne,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(v),ne,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ne,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(E,v,V){let Y=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(v.depthTexture);if(Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,v.depthTexture.addEventListener("dispose",T)),Q.__webglTexture===void 0){Q.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),xe(n.TEXTURE_CUBE_MAP,v.depthTexture);let ue=r.convert(v.depthTexture.format),Ae=r.convert(v.depthTexture.type),ge;v.depthTexture.format===Kn?ge=n.DEPTH_COMPONENT24:v.depthTexture.format===Vi&&(ge=n.DEPTH24_STENCIL8);for(let de=0;de<6;de++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ge,v.width,v.height,0,ue,Ae,null)}}else N(v.depthTexture,0);let se=Q.__webglTexture,le=Qe(v),ee=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ne=v.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Kn)ct(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,se,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,se,0);else if(v.depthTexture.format===Vi)ct(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,se,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(E){let v=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Y}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let Y=0;Y<6;Y++)Ct(v.__webglFramebuffer[Y],E,Y);else{let Y=E.texture.mipmaps;Y&&Y.length>0?Ct(v.__webglFramebuffer[0],E,0):Ct(v.__webglFramebuffer,E,0)}else if(V){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=n.createRenderbuffer(),qe(v.__webglDepthbuffer[Y],E,!1);else{let Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,se)}}else{let Y=E.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),qe(v.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(E,v,V){let Y=i.get(E);v!==void 0&&Me(Y.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ke(E)}function dt(E){let v=E.texture,V=i.get(E),Y=i.get(v);E.addEventListener("dispose",g);let Q=E.textures,se=E.isWebGLCubeRenderTarget===!0,le=Q.length>1;if(le||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=v.version,a.memory.textures++),se){V.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[ee]=[];for(let ne=0;ne<v.mipmaps.length;ne++)V.__webglFramebuffer[ee][ne]=n.createFramebuffer()}else V.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)V.__webglFramebuffer[ee]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(le)for(let ee=0,ne=Q.length;ee<ne;ee++){let ue=i.get(Q[ee]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ct(E)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){let ne=Q[ee];V.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let ue=r.convert(ne.format,ne.colorSpace),Ae=r.convert(ne.type),ge=y(ne.internalFormat,ue,Ae,ne.normalized,ne.colorSpace,E.isXRRenderTarget===!0),de=Qe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,ge,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,V.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),xe(n.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)Me(V.__webglFramebuffer[ee][ne],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else Me(V.__webglFramebuffer[ee],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);d(v)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let ee=0,ne=Q.length;ee<ne;ee++){let ue=Q[ee],Ae=i.get(ue),ge=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,Ae.__webglTexture),xe(ge,ue),Me(V.__webglFramebuffer,E,ue,n.COLOR_ATTACHMENT0+ee,ge,0),d(ue)&&M(ge)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ee=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,Y.__webglTexture),xe(ee,v),v.mipmaps&&v.mipmaps.length>0)for(let ne=0;ne<v.mipmaps.length;ne++)Me(V.__webglFramebuffer[ne],E,v,n.COLOR_ATTACHMENT0,ee,ne);else Me(V.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,ee,0);d(v)&&M(ee),t.unbindTexture()}E.depthBuffer&&Ke(E)}function je(E){let v=E.textures;for(let V=0,Y=v.length;V<Y;V++){let Q=v[V];if(d(Q)){let se=C(E),le=i.get(Q).__webglTexture;t.bindTexture(se,le),M(se),t.unbindTexture()}}}let ze=[],De=[];function Xe(E){if(E.samples>0){if(ct(E)===!1){let v=E.textures,V=E.width,Y=E.height,Q=n.COLOR_BUFFER_BIT,se=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(E),ee=v.length>1;if(ee)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let ne=E.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[ue]);let Ae=i.get(v[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,V,Y,0,0,V,Y,Q,n.NEAREST),l===!0&&(ze.length=0,De.length=0,ze.push(n.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(ze.push(se),De.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,le.__webglColorRenderbuffer[ue]);let Ae=i.get(v[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Qe(E){return Math.min(s.maxSamples,E.samples)}function ct(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function D(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function rt(E,v){let V=E.colorSpace,Y=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==xr&&V!==mi&&(et.getTransfer(V)===lt?(Y!==En||Q!==yn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",V)),v}function it(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=F,this.getTextureUnits=I,this.setTextureUnits=B,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=st,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ct,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function zv(n,e){function t(i,s=mi){let r,a=et.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===Po)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Io)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ac)return n.BYTE;if(i===Ec)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===Ro)return n.INT;if(i===Hn)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===kt)return n.HALF_FLOAT;if(i===Pc)return n.ALPHA;if(i===Ic)return n.RGB;if(i===En)return n.RGBA;if(i===Kn)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Lo)return n.RED_INTEGER;if(i===Hi)return n.RG;if(i===No)return n.RG_INTEGER;if(i===Do)return n.RGBA_INTEGER;if(i===qr||i===Zr||i===Xr||i===Yr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===Fo||i===Oo||i===ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bo||i===zo||i===Vo||i===Ho||i===Go||i===Jr||i===Wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bo||i===zo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ho)return r.COMPRESSED_R11_EAC;if(i===Go)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return r.COMPRESSED_RG11_EAC;if(i===Wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$o||i===qo||i===Zo||i===Xo||i===Yo||i===Jo||i===Ko||i===jo||i===Qo||i===el||i===tl||i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$o)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ko)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===al||i===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===rl)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===cl||i===Kr||i===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ot({vertexShader:Vv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends jn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,_=null,b=typeof XRWebGLBinding<"u",m=new ru,d={},M=t.getContextAttributes(),C=null,y=null,x=[],w=[],T=new Fe,g=null,A=null,R=new Qt;R.viewport=new wt;let L=new Qt;L.viewport=new wt;let P=[R,L],F=new wo,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let z=x[W];return z===void 0&&(z=new Os,x[W]=z),z.getTargetRaySpace()},this.getControllerGrip=function(W){let z=x[W];return z===void 0&&(z=new Os,x[W]=z),z.getGripSpace()},this.getHand=function(W){let z=x[W];return z===void 0&&(z=new Os,x[W]=z),z.getHandSpace()};function J(W){let z=w.indexOf(W.inputSource);if(z===-1)return;let ce=x[z];ce!==void 0&&(ce.update(W.inputSource,W.frame,c||a),ce.dispatchEvent({type:W.type,data:W.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",N);for(let W=0;W<x.length;W++){let z=w[W];z!==null&&(w[W]=null,x[W].disconnect(z))}I=null,B=null,m.reset();for(let W in d)delete d[W];if(e.setRenderTarget(C),f=null,u=null,p=null,s=null,y=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(T.width,T.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(T),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Re=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?Vi:Kn,Re=M.stencil?$s:Hn);let qe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new At(u.textureWidth,u.textureHeight,{format:En,type:yn,depthTexture:new Di(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new At(f.framebufferWidth,f.framebufferHeight,{format:En,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(W){for(let z=0;z<W.removed.length;z++){let ce=W.removed[z],Re=w.indexOf(ce);Re>=0&&(w[Re]=null,x[Re].disconnect(ce))}for(let z=0;z<W.added.length;z++){let ce=W.added[z],Re=w.indexOf(ce);if(Re===-1){for(let qe=0;qe<x.length;qe++)if(qe>=w.length){w.push(ce),Re=qe;break}else if(w[qe]===null){w[qe]=ce,Re=qe;break}if(Re===-1)break}let Me=x[Re];Me&&Me.connect(ce)}}let k=new H,$=new H;function G(W,z,ce){k.setFromMatrixPosition(z.matrixWorld),$.setFromMatrixPosition(ce.matrixWorld);let Re=k.distanceTo($),Me=z.projectionMatrix.elements,qe=ce.projectionMatrix.elements,Ct=Me[14]/(Me[10]-1),Ke=Me[14]/(Me[10]+1),st=(Me[9]+1)/Me[5],dt=(Me[9]-1)/Me[5],je=(Me[8]-1)/Me[0],ze=(qe[8]+1)/qe[0],De=Ct*je,Xe=Ct*ze,Qe=Re/(-je+ze),ct=Qe*-je;if(z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ct),W.translateZ(Qe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Me[10]===-1)W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let D=Ct+Qe,rt=Ke+Qe,it=De-ct,E=Xe+(Re-ct),v=st*Ke/rt*D,V=dt*Ke/rt*D;W.projectionMatrix.makePerspective(it,E,v,V,D,rt),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function te(W,z){z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let z=W.near,ce=W.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),F.near=L.near=R.near=z,F.far=L.far=R.far=ce,(I!==F.near||B!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,B=F.far),F.layers.mask=W.layers.mask|6,R.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Re=W.parent,Me=F.cameras;te(F,Re);for(let qe=0;qe<Me.length;qe++)te(Me[qe],Re);Me.length===2?G(F,R,L):F.projectionMatrix.copy(R.projectionMatrix),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),oe(W,F,Re)};function oe(W,z,ce){ce===null?W.matrix.copy(z.matrixWorld):(W.matrix.copy(ce.matrixWorld),W.matrix.invert(),W.matrix.multiply(z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Us*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(W){return d[W]};let ye=null;function xe(W,z){if(h=z.getViewerPose(c||a),_=z,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Re=!1;ce.length!==F.cameras.length&&(F.cameras.length=0,Re=!0);for(let Ke=0;Ke<ce.length;Ke++){let st=ce[Ke],dt=null;if(f!==null)dt=f.getViewport(st);else{let ze=p.getViewSubImage(u,st);dt=ze.viewport,Ke===0&&(e.setRenderTargetTextures(y,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(y))}let je=P[Ke];je===void 0&&(je=new Qt,je.layers.enable(Ke),je.viewport=new wt,P[Ke]=je),je.matrix.fromArray(st.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(st.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(dt.x,dt.y,dt.width,dt.height),Ke===0&&(F.matrix.copy(je.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Re===!0&&F.cameras.push(je)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=i.getBinding();let Ke=p.getDepthInformation(ce[0]);Ke&&Ke.isValid&&Ke.texture&&m.init(Ke,s.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),p=i.getBinding();for(let Ke=0;Ke<ce.length;Ke++){let st=ce[Ke].camera;if(st){let dt=d[st];dt||(dt=new Ir,d[st]=dt);let je=p.getCameraImage(st);dt.sourceTexture=je}}}}for(let ce=0;ce<x.length;ce++){let Re=w[ce],Me=x[ce];Re!==null&&Me!==void 0&&Me.update(Re,z,c||a)}ye&&ye(W,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),_=null}let He=new Ed;He.setAnimationLoop(xe),this.setAnimationLoop=function(W){ye=W},this.dispose=function(){}}},Gv=new Tt,Nd=new $e;Nd.set(-1,0,0,0,1,0,0,0,1);function Wv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Oc(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,C,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&f(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),b(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,C):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$t&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$t&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),C=M.envMap,y=M.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,C){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=C*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $v(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let w=x.program;i.uniformBlockBinding(y,w)}function c(y,x){let w=s[y.id];w===void 0&&(m(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",M));let T=x.program;i.updateUBOMapping(y,T);let g=e.render.frame;r[y.id]!==g&&(u(y),r[y.id]=g)}function h(y){let x=p();y.__bindingPointIndex=x;let w=n.createBuffer(),T=y.__size,g=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,T,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,w),w}function p(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let x=s[y.id],w=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let g=0,A=w.length;g<A;g++){let R=w[g];if(Array.isArray(R))for(let L=0,P=R.length;L<P;L++)f(R[L],g,L,T);else f(R,g,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,w,T){if(b(y,x,w,T)===!0){let g=y.__offset,A=y.value;if(Array.isArray(A)){let R=0;for(let L=0;L<A.length;L++){let P=A[L],F=d(P);_(P,y.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(A,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,y.__data)}}function _(y,x,w){typeof y=="number"||typeof y=="boolean"?x[0]=y:y.isMatrix3?(x[0]=y.elements[0],x[1]=y.elements[1],x[2]=y.elements[2],x[3]=0,x[4]=y.elements[3],x[5]=y.elements[4],x[6]=y.elements[5],x[7]=0,x[8]=y.elements[6],x[9]=y.elements[7],x[10]=y.elements[8],x[11]=0):ArrayBuffer.isView(y)?x.set(new y.constructor(y.buffer,y.byteOffset,x.length)):y.toArray(x,w)}function b(y,x,w,T){let g=y.value,A=x+"_"+w;if(T[A]===void 0)return typeof g=="number"||typeof g=="boolean"?T[A]=g:ArrayBuffer.isView(g)?T[A]=g.slice():T[A]=g.clone(),!0;{let R=T[A];if(typeof g=="number"||typeof g=="boolean"){if(R!==g)return T[A]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(R.equals(g)===!1)return R.copy(g),!0}}return!1}function m(y){let x=y.uniforms,w=0,T=16;for(let A=0,R=x.length;A<R;A++){let L=Array.isArray(x[A])?x[A]:[x[A]];for(let P=0,F=L.length;P<F;P++){let I=L[P],B=Array.isArray(I.value)?I.value:[I.value];for(let J=0,X=B.length;J<X;J++){let N=B[J],k=d(N),$=w%T,G=$%k.boundary,te=$+G;w+=G,te!==0&&T-te<k.storage&&(w+=T-te),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=k.storage}}}let g=w%T;return g>0&&(w+=T-g),y.__size=w,y.__cache={},this}function d(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",y),x}function M(y){let x=y.target;x.removeEventListener("dispose",M);let w=a.indexOf(x.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function C(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:C}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function Zv(){return ei===null&&(ei=new oo(qv,16,16,Hi,kt),ei.name="DFG_LUT",ei.minFilter=Wt,ei.magFilter=Wt,ei.wrapS=Yn,ei.wrapT=Yn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var _l=class{constructor(e={}){let{canvas:t=Qh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let b=f,m=new Set([Do,No,Lo]),d=new Set([yn,Hn,Ws,$s,Po,Io]),M=new Uint32Array(4),C=new Int32Array(4),y=new H,x=null,w=null,T=[],g=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,P=null,F=null,I=null,B=null;this._outputColorSpace=ln;let J=0,X=0,N=null,k=-1,$=null,G=new wt,te=new wt,oe=null,ye=new Oe(0),xe=0,He=t.width,W=t.height,z=1,ce=null,Re=null,Me=new wt(0,0,He,W),qe=new wt(0,0,He,W),Ct=!1,Ke=new Rr,st=!1,dt=!1,je=new Tt,ze=new H,De=new wt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ct(){return N===null?z:1}let D=i;function rt(S,U){return t.getContext(S,U)}let it,E,v,V,Y,Q,se,le,ee,ne,ue,Ae,ge,de,Le,ke,Ze,O,pe,ie,fe,Se,re;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Dn,!1),D===null){let U="webgl2";if(D=rt(U,S),D===null)throw rt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(S){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Dn,!1),Ge("WebGLRenderer: "+S.message),S}function Ne(){it=new e_(D),it.init(),fe=new zv(D,it),E=new W0(D,it,e,fe),v=new kv(D,it),E.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),F=D.createFramebuffer(),I=D.createFramebuffer(),B=D.createFramebuffer(),V=new i_(D),Y=new wv,Q=new Bv(D,it,v,Y,E,fe,V),se=new Q0(R),le=new rm(D),Se=new H0(D,le),ee=new t_(D,le,V,Se),ne=new r_(D,ee,le,Se,V),O=new s_(D,E,Q),Le=new $0(Y),ue=new Sv(R,se,it,E,Se,Le),Ae=new Wv(R,Y),ge=new Av,de=new Lv(it),Ze=new V0(R,se,v,ne,_,l),ke=new Ov(R,ne,E),re=new $v(D,V,E,v),pe=new G0(D,it,V),ie=new n_(D,it,V),V.programs=ue.programs,R.capabilities=E,R.extensions=it,R.properties=Y,R.renderLists=ge,R.shadowMap=ke,R.state=v,R.info=V}b!==yn&&(A=new o_(b,t.width,t.height,o,s,r));let Pe=new au(R,D);this.xr=Pe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=it.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=it.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(S){S!==void 0&&(z=S,this.setSize(He,W,!1))},this.getSize=function(S){return S.set(He,W)},this.setSize=function(S,U,j=!0){if(Pe.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}He=S,W=U,t.width=Math.floor(S*z),t.height=Math.floor(U*z),j===!0&&(t.style.width=S+"px",t.style.height=U+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(He*z,W*z).floor()},this.setDrawingBufferSize=function(S,U,j){He=S,W=U,z=j,t.width=Math.floor(S*j),t.height=Math.floor(U*j),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(b===yn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(G)},this.getViewport=function(S){return S.copy(Me)},this.setViewport=function(S,U,j,q){S.isVector4?Me.set(S.x,S.y,S.z,S.w):Me.set(S,U,j,q),v.viewport(G.copy(Me).multiplyScalar(z).round())},this.getScissor=function(S){return S.copy(qe)},this.setScissor=function(S,U,j,q){S.isVector4?qe.set(S.x,S.y,S.z,S.w):qe.set(S,U,j,q),v.scissor(te.copy(qe).multiplyScalar(z).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(S){v.setScissorTest(Ct=S)},this.setOpaqueSort=function(S){ce=S},this.setTransparentSort=function(S){Re=S},this.getClearColor=function(S){return S.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,j=!0){let q=0;if(S){let Z=!1;if(N!==null){let be=N.texture.format;Z=m.has(be)}if(Z){let be=N.texture.type,Te=d.has(be),ve=Ze.getClearColor(),Ee=Ze.getClearAlpha(),Ie=ve.r,Ye=ve.g,tt=ve.b;Te?(M[0]=Ie,M[1]=Ye,M[2]=tt,M[3]=Ee,D.clearBufferuiv(D.COLOR,0,M)):(C[0]=Ie,C[1]=Ye,C[2]=tt,C[3]=Ee,D.clearBufferiv(D.COLOR,0,C))}else q|=D.COLOR_BUFFER_BIT}U&&(q|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Dn,!1),Ze.dispose(),ge.dispose(),de.dispose(),Y.dispose(),se.dispose(),ne.dispose(),Se.dispose(),re.dispose(),ue.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Hu),Pe.removeEventListener("sessionend",Gu),Ji.stop()};function gt(S){S.preventDefault(),Uc("WebGLRenderer: Context Lost."),L=!0}function ut(){Uc("WebGLRenderer: Context Restored."),L=!1;let S=V.autoReset,U=ke.enabled,j=ke.autoUpdate,q=ke.needsUpdate,Z=ke.type;Ne(),V.autoReset=S,ke.enabled=U,ke.autoUpdate=j,ke.needsUpdate=q,ke.type=Z}function Dn(S){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qn(S){let U=S.target;U.removeEventListener("dispose",qn),Qp(U)}function Qp(S){ef(S),Y.remove(S)}function ef(S){let U=Y.get(S).programs;U!==void 0&&(U.forEach(function(j){ue.releaseProgram(j)}),S.isShaderMaterial&&ue.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,j,q,Z,be){U===null&&(U=Xe);let Te=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ve=sf(S,U,j,q,Z);v.setMaterial(q,Te);let Ee=j.index,Ie=1;if(q.wireframe===!0){if(Ee=ee.getWireframeAttribute(j),Ee===void 0)return;Ie=2}let Ye=j.drawRange,tt=j.attributes.position,Ce=Ye.start*Ie,ht=(Ye.start+Ye.count)*Ie;be!==null&&(Ce=Math.max(Ce,be.start*Ie),ht=Math.min(ht,(be.start+be.count)*Ie)),Ee!==null?(Ce=Math.max(Ce,0),ht=Math.min(ht,Ee.count)):tt!=null&&(Ce=Math.max(Ce,0),ht=Math.min(ht,tt.count));let Dt=ht-Ce;if(Dt<0||Dt===1/0)return;Se.setup(Z,q,ve,j,Ee);let yt,ft=pe;if(Ee!==null&&(yt=le.get(Ee),ft=ie,ft.setIndex(yt)),Z.isMesh)q.wireframe===!0?(v.setLineWidth(q.wireframeLinewidth*ct()),ft.setMode(D.LINES)):ft.setMode(D.TRIANGLES);else if(Z.isLine){let Jt=q.linewidth;Jt===void 0&&(Jt=1),v.setLineWidth(Jt*ct()),Z.isLineSegments?ft.setMode(D.LINES):Z.isLineLoop?ft.setMode(D.LINE_LOOP):ft.setMode(D.LINE_STRIP)}else Z.isPoints?ft.setMode(D.POINTS):Z.isSprite&&ft.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(it.get("WEBGL_multi_draw"))ft.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Jt=Z._multiDrawStarts,we=Z._multiDrawCounts,an=Z._multiDrawCount,at=Ee?le.get(Ee).bytesPerElement:1,wn=Y.get(q).currentProgram.getUniforms();for(let Zn=0;Zn<an;Zn++)wn.setValue(D,"_gl_DrawID",Zn),ft.render(Jt[Zn]/at,we[Zn])}else if(Z.isInstancedMesh)ft.renderInstances(Ce,Dt,Z.count);else if(j.isInstancedBufferGeometry){let Jt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,we=Math.min(j.instanceCount,Jt);ft.renderInstances(Ce,Dt,we)}else ft.render(Ce,Dt)};function Vu(S,U,j,q){P!==null&&S.isNodeMaterial&&P.setObject(q,S),st===!0&&Le.setState(S,j,!1),S.transparent===!0&&S.side===vn&&S.forceSinglePass===!1?(S.side=$t,S.needsUpdate=!0,wa(S,U,q),S.side=ki,S.needsUpdate=!0,wa(S,U,q),S.side=vn):wa(S,U,q)}this.compile=function(S,U,j=null){j===null&&(j=S),P!==null&&P.renderStart(S,U,j),w=de.get(j),w.init(U),g.push(w),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),S!==j&&S.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),dt=this.localClippingEnabled,st=Le.init(this.clippingPlanes,dt),st===!0&&Le.setGlobalState(this.clippingPlanes,U),P!==null&&ke.render(w.state.shadowsArray,j,U);let q=new Set;return S.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let be=Z.material;if(be)if(Array.isArray(be))for(let Te=0;Te<be.length;Te++){let ve=be[Te];Vu(ve,j,U,Z),q.add(ve)}else Vu(be,j,U,Z),q.add(be)}),w=g.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(S,U,j=null){let q=this.compile(S,U,j);return new Promise(Z=>{function be(){if(q.forEach(function(Te){let Ee=Y.get(Te).currentProgram;(Ee===void 0||Ee.isReady())&&q.delete(Te)}),q.size===0){Z(S);return}setTimeout(be,10)}it.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Wl=null;function tf(S){Wl&&Wl(S)}function Hu(){Ji.stop()}function Gu(){Ji.start()}let Ji=new Ed;Ji.setAnimationLoop(tf),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(S){Wl=S,Pe.setAnimationLoop(S),S===null?Ji.stop():Ji.start()},Pe.addEventListener("sessionstart",Hu),Pe.addEventListener("sessionend",Gu),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(S,U);let j=Pe.enabled===!0&&Pe.isPresenting===!0,q=A!==null&&(N===null||j)&&A.begin(R,N);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(U),U=Pe.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,U,N),w=de.get(S,g.length),w.init(U),w.state.textureUnits=Q.getTextureUnits(),g.push(w),je.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ke.setFromProjectionMatrix(je,Bn,U.reversedDepth),dt=this.localClippingEnabled,st=Le.init(this.clippingPlanes,dt),x=ge.get(S,T.length),x.init(),T.push(x),Pe.enabled===!0&&Pe.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&$l(Te,U,-1/0,R.sortObjects)}$l(S,U,0,R.sortObjects),x.finish(),P!==null&&P.updateLights(w.state.lightsArray),R.sortObjects===!0&&x.sort(ce,Re),Qe=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Qe&&Ze.addToRenderList(x,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),st===!0&&Le.beginShadows();let Z=w.state.shadowsArray;if(ke.render(Z,S,U),st===!0&&Le.endShadows(),(q&&A.hasRenderPass())===!1){let Te=x.opaque,ve=x.transmissive;if(w.setupLights(),U.isArrayCamera){let Ee=U.cameras;if(ve.length>0)for(let Ie=0,Ye=Ee.length;Ie<Ye;Ie++){let tt=Ee[Ie];$u(Te,ve,S,tt)}Qe&&Ze.render(S);for(let Ie=0,Ye=Ee.length;Ie<Ye;Ie++){let tt=Ee[Ie];Wu(x,S,tt,tt.viewport)}}else ve.length>0&&$u(Te,ve,S,U),Qe&&Ze.render(S),Wu(x,S,U)}N!==null&&X===0&&(Q.updateMultisampleRenderTarget(N),Q.updateRenderTargetMipmap(N)),q&&A.end(R),S.isScene===!0&&S.onAfterRender(R,S,U),Se.resetDefaultState(),k=-1,$=null,g.pop(),g.length>0?(w=g[g.length-1],Q.setTextureUnits(w.state.textureUnits),st===!0&&Le.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?x=T[T.length-1]:x=null,P!==null&&P.renderEnd()};function $l(S,U,j,q){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLightProbeGrid)w.pushLightProbeGrid(S);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(Ke)){q&&De.setFromMatrixPosition(S.matrixWorld).applyMatrix4(je);let Te=ne.update(S),ve=S.material;ve.visible&&x.push(S,Te,ve,j,De.z,null,U)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(Ke))){let Te=ne.update(S),ve=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),De.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),De.copy(Te.boundingSphere.center)),De.applyMatrix4(S.matrixWorld).applyMatrix4(je)),Array.isArray(ve)){let Ee=Te.groups;for(let Ie=0,Ye=Ee.length;Ie<Ye;Ie++){let tt=Ee[Ie],Ce=ve[tt.materialIndex];Ce&&Ce.visible&&x.push(S,Te,Ce,j,De.z,tt,U)}}else ve.visible&&x.push(S,Te,ve,j,De.z,null,U)}}let be=S.children;for(let Te=0,ve=be.length;Te<ve;Te++)$l(be[Te],U,j,q)}function Wu(S,U,j,q){let{opaque:Z,transmissive:be,transparent:Te}=S;w.setupLightsView(j),st===!0&&Le.setGlobalState(R.clippingPlanes,j),q&&v.viewport(G.copy(q)),Z.length>0&&Sa(Z,U,j),be.length>0&&Sa(be,U,j),Te.length>0&&Sa(Te,U,j),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function $u(S,U,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ce=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new At(1,1,{generateMipmaps:!0,type:Ce?kt:yn,minFilter:zi,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let be=w.state.transmissionRenderTarget[q.id],Te=q.viewport||G;be.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(ye),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),Qe&&Ze.render(j);let Ye=R.toneMapping;R.toneMapping=Vn;let tt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),st===!0&&Le.setGlobalState(R.clippingPlanes,q),Sa(S,j,q),Q.updateMultisampleRenderTarget(be),Q.updateRenderTargetMipmap(be),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ht=0,Dt=U.length;ht<Dt;ht++){let yt=U[ht],{object:ft,geometry:Jt,material:we,group:an}=yt;if(we.side===vn&&ft.layers.test(q.layers)){let at=we.side;we.side=$t,we.needsUpdate=!0,qu(ft,j,q,Jt,we,an),we.side=at,we.needsUpdate=!0,Ce=!0}}Ce===!0&&(Q.updateMultisampleRenderTarget(be),Q.updateRenderTargetMipmap(be))}R.setRenderTarget(ve,Ee,Ie),R.setClearColor(ye,xe),tt!==void 0&&(q.viewport=tt),R.toneMapping=Ye}function Sa(S,U,j){let q=U.isScene===!0?U.overrideMaterial:null;for(let Z=0,be=S.length;Z<be;Z++){let Te=S[Z],{object:ve,geometry:Ee,group:Ie}=Te,Ye=Te.material;Ye.allowOverride===!0&&q!==null&&(Ye=q),ve.layers.test(j.layers)&&qu(ve,U,j,Ee,Ye,Ie)}}function qu(S,U,j,q,Z,be){P!==null&&Z.isNodeMaterial&&P.setObject(S,Z),S.onBeforeRender(R,U,j,q,Z,be),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Z.onBeforeRender(R,U,j,q,S,be),Z.transparent===!0&&Z.side===vn&&Z.forceSinglePass===!1?(Z.side=$t,Z.needsUpdate=!0,R.renderBufferDirect(j,U,q,Z,S,be),Z.side=ki,Z.needsUpdate=!0,R.renderBufferDirect(j,U,q,Z,S,be),Z.side=vn):R.renderBufferDirect(j,U,q,Z,S,be),S.onAfterRender(R,U,j,q,Z,be)}function wa(S,U,j){U.isScene!==!0&&(U=Xe);let q=Y.get(S),Z=w.state.lights,be=w.state.shadowsArray,Te=Z.state.version,ve=ue.getParameters(S,Z.state,be,U,j,w.state.lightProbeGridArray),Ee=ue.getProgramCacheKey(ve),Ie=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let Ye=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=se.get(S.envMap||q.environment,Ye),q.envMapRotation=q.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ie===void 0&&(S.addEventListener("dispose",qn),Ie=new Map,q.programs=Ie);let tt=Ie.get(Ee);if(tt!==void 0){if(q.currentProgram===tt&&q.lightsStateVersion===Te)return Xu(S,ve),tt}else ve.uniforms=ue.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,j,ve),S.onBeforeCompile(ve,R),tt=ue.acquireProgram(ve,Ee),Ie.set(Ee,tt),q.uniforms=ve.uniforms;let Ce=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=Le.uniform),Xu(S,ve),q.needsLights=af(S),q.lightsStateVersion=Te,q.needsLights&&(Ce.ambientLightColor.value=Z.state.ambient,Ce.lightProbe.value=Z.state.probe,Ce.sunLights.value=Z.state.sun,Ce.sunLightShadows.value=Z.state.sunShadow,Ce.directionalLights.value=Z.state.directional,Ce.directionalLightShadows.value=Z.state.directionalShadow,Ce.spotLights.value=Z.state.spot,Ce.spotLightShadows.value=Z.state.spotShadow,Ce.rectAreaLights.value=Z.state.rectArea,Ce.ltc_1.value=Z.state.rectAreaLTC1,Ce.ltc_2.value=Z.state.rectAreaLTC2,Ce.pointLights.value=Z.state.point,Ce.pointLightShadows.value=Z.state.pointShadow,Ce.hemisphereLights.value=Z.state.hemi,Ce.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ce.sunShadowCascade.value=Z.state.sunShadowCascade,Ce.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ce.spotLightMatrix.value=Z.state.spotLightMatrix,Ce.spotLightMap.value=Z.state.spotLightMap,Ce.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.lightProbeGrid=w.state.lightProbeGridArray.length>0,q.currentProgram=tt,q.uniformsList=null,tt}function Zu(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Ys.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Xu(S,U){let j=Y.get(S);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function nf(S,U){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;y.setFromMatrixPosition(U.matrixWorld);for(let j=0,q=S.length;j<q;j++){let Z=S[j];if(Z.texture!==null&&Z.boundingBox.containsPoint(y))return Z}return null}function sf(S,U,j,q,Z){U.isScene!==!0&&(U=Xe),Q.resetTextureUnits();let be=U.fog,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,ve=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:et.workingColorSpace,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ie=se.get(q.envMap||Te,Ee),Ye=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,tt=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ce=!!j.morphAttributes.position,ht=!!j.morphAttributes.normal,Dt=!!j.morphAttributes.color,yt=Vn;q.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(yt=R.toneMapping);let ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Jt=ft!==void 0?ft.length:0,we=Y.get(q),an=w.state.lights;if(st===!0&&(dt===!0||S!==$)){let _t=S===$&&q.id===k;Le.setState(q,S,_t)}let at=!1;q.version===we.__version?(we.needsLights&&we.lightsStateVersion!==an.state.version||we.outputColorSpace!==ve||Z.isBatchedMesh&&we.batching===!1||!Z.isBatchedMesh&&we.batching===!0||Z.isBatchedMesh&&we.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&we.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&we.instancing===!1||!Z.isInstancedMesh&&we.instancing===!0||Z.isSkinnedMesh&&we.skinning===!1||!Z.isSkinnedMesh&&we.skinning===!0||Z.isInstancedMesh&&we.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&we.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&we.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&we.instancingMorph===!1&&Z.morphTexture!==null||we.envMap!==Ie||q.fog===!0&&we.fog!==be||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Le.numPlanes||we.numIntersection!==Le.numIntersection)||we.vertexAlphas!==Ye||we.vertexTangents!==tt||we.morphTargets!==Ce||we.morphNormals!==ht||we.morphColors!==Dt||we.toneMapping!==yt||we.morphTargetsCount!==Jt||!!we.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,we.__version=q.version);let wn=we.currentProgram;at===!0&&(wn=wa(q,U,Z),P&&q.isNodeMaterial&&P.onUpdateProgram(q,wn,we));let Zn=!1,Mi=!1,gs=!1,pt=wn.getUniforms(),Rt=we.uniforms;if(v.useProgram(wn.program)&&(Zn=!0,Mi=!0,gs=!0),q.id!==k&&(k=q.id,Mi=!0),we.needsLights){let _t=nf(w.state.lightProbeGridArray,Z);we.lightProbeGrid!==_t&&(we.lightProbeGrid=_t,Mi=!0)}if(Zn||$!==S){v.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pt.setValue(D,"projectionMatrix",S.projectionMatrix),pt.setValue(D,"viewMatrix",S.matrixWorldInverse);let wi=pt.map.cameraPosition;wi!==void 0&&wi.setValue(D,ze.setFromMatrixPosition(S.matrixWorld)),E.logarithmicDepthBuffer&&pt.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),$!==S&&($=S,Mi=!0,gs=!0)}if(we.needsLights&&(an.state.sunShadowMap.length>0&&pt.setValue(D,"sunShadowMap",an.state.sunShadowMap,Q),an.state.directionalShadowMap.length>0&&pt.setValue(D,"directionalShadowMap",an.state.directionalShadowMap,Q),an.state.spotShadowMap.length>0&&pt.setValue(D,"spotShadowMap",an.state.spotShadowMap,Q),an.state.pointShadowMap.length>0&&pt.setValue(D,"pointShadowMap",an.state.pointShadowMap,Q)),Z.isSkinnedMesh){pt.setOptional(D,Z,"bindMatrix"),pt.setOptional(D,Z,"bindMatrixInverse");let _t=Z.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),pt.setValue(D,"boneTexture",_t.boneTexture,Q))}Z.isBatchedMesh&&(pt.setOptional(D,Z,"batchingTexture"),pt.setValue(D,"batchingTexture",Z._matricesTexture,Q),pt.setOptional(D,Z,"batchingIdTexture"),pt.setValue(D,"batchingIdTexture",Z._indirectTexture,Q),pt.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&pt.setValue(D,"batchingColorTexture",Z._colorsTexture,Q));let Si=j.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&O.update(Z,j,wn),(Mi||we.receiveShadow!==Z.receiveShadow)&&(we.receiveShadow=Z.receiveShadow,pt.setValue(D,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(Rt.envMapIntensity.value=U.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=Zv()),Mi){if(pt.setValue(D,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&rf(Rt,gs),be&&q.fog===!0&&Ae.refreshFogUniforms(Rt,be),Ae.refreshMaterialUniforms(Rt,q,z,W,w.state.transmissionRenderTarget[S.id]),we.needsLights&&we.lightProbeGrid){let _t=we.lightProbeGrid;Rt.probesSH.value=_t.texture,Rt.probesMin.value.copy(_t.boundingBox.min),Rt.probesMax.value.copy(_t.boundingBox.max),Rt.probesResolution.value.copy(_t.resolution)}Ys.upload(D,Zu(we),Rt,Q)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ys.upload(D,Zu(we),Rt,Q),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(D,"center",Z.center),pt.setValue(D,"modelViewMatrix",Z.modelViewMatrix),pt.setValue(D,"normalMatrix",Z.normalMatrix),pt.setValue(D,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let _t=q.uniformsGroups;for(let wi=0,_s=_t.length;wi<_s;wi++){let Ju=_t[wi];re.update(Ju,wn),re.bind(Ju,wn)}}return wn}function rf(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function af(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,U,j){let q=Y.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Y.get(S.texture).__webglTexture=U,Y.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let j=Y.get(S);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,j=0){N=S,J=U,X=j;let q=null,Z=!1,be=!1;if(S){let ve=Y.get(S);if(ve.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),G.copy(S.viewport),te.copy(S.scissor),oe=S.scissorTest,v.viewport(G),v.scissor(te),v.setScissorTest(oe),k=-1;return}else if(ve.__webglFramebuffer===void 0)Q.setupRenderTarget(S);else if(ve.__hasExternalTextures)Q.rebindTextures(S,Y.get(S.texture).__webglTexture,Y.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ye=S.depthTexture;if(ve.__boundDepthTexture!==Ye){if(Ye!==null&&Y.has(Ye)&&(S.width!==Ye.image.width||S.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(S)}}let Ee=S.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(be=!0);let Ie=Y.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ie[U])?q=Ie[U][j]:q=Ie[U],Z=!0):S.samples>0&&Q.useMultisampledRTT(S)===!1?q=Y.get(S).__webglMultisampledFramebuffer:Array.isArray(Ie)?q=Ie[j]:q=Ie,G.copy(S.viewport),te.copy(S.scissor),oe=S.scissorTest}else G.copy(Me).multiplyScalar(z).floor(),te.copy(qe).multiplyScalar(z).floor(),oe=Ct;if(j!==0&&(q=F),v.bindFramebuffer(D.FRAMEBUFFER,q)&&v.drawBuffers(S,q),v.viewport(G),v.scissor(te),v.setScissorTest(oe),Z){let ve=Y.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,j)}else if(be){let ve=U;for(let Ee=0;Ee<S.textures.length;Ee++){let Ie=Y.get(S.textures[Ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ee,Ie.__webglTexture,j,ve)}}else if(S!==null&&j!==0){let ve=Y.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,j)}k=-1};function Yu(S){let U=Y.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=E.textureFormatReadable(S.format),U.__typeReadable=E.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,j,q,Z,be,Te,ve=0){if(!(S&&S.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Y.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te]),Ee){v.bindFramebuffer(D.FRAMEBUFFER,Ee);try{let Ie=S.textures[ve],Ye=Ie.format,tt=Ie.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let Ce=Yu(Ie);if(Ce.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-q&&j>=0&&j<=S.height-Z&&D.readPixels(U,j,q,Z,fe.convert(Ye),fe.convert(tt),be)}finally{let Ie=N!==null?Y.get(N).__webglFramebuffer:null;v.bindFramebuffer(D.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(S,U,j,q,Z,be,Te,ve=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Y.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te]),Ee)if(U>=0&&U<=S.width-q&&j>=0&&j<=S.height-Z){v.bindFramebuffer(D.FRAMEBUFFER,Ee);let Ie=S.textures[ve],Ye=Ie.format,tt=Ie.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let Ce=Yu(Ie);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.bufferData(D.PIXEL_PACK_BUFFER,be.byteLength,D.STREAM_READ),D.readPixels(U,j,q,Z,fe.convert(Ye),fe.convert(tt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Dt=N!==null?Y.get(N).__webglFramebuffer:null;v.bindFramebuffer(D.FRAMEBUFFER,Dt);let yt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await td(D,yt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,be),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ht),D.deleteSync(yt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,j=0){let q=Math.pow(2,-j),Z=Math.floor(S.image.width*q),be=Math.floor(S.image.height*q),Te=U!==null?U.x:0,ve=U!==null?U.y:0;Q.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,Te,ve,Z,be),v.unbindTexture()},this.copyTextureToTexture=function(S,U,j=null,q=null,Z=0,be=0){let Te,ve,Ee,Ie,Ye,tt,Ce,ht,Dt,yt=S.isCompressedTexture?S.mipmaps[be]:S.image;if(j!==null)Te=j.max.x-j.min.x,ve=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,Ie=j.min.x,Ye=j.min.y,tt=j.isBox3?j.min.z:0;else{let Rt=Math.pow(2,-Z);Te=Math.floor(yt.width*Rt),ve=Math.floor(yt.height*Rt),S.isDataArrayTexture?Ee=yt.depth:S.isData3DTexture?Ee=Math.floor(yt.depth*Rt):Ee=1,Ie=0,Ye=0,tt=0}q!==null?(Ce=q.x,ht=q.y,Dt=q.z):(Ce=0,ht=0,Dt=0);let ft=fe.convert(U.format),Jt=fe.convert(U.type),we;U.isData3DTexture?(Q.setTexture3D(U,0),we=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Q.setTexture2DArray(U,0),we=D.TEXTURE_2D_ARRAY):(Q.setTexture2D(U,0),we=D.TEXTURE_2D),v.activeTexture(D.TEXTURE0),v.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),v.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),v.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let an=v.getParameter(D.UNPACK_ROW_LENGTH),at=v.getParameter(D.UNPACK_IMAGE_HEIGHT),wn=v.getParameter(D.UNPACK_SKIP_PIXELS),Zn=v.getParameter(D.UNPACK_SKIP_ROWS),Mi=v.getParameter(D.UNPACK_SKIP_IMAGES);v.pixelStorei(D.UNPACK_ROW_LENGTH,yt.width),v.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt.height),v.pixelStorei(D.UNPACK_SKIP_PIXELS,Ie),v.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),v.pixelStorei(D.UNPACK_SKIP_IMAGES,tt);let gs=S.isDataArrayTexture||S.isData3DTexture,pt=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Rt=Y.get(S),Si=Y.get(U),_t=Y.get(Rt.__renderTarget),wi=Y.get(Si.__renderTarget);v.bindFramebuffer(D.READ_FRAMEBUFFER,_t.__webglFramebuffer),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let _s=0;_s<Ee;_s++)gs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(S).__webglTexture,Z,tt+_s),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(U).__webglTexture,be,Dt+_s)),D.blitFramebuffer(Ie,Ye,Te,ve,Ce,ht,Te,ve,D.DEPTH_BUFFER_BIT,D.NEAREST);v.bindFramebuffer(D.READ_FRAMEBUFFER,null),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||S.isRenderTargetTexture||Y.has(S)){let Rt=Y.get(S),Si=Y.get(U);v.bindFramebuffer(D.READ_FRAMEBUFFER,I),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let _t=0;_t<Ee;_t++)gs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,Z,tt+_t):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,Z),pt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Si.__webglTexture,be,Dt+_t):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Si.__webglTexture,be),Z!==0?D.blitFramebuffer(Ie,Ye,Te,ve,Ce,ht,Te,ve,D.COLOR_BUFFER_BIT,D.NEAREST):pt?D.copyTexSubImage3D(we,be,Ce,ht,Dt+_t,Ie,Ye,Te,ve):D.copyTexSubImage2D(we,be,Ce,ht,Ie,Ye,Te,ve);v.bindFramebuffer(D.READ_FRAMEBUFFER,null),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pt?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(we,be,Ce,ht,Dt,Te,ve,Ee,ft,Jt,yt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(we,be,Ce,ht,Dt,Te,ve,Ee,ft,yt.data):D.texSubImage3D(we,be,Ce,ht,Dt,Te,ve,Ee,ft,Jt,yt):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,be,Ce,ht,Te,ve,ft,Jt,yt.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,be,Ce,ht,yt.width,yt.height,ft,yt.data):D.texSubImage2D(D.TEXTURE_2D,be,Ce,ht,Te,ve,ft,Jt,yt);v.pixelStorei(D.UNPACK_ROW_LENGTH,an),v.pixelStorei(D.UNPACK_IMAGE_HEIGHT,at),v.pixelStorei(D.UNPACK_SKIP_PIXELS,wn),v.pixelStorei(D.UNPACK_SKIP_ROWS,Zn),v.pixelStorei(D.UNPACK_SKIP_IMAGES,Mi),be===0&&U.generateMipmaps&&D.generateMipmap(we),v.unbindTexture()},this.initRenderTarget=function(S){Y.get(S).__webglFramebuffer===void 0&&Q.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Q.setTextureCube(S,0):S.isData3DTexture?Q.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Q.setTexture2DArray(S,0):Q.setTexture2D(S,0),v.unbindTexture()},this.resetState=function(){J=0,X=0,N=null,v.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var tn={high:{label:"High",scale:1,minScale:.75,maxDpr:2,surface:5,spots:!0,particles:9e3,glow:2,rays:!0,lens:{res:1,taps:4},stars:7e3,bloom:{strength:.42,radius:.32,threshold:.9,res:1},cells:!0},medium:{label:"Medium",scale:.85,minScale:.7,maxDpr:1.5,surface:3,spots:!0,particles:4e3,glow:1,rays:!1,lens:{res:.75,taps:1},stars:4e3,bloom:{strength:.35,radius:.3,threshold:.92,res:.5},cells:!1},low:{label:"Low",scale:.65,minScale:.5,maxDpr:1,surface:1,spots:!1,particles:1500,glow:1,rays:!1,lens:{res:.5,taps:1},stars:1600,bloom:null,cells:!1}},xl=["low","medium","high"],Gi={frames:90,fast:18.5,keepHigh:19.5,slow:34,timeout:6e3},ta={fps:30,seconds:4,step:.1};function Dd(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}function Ud(n){let e=new _l({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});return e.toneMapping=ss,e.toneMappingExposure=1,e.outputColorSpace=ln,e.setClearColor(66055,1),e}var Ks={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xv=new fi(-1,1,1,-1,0,1),lu=class extends Ot{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}},Yv=new lu,Wi=class{constructor(e){this._mesh=new vt(Yv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var js=class extends xn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gi.clone(e.uniforms),this.material=new ot({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var na=class extends xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},bl=class extends xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ml=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Fe);this._width=i.width,this._height=i.height,t=new At(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new js(Ks),this.copyPass.material.blending=An,this.timer=new Fr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}na!==void 0&&(a instanceof na?i=!0:a instanceof bl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Sl=class extends xn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Fd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qs=class n extends xn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new At(r,a,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new At(r,a,{type:kt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new At(r,a,{type:kt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Fd;this.highPassUniforms=gi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ot({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gi.clone(Ks.uniforms),this.blendMaterial=new ot({uniforms:this.copyUniforms,vertexShader:Ks.vertexShader,fragmentShader:Ks.fragmentShader,premultipliedAlpha:!0,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new Wi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ot({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qs.BlurDirectionX=new Fe(1,0);Qs.BlurDirectionY=new Fe(0,1);var ia={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var wl=class extends xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=gi.clone(ia.uniforms),this.material=new Vs({name:ia.name,uniforms:this.uniforms,vertexShader:ia.vertexShader,fragmentShader:ia.fragmentShader}),this._fsQuad=new Wi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ss?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var sa=`
  float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0, n = 0.0; for (int i = 0; i < OCTAVES; i++){ s += a * noise3(p); n += a; p = p * 2.03 + 19.1; a *= 0.5; } return s / n; }
`;function Jv(n){let e=new Float32Array(n*3),t=new Float32Array(n),i=new Float32Array(n*3),s=12345,r=()=>(s=s*1664525+1013904223>>>0)/4294967296;for(let c=0;c<n;c++){let h=r()*2-1,p=r()*Math.PI*2,u=Math.sqrt(1-h*h);e[c*3]=u*Math.cos(p)*9e3,e[c*3+1]=h*9e3,e[c*3+2]=u*Math.sin(p)*9e3;let f=r();t[c]=.9+2.6*f*f*f+(r()<.006?2.2:0);let _=r(),b=_<.12?[.7,.8,1]:_<.3?[1,.78,.55]:_<.55?[1,.93,.82]:[.93,.95,1],m=.85+.15*r();i[c*3]=b[0]*m,i[c*3+1]=b[1]*m,i[c*3+2]=b[2]*m}let a=new Ot;a.setAttribute("position",new Pt(e,3)),a.setAttribute("aSize",new Pt(t,1)),a.setAttribute("aTint",new Pt(i,3));let o=new ot({uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a, a); }`,blending:zn,depthWrite:!1,transparent:!0}),l=new Bs(a,o);return l.frustumCulled=!1,l.renderOrder=-3,l}var Kv=`
  uniform vec3 uBand; uniform float uGain; varying vec3 vDir;
  ${sa}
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
  }`,jv=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,Qv=`
  float worley(vec3 p){ vec3 i = floor(p), f = fract(p); float d = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 g = vec3(float(x), float(y), float(z));
      vec3 o = vec3(hash3(i + g), hash3(i + g + 17.13), hash3(i + g + 31.71));
      vec3 r = g + o - f; d = min(d, dot(r, r));
    }
    return sqrt(d); }
`,ey=`
  uniform vec3 uColor; uniform float uTime; uniform float uCut; uniform float uBright; uniform float uSpots; uniform float uCells; uniform float uConv;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${sa}
  #ifdef CELLS
  ${Qv}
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
  }`,_i=8,ty=`
  uniform float uOuter[${_i}]; uniform vec3 uCol[${_i}]; uniform float uBurn[${_i}]; uniform int uN; uniform float uTime; uniform float uBright;
  varying vec3 vP;
  ${sa}
  void main(){
    float r = length(vP.xy);
    if (r > 1.0) discard;
    vec3 col = vec3(0.0); float edge = 1.0, outer = 1.0, inner = 0.0, burn = 0.0; int k = -1;
    for (int i = 0; i < ${_i}; i++) {
      if (i >= uN) break;
      if (r <= uOuter[i]) { k = i; col = uCol[i]; outer = uOuter[i]; burn = uBurn[i]; }
    }
    for (int i = 0; i < ${_i}; i++) { if (i == k + 1 && i < uN) inner = uOuter[i]; }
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
  }`,Od="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",kd=`
  uniform vec3 uColor; uniform float uStrength; uniform float uFall; uniform float uTime; uniform float uRays;
  varying vec2 vUv;
  void main(){
    vec2 p = (vUv - 0.5) * 2.0; float d = length(p);
    float a = exp(-max(d - 0.18, 0.0) * uFall) * smoothstep(1.0, 0.7, d);
    float ang = atan(p.y, p.x);
    a *= 1.0 + uRays * (0.35 * sin(ang * 7.0 + uTime * 0.2) * sin(ang * 3.0 - uTime * 0.13));
    gl_FragColor = vec4(uColor * a * uStrength, 1.0);
  }`,ny=`
  attribute vec3 aDir; attribute float aR; attribute vec3 aCol; attribute float aSize;
  uniform float uRadius; uniform float uPx; varying vec3 vCol;
  void main(){
    vec3 p = aDir * uRadius * aR;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vCol = aCol;
    gl_PointSize = clamp(aSize * uRadius * 0.2 * uPx / max(-mv.z, 0.1), 1.5, 14.0);
    gl_Position = projectionMatrix * mv;
  }`,iy=`
  uniform float uAlpha; varying vec3 vCol;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * uAlpha * 0.7; gl_FragColor = vec4(vCol * a, a); }`;function Bd(n,e){let t=e==="nebula"?777:4242,i=()=>(t=t*16807%2147483647)/2147483647,s=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n*3),o=new Float32Array(n),l=new H;for(let u=0;u<n;u++){let f=i()*2-1,_=i()*Math.PI*2,b=Math.sqrt(1-f*f);l.set(b*Math.cos(_),f,b*Math.sin(_));let m;if(e==="nebula"){m=(.75+.55*l.y*l.y)*(.92+.16*i()),i()<.35&&(m*=.55+.35*i());let M=Math.min(1,Math.max(0,(m-.4)/.9));a[u*3]=.35+.65*M,a[u*3+1]=.85-.55*M,a[u*3+2]=.8-.45*M,o[u]=.05+.08*i()}else{m=(.9+.12*(Math.sin(l.x*9+1.3)*Math.sin(l.y*7+.4)*Math.sin(l.z*8+2.1)))*(.94+.12*i());let M=i();a[u*3]=1,a[u*3+1]=.55+.4*M,a[u*3+2]=.3+.5*M*M,o[u]=.05+.1*i()}s[u*3]=l.x,s[u*3+1]=l.y,s[u*3+2]=l.z,r[u]=m}let c=new Ot;c.setAttribute("position",new Pt(new Float32Array(n*3),3)),c.setAttribute("aDir",new Pt(s,3)),c.setAttribute("aR",new Pt(r,1)),c.setAttribute("aCol",new Pt(a,3)),c.setAttribute("aSize",new Pt(o,1));let h=new ot({uniforms:{uRadius:{value:1},uAlpha:{value:0},uPx:{value:400}},vertexShader:ny,fragmentShader:iy,blending:zn,depthWrite:!1,transparent:!0}),p=new Bs(c,h);return p.frustumCulled=!1,p.visible=!1,p}var sy=`
  uniform float uStretch; varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vec3 p = position * vec3(1.0, uStretch, 1.0); vObj = position; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * (normal * vec3(1.0, 1.0 / uStretch, 1.0))); gl_Position = projectionMatrix * viewMatrix * w; }`,ry=`
  uniform vec3 uIn; uniform vec3 uOut; uniform float uAlpha; uniform float uTime; uniform float uSeed; uniform float uRing;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${sa}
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
  }`,ay=`
  uniform vec3 uColor; uniform float uBright; uniform float uTime; varying vec3 vN; varying vec3 vW; varying vec3 vObj;
  ${sa}
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    float n = fbm(vObj * 6.0 + vec3(uTime * 0.05, 0.0, 0.0));
    vec3 c = uColor * (0.5 + 0.5 * pow(mu, 0.5)) * (0.85 + 0.3 * n) * uBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,oy=`
  varying vec3 vN; varying vec3 vW;
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    vec3 c = mix(vec3(0.05, 0.10, 0.22), vec3(0.16, 0.32, 0.6), mu);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`,zd="varying vec3 vN; varying vec3 vW; varying vec3 vObj; void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",ly=`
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
  }`,cy={uniforms:{tDiffuse:{value:null},uRes:{value:new Fe(1,1)},uCenter:{value:new Fe},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Vd(n){let e=new ks,t=new Qt(40,16/10,.01,4e4),i=null,s=null,r=new H(-Math.SQRT1_2,-.3,-Math.SQRT1_2).normalize(),a=new H().crossVectors(r,new H(.25,1,0)).normalize(),o=new ot({uniforms:{uBand:{value:a},uGain:{value:1}},defines:{OCTAVES:3},side:$t,depthWrite:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Kv}),l=new vt(new pi(12e3,48,24),o);l.renderOrder=-4,l.frustumCulled=!1,e.add(l);let c=new Jn;e.add(c);let h={uColor:{value:new Oe(1,1,1)},uTime:{value:0},uCut:{value:0},uBright:{value:1.15},uSpots:{value:1},uCells:{value:12},uConv:{value:1}},p=new ot({uniforms:h,vertexShader:jv,fragmentShader:ey,defines:{OCTAVES:3}}),u=new vt(new pi(1,96,64),p);c.add(u);let f={uOuter:{value:new Array(_i).fill(0)},uCol:{value:Array.from({length:_i},()=>new Oe)},uBurn:{value:new Array(_i).fill(0)},uN:{value:0},uTime:{value:0},uBright:{value:1}},_=new ot({uniforms:f,side:vn,defines:{OCTAVES:2},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:ty}),b=new Lr(1,96,-Math.PI/2,Math.PI),m=new vt(b,_);m.rotation.y=-Math.PI/2;let d=new vt(b,_),M=new Jn;M.add(m,d),M.visible=!1,c.add(M);let C=[0,1].map(ze=>{let De=new ot({uniforms:{uColor:{value:new Oe},uStrength:{value:0},uFall:{value:ze?2.2:5.5},uTime:{value:0},uRays:{value:0}},vertexShader:Od,fragmentShader:kd,blending:zn,transparent:!0,depthWrite:!1}),Xe=new vt(new di(1,1),De);return Xe.renderOrder=2,Xe.visible=!1,e.add(Xe),Xe}),y=null,x=null,w=(ze,De,Xe,Qe,ct)=>{let D=new ot({uniforms:{uIn:{value:new Oe(...ze)},uOut:{value:new Oe(...De)},uAlpha:{value:0},uTime:{value:0},uSeed:{value:Qe},uStretch:{value:Xe},uRing:{value:ct}},vertexShader:sy,fragmentShader:ry,defines:{OCTAVES:3},blending:zn,transparent:!0,depthWrite:!1,side:vn}),rt=new vt(new pi(1,64,48),D);return rt.visible=!1,rt.renderOrder=3,e.add(rt),rt},T=w([.2,.75,.7],[.95,.25,.3],1.3,3,1),g=w([1,.85,.55],[1,.35,.12],1,11,0),A=[new Oe(.85,.92,1),new Oe(1,.75,.45)],R=[new Oe(1,.55,.25),new Oe(.85,.18,.1)],L={uColor:{value:new Oe(.85,.9,1)},uBright:{value:2.2},uTime:{value:0}},P=new ot({uniforms:L,vertexShader:zd,fragmentShader:ay,defines:{OCTAVES:2}}),F=new vt(new pi(1,48,32),P);F.visible=!1,e.add(F);let I=new vt(new di(1,1),new ot({uniforms:{uColor:{value:new Oe(.7,.8,1)},uStrength:{value:.8},uFall:{value:4.5},uTime:{value:0},uRays:{value:0}},vertexShader:Od,fragmentShader:kd,blending:zn,transparent:!0,depthWrite:!1}));I.visible=!1,I.renderOrder=2,e.add(I);let B=new vt(new pi(1,48,32),new ot({vertexShader:zd,fragmentShader:oy}));B.visible=!1,e.add(B);let J=new vt(new Nr(1,1.03,96),new hi({color:9416920,transparent:!0,depthWrite:!1,toneMapped:!1}));J.visible=!1,e.add(J);let X=null,N=new ot({uniforms:{tScene:{value:null},uRes:{value:new Fe(1,1)},uCenter:{value:new Fe},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:ly,depthTest:!1,depthWrite:!1}),k=new ks,$=new vt(new di(2,2),N);$.frustumCulled=!1,k.add($);let G=new fi(-1,1,1,-1,0,1),te=null,oe=null,ye=null,xe={w:1,h:1,pr:1};function He(){te&&(te.dispose(),te=null),i.bloom&&(te=new Ml(n),te.addPass(new Sl(e,t)),ye=new js(cy),ye.enabled=!1,te.addPass(ye),oe=new Qs(new Fe(xe.w*i.bloom.res,xe.h*i.bloom.res),i.bloom.strength,i.bloom.radius,i.bloom.threshold),te.addPass(oe),te.addPass(new wl),W(xe.w,xe.h,xe.pr))}function W(ze,De,Xe){xe={w:ze,h:De,pr:Xe},te&&(te.setPixelRatio(Xe),te.setSize(ze,De),oe.resolution.set(ze*Xe*i.bloom.res,De*Xe*i.bloom.res))}let z={kmPerUnit:1,starRadius:1,starVisible:!0,cut:0,layers:[],temp:5772,bright:1,glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0},ce=new H,Re=new H;function Me(ze){i=ze,s&&(e.remove(s),s.geometry.dispose(),s.material.dispose()),s=Jv(i.stars),e.add(s),o.defines={OCTAVES:Math.min(4,i.surface)},i.surface<=1&&(o.defines.SKY_PLAIN=1),o.needsUpdate=!0,_.defines={OCTAVES:i.surface<=1?1:2},_.needsUpdate=!0,p.defines={OCTAVES:i.surface},i.spots&&(p.defines.SPOTS=1),i.cells&&(p.defines.CELLS=1),p.needsUpdate=!0;for(let De of[y,x])De&&(e.remove(De),De.geometry.dispose(),De.material.dispose());y=Bd(i.particles,"nebula"),e.add(y);for(let De of[T,g,F])De.material.defines={OCTAVES:Math.max(2,Math.min(4,i.surface-1))},i.surface<=1&&(De.material.defines.NO_RIDGE=1),De.material.needsUpdate=!0;x=Bd(i.particles,"sn"),e.add(x),X&&(X.dispose(),X=null),He()}function qe(ze,De,Xe){Xe?ze.position.copy(Xe):ze.position.set(0,0,0),ze.quaternion.copy(t.quaternion),ze.scale.set(De,De,De)}function Ct(ze,De,Xe){Object.assign(z,Xe);let Qe=z.kmPerUnit,ct=z.starRadius/Qe;c.visible=z.starVisible&&ct>1e-4,c.scale.setScalar(Math.max(ct,1e-4)),h.uTime.value=De,h.uCut.value=z.cut>.5?1:0,h.uBright.value=(i.bloom?1:1.12)*z.bright,h.uSpots.value=Math.max(0,Math.min(1,(6500-(z.temp||6e3))/1500)),h.uConv.value=Math.max(.15,Math.min(1,(12e3-(z.temp||6e3))/6e3)),h.uCells.value=z.cellScale||12,M.visible=z.cut>.5&&c.visible,f.uTime.value=De,f.uBright.value=Math.max(.4,z.bright);let D=z.layers.slice(0,_i);f.uN.value=D.length,D.forEach((se,le)=>{f.uOuter.value[le]=se.outer,f.uCol.value[le].setRGB(se.color[0],se.color[1],se.color[2]),f.uBurn.value[le]=se.role==="core"||se.role==="shell"?1:0});let rt=z.rgb||[1,1,1];h.uColor.value.setRGB(rt[0],rt[1],rt[2]);let it=z.glow*(c.visible?1:0);C.forEach((se,le)=>{let ee=it>.01&&le<i.glow;if(se.visible=ee,!ee)return;let ne=t.position.length(),ue=Math.min(ct,ne*.5);ce.copy(t.position).normalize().multiplyScalar(-ue),qe(se,ct*(le?5.2:2.7)*((ne+ue)/ne),ce.clone());let Ae=se.material.uniforms;Ae.uColor.value.setRGB(rt[0],rt[1],rt[2]),Ae.uStrength.value=it*(i.bloom?le?.07:.45:le?.3:.8)*z.bright,Ae.uTime.value=De,Ae.uRays.value=i.rays?.55:0});let E=n.domElement.height/(2*Math.tan(Wn.degToRad(t.fov/2))),v=Math.max(0,Math.min(1,z.snHeat===void 0?.5:z.snHeat));g.material.uniforms.uIn.value.copy(R[0]).lerp(A[0],v),g.material.uniforms.uOut.value.copy(R[1]).lerp(A[1],v);for(let[se,le,ee]of[[T,z.nebula,z.nebulaAlpha],[g,z.sn,z.snAlpha]])se.visible=ee>.005,se.scale.setScalar(Math.max(le,1e-4)*.97),se.material.uniforms.uAlpha.value=ee*(se===T?i.bloom?.42:.75:i.bloom?.55:.7),se.material.uniforms.uTime.value=De;for(let[se,le,ee]of[[y,z.nebula,z.nebulaAlpha],[x,z.sn,z.snAlpha]])se.visible=ee>.005,se.material.uniforms.uRadius.value=le,se.material.uniforms.uAlpha.value=ee*(se===y?.45:.8),se.material.uniforms.uPx.value=E;let V=z.remnantRadius/Qe;F.visible=!!z.remnant&&z.remnantAlpha>.01,F.scale.setScalar(Math.max(V,1e-5)),L.uBright.value=(z.remnant==="ns"?1.5:1.35)*z.remnantAlpha,z.remnant==="ns"?L.uColor.value.setRGB(.5,.66,1):L.uColor.value.setRGB(.88,.93,1),L.uTime.value=De;let Y=7/(n.domElement.height/(2*Math.tan(Wn.degToRad(t.fov/2))*t.position.length())),Q=!!z.remnant&&z.remnantPoint;if(I.visible=F.visible||Q,I.visible&&(qe(I,Math.max(V*4,Y*n.getPixelRatio()*6)),I.material.uniforms.uStrength.value=.8*Math.max(z.remnantAlpha,Q?1:0)),B.visible=z.earth,J.visible=z.earth,z.earth){let se=z.earthRadius/Qe,le=z.earthOffset/Qe;B.scale.setScalar(se),B.position.set(0,0,0),Re.set(1,0,0).applyQuaternion(t.quaternion),B.position.copy(Re).multiplyScalar(le),qe(J,se*1.04,B.position)}s&&(s.material.uniforms.uScale.value=n.getPixelRatio()),o.uniforms.uGain.value+=((z.bh?4:1)-o.uniforms.uGain.value)*Math.min(1,ze*2)}function Ke(ze){let De=t.position.length();return ze/2/(Math.tan(Wn.degToRad(t.fov/2))*De)}function st(ze,De,Xe){return ce.copy(ze).project(t),ce.z>-1&&ce.z<1?{x:(ce.x*.5+.5)*De,y:(-ce.y*.5+.5)*Xe}:null}function dt(ze,De,Xe,Qe=new H){let ct=z.starRadius/z.kmPerUnit,D=(De+Xe)/2*ct,rt=Wn.degToRad(62-ze*19);return Qe.set(D*Math.cos(rt),D*Math.sin(rt),0)}function je(){if(te){if(ye.enabled=!!z.bh,z.bh){let v=xe.w*xe.pr,V=xe.h*xe.pr;ce.set(0,0,0).project(t);let Y=V/2/(Math.tan(Wn.degToRad(t.fov/2))*t.position.length()),Q=z.bhRadius/z.kmPerUnit*Y,se=ye.uniforms;se.uRes.value.set(v,V),se.uCenter.value.set((ce.x*.5+.5)*v,(ce.y*.5+.5)*V),se.uDisc.value=Q,se.uThetaE.value=Q*1.7,se.uTaps.value=i.lens.taps}te.render();return}if(!z.bh){n.setRenderTarget(null),n.render(e,t);return}let ze=n.getDrawingBufferSize(new Fe),De=i.lens.res,Xe=Math.max(2,Math.round(ze.x*De)),Qe=Math.max(2,Math.round(ze.y*De));(!X||X.width!==Xe||X.height!==Qe)&&(X&&X.dispose(),X=new At(Xe,Qe,{type:kt,depthBuffer:!0})),n.setRenderTarget(X),n.render(e,t),n.setRenderTarget(null),ce.set(0,0,0).project(t);let ct=(ce.x*.5+.5)*Xe,D=(ce.y*.5+.5)*Qe,rt=Qe/2/(Math.tan(Wn.degToRad(t.fov/2))*t.position.length()),it=z.bhRadius/z.kmPerUnit*rt,E=N.uniforms;E.tScene.value=X.texture,E.uRes.value.set(Xe,Qe),E.uCenter.value.set(ct,D),E.uDisc.value=it,E.uThetaE.value=it*1.7,E.uTaps.value=i.lens.taps,n.render(k,G)}return{scene:e,camera:t,setTier:Me,update:Ct,render:je,resize:W,pixelsPerUnit:Ke,project:st,layerAnchor:dt,get tier(){return i}}}var Hd={_about:{what:"The three stars of the first build. Every duration and temperature carries its own source and status.",added:"radius and surface_temperature of each stage were added during the first build (status to-verify); see REVIEW.md."},stars:[{id:"m1",label:"1 solar mass",mass_solar:1,like:"a star like the Sun",origin_category:"lowmass",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["pp1","pp2","pp3","ppnet"],core_temperature:{value:15e6,unit:"K",source:"textbook figure for a star like the Sun, unchecked",status:"to-verify"},duration:{value:1e10,unit:"years",source:"textbook figure for a star like the Sun, unchecked",status:"to-verify"},radius:{value:1,unit:"solar radii",source:"IAU 2015 nominal solar values (Resolution B3): 1 solar radius, effective temperature 5772 K",status:"to-verify"},surface_temperature:{value:5772,unit:"K",source:"IAU 2015 nominal solar values (Resolution B3): 1 solar radius, effective temperature 5772 K",status:"to-verify"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:1e8,unit:"K",source:"textbook figure for a star like the Sun, unchecked",status:"to-verify"},duration:{value:1e8,unit:"years",source:"textbook figure for a star like the Sun, unchecked",status:"to-verify"},note:"The star never gets hot enough to burn carbon.",radius:{value:10,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:4700,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.6,unit:"solar masses",source:"typical textbook figure, unchecked",status:"to-verify"},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m15",label:"15 solar masses",mass_solar:15,like:"a blue giant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:35e6,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:11e6,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:6,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3e4,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:18e7,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:2e6,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:500,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:4e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:83e7,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:2e3,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3600,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:16e8,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:.7,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3600,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:19e8,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:2.6,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3600,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:33e8,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:18,unit:"days",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3600,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"typical textbook figure, unchecked",status:"to-verify"},status:"to-verify",source:"Standard textbook outcome for this mass; reviewer to confirm"}},{id:"m25",label:"25 solar masses",mass_solar:25,like:"a blue supergiant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (5 keV)",status:"sourced"},duration:{value:7e6,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:8,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:37e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (20 keV)",status:"sourced"},duration:{value:5e5,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3800,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (80 keV)",status:"sourced"},duration:{value:600,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (150 keV)",status:"sourced"},duration:{value:1,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (200 keV)",status:"sourced"},duration:{value:6,unit:"months",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (350 keV)",status:"sourced"},duration:{value:1,unit:"days",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}}],ending:{event:"core-collapse supernova",remnant:"black hole",remnant_mass:{value:5,unit:"solar masses",source:"placeholder; the reviewer sets this",status:"draft"},status:"draft",source:"Whether a star of 25 solar masses leaves a black hole depends on the model. Reviewer to rule, or to pick a different starting mass for the black hole case."}}]};var Tl={_about:{what:"Every nuclear equation the tool shows. Terms with 's' are nuclides (symbol, mass number A, atomic number Z, coefficient n); terms with 'p' are particles. 'blank' names the term and the part hidden for the student in the nuclear-equation modes.",particles:{positron:{A:0,Z:1},electron:{A:0,Z:-1},neutrino:{A:0,Z:0},antineutrino:{A:0,Z:0},gamma:{A:0,Z:0}}},reactions:[{id:"pp1",stage:"hydrogen-pp",kind:"fusion",label:"Two protons fuse; one becomes a neutron by positron emission",lhs:[{s:"H",A:1,Z:1,n:2}],rhs:[{s:"H",A:2,Z:1,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:1.442,q_kJ_per_mol:1392e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"pp2",stage:"hydrogen-pp",kind:"fusion",label:"Deuterium captures a proton",lhs:[{s:"H",A:2,Z:1,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"He",A:3,Z:2,n:1},{p:"gamma",n:1}],q_MeV:5.493,q_kJ_per_mol:53e7,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"pp3",stage:"hydrogen-pp",kind:"fusion",label:"Two helium-3 nuclei make helium-4 and return two protons",lhs:[{s:"He",A:3,Z:2,n:2}],rhs:[{s:"He",A:4,Z:2,n:1},{s:"H",A:1,Z:1,n:2}],q_MeV:12.86,q_kJ_per_mol:1241e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"ppnet",stage:"hydrogen-pp",kind:"net",label:"Net result of hydrogen burning",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to 2 x pp1 + 2 x pp2 + pp3. The check script confirms the sum."},{id:"cno1",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-12 captures a proton",lhs:[{s:"C",A:12,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:13,Z:7,n:1},{p:"gamma",n:1}],q_MeV:1.943,q_kJ_per_mol:1875e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno2",stage:"hydrogen-cno",kind:"decay",label:"Nitrogen-13 decays by positron emission",lhs:[{s:"N",A:13,Z:7,n:1}],rhs:[{s:"C",A:13,Z:6,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.22,q_kJ_per_mol:2142e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno3",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-13 captures a proton",lhs:[{s:"C",A:13,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:14,Z:7,n:1},{p:"gamma",n:1}],q_MeV:7.551,q_kJ_per_mol:7285e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"cno4",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-14 captures a proton (the slowest step)",lhs:[{s:"N",A:14,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"O",A:15,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.297,q_kJ_per_mol:704e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno5",stage:"hydrogen-cno",kind:"decay",label:"Oxygen-15 decays by positron emission",lhs:[{s:"O",A:15,Z:8,n:1}],rhs:[{s:"N",A:15,Z:7,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.754,q_kJ_per_mol:2657e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno6",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-15 captures a proton and releases helium-4; carbon-12 is returned",lhs:[{s:"N",A:15,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.965,q_kJ_per_mol:4791e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:1,hide:"symbol"}},{id:"cnonet",stage:"hydrogen-cno",kind:"net",label:"Net result of the CNO cycle: carbon is a catalyst",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to the sum of cno1 to cno6. The check script confirms the sum."},{id:"he1",stage:"helium",kind:"fusion",label:"Two helium-4 nuclei form beryllium-8, which is unstable",lhs:[{s:"He",A:4,Z:2,n:2}],rhs:[{s:"Be",A:8,Z:4,n:1}],q_MeV:-.092,q_kJ_per_mol:-8861e3,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Slightly endothermic: beryllium-8 falls apart again unless a third helium-4 arrives first."},{id:"he2",stage:"helium",kind:"fusion",label:"Beryllium-8 captures a third helium-4",lhs:[{s:"Be",A:8,Z:4,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.367,q_kJ_per_mol:7108e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"henet",stage:"helium",kind:"net",label:"Net result: the triple-alpha process",lhs:[{s:"He",A:4,Z:2,n:3}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.275,q_kJ_per_mol:7019e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to he1 + he2."},{id:"he3",stage:"helium",kind:"fusion",label:"Carbon-12 captures helium-4",lhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.162,q_kJ_per_mol:691e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c1",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make neon-20 and helium-4",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.617,q_kJ_per_mol:4455e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c2",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make sodium-23 and a proton",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Na",A:23,Z:11,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:2.241,q_kJ_per_mol:2162e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"c3",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make magnesium-23 and a neutron",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Mg",A:23,Z:12,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:-2.598,q_kJ_per_mol:-2506e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic branch; optional in the tool."},{id:"ne1",stage:"neon",kind:"photodisintegration",label:"A gamma ray breaks neon-20 into oxygen-16 and helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{p:"gamma",n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:-4.73,q_kJ_per_mol:-4564e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Endothermic. The helium-4 released is captured by another neon-20 (ne2), and the pair together release energy."},{id:"ne2",stage:"neon",kind:"fusion",label:"Neon-20 captures helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Mg",A:24,Z:12,n:1},{p:"gamma",n:1}],q_MeV:9.317,q_kJ_per_mol:8989e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o1",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make silicon-28 and helium-4",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:9.594,q_kJ_per_mol:9257e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"o2",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make phosphorus-31 and a proton",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"P",A:31,Z:15,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:7.678,q_kJ_per_mol:7408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o3",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make sulfur-31 and a neutron",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"S",A:31,Z:16,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:1.497,q_kJ_per_mol:1445e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si1",stage:"silicon",kind:"fusion",label:"Silicon-28 captures helium-4",lhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"S",A:32,Z:16,n:1},{p:"gamma",n:1}],q_MeV:6.948,q_kJ_per_mol:6703e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Simplification: real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The ladder shows the net climb to nickel-56."},{id:"si2",stage:"silicon",kind:"fusion",label:"Sulfur-32 captures helium-4",lhs:[{s:"S",A:32,Z:16,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ar",A:36,Z:18,n:1},{p:"gamma",n:1}],q_MeV:6.641,q_kJ_per_mol:6408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si3",stage:"silicon",kind:"fusion",label:"Argon-36 captures helium-4",lhs:[{s:"Ar",A:36,Z:18,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ca",A:40,Z:20,n:1},{p:"gamma",n:1}],q_MeV:7.04,q_kJ_per_mol:6792e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si4",stage:"silicon",kind:"fusion",label:"Calcium-40 captures helium-4",lhs:[{s:"Ca",A:40,Z:20,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ti",A:44,Z:22,n:1},{p:"gamma",n:1}],q_MeV:5.127,q_kJ_per_mol:4947e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"si5",stage:"silicon",kind:"fusion",label:"Titanium-44 captures helium-4",lhs:[{s:"Ti",A:44,Z:22,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Cr",A:48,Z:24,n:1},{p:"gamma",n:1}],q_MeV:7.698,q_kJ_per_mol:7427e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si6",stage:"silicon",kind:"fusion",label:"Chromium-48 captures helium-4",lhs:[{s:"Cr",A:48,Z:24,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Fe",A:52,Z:26,n:1},{p:"gamma",n:1}],q_MeV:7.935,q_kJ_per_mol:7656e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si7",stage:"silicon",kind:"fusion",label:"Iron-52 captures helium-4",lhs:[{s:"Fe",A:52,Z:26,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ni",A:56,Z:28,n:1},{p:"gamma",n:1}],q_MeV:8,q_kJ_per_mol:7719e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"ec1",stage:"collapse",kind:"electron-capture",label:"Electrons are forced into protons, making neutrons",lhs:[{s:"H",A:1,Z:1,n:1},{p:"electron",n:1}],rhs:[{s:"n",A:1,Z:0,n:1},{p:"neutrino",n:1}],q_MeV:-.782,q_kJ_per_mol:-7549e4,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic for free protons; in the collapsing core the electrons have the energy to do it."},{id:"d1",stage:"supernova",kind:"decay",label:"Nickel-56 decays to cobalt-56 by electron capture",lhs:[{s:"Ni",A:56,Z:28,n:1},{p:"electron",n:1}],rhs:[{s:"Co",A:56,Z:27,n:1},{p:"neutrino",n:1}],q_MeV:2.133,q_kJ_per_mol:2058e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Electron capture is the main channel. The atomic-number bookkeeping is the same as for positron emission. Reviewer to decide which form the tool shows."},{id:"d2",stage:"supernova",kind:"decay",label:"Cobalt-56 decays to iron-56",lhs:[{s:"Co",A:56,Z:27,n:1},{p:"electron",n:1}],rhs:[{s:"Fe",A:56,Z:26,n:1},{p:"neutrino",n:1}],q_MeV:4.567,q_kJ_per_mol:4406e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Mostly electron capture, with a positron-emission branch."},{id:"n1",stage:"beyond-iron",kind:"neutron-capture",label:"Iron-58 captures a neutron",lhs:[{s:"Fe",A:58,Z:26,n:1},{s:"n",A:1,Z:0,n:1}],rhs:[{s:"Fe",A:59,Z:26,n:1},{p:"gamma",n:1}],q_MeV:6.581,q_kJ_per_mol:635e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"n2",stage:"beyond-iron",kind:"decay",label:"Iron-59 decays by beta emission to cobalt-59",lhs:[{s:"Fe",A:59,Z:26,n:1}],rhs:[{s:"Co",A:59,Z:27,n:1},{p:"electron",n:1},{p:"antineutrino",n:1}],q_MeV:1.565,q_kJ_per_mol:151e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}}]};var Gd={_about:{what:"Atomic masses in unified atomic mass units (u). Atomic, not nuclear: electrons are included.",source:"periodictable Python package v2.1.0 (NIST isotope mass data)",status:"sourced",u_to_MeV:931.49410242},"H-1":{symbol:"H",A:1,Z:1,mass_u:1.0078250319},"H-2":{symbol:"H",A:2,Z:1,mass_u:2.01410177784},"He-3":{symbol:"He",A:3,Z:2,mass_u:3.01602932197},"He-4":{symbol:"He",A:4,Z:2,mass_u:4.00260325413},"Be-8":{symbol:"Be",A:8,Z:4,mass_u:8.0053051},"C-12":{symbol:"C",A:12,Z:6,mass_u:12},"C-13":{symbol:"C",A:13,Z:6,mass_u:13.00335483534},"N-13":{symbol:"N",A:13,Z:7,mass_u:13.00573861},"N-14":{symbol:"N",A:14,Z:7,mass_u:14.00307400425},"N-15":{symbol:"N",A:15,Z:7,mass_u:15.0001088983},"O-15":{symbol:"O",A:15,Z:8,mass_u:15.0030656},"O-16":{symbol:"O",A:16,Z:8,mass_u:15.9949146193},"Ne-20":{symbol:"Ne",A:20,Z:10,mass_u:19.9924401753},"Na-23":{symbol:"Na",A:23,Z:11,mass_u:22.989769282},"Mg-23":{symbol:"Mg",A:23,Z:12,mass_u:22.99412377},"Mg-24":{symbol:"Mg",A:24,Z:12,mass_u:23.985041689},"Si-28":{symbol:"Si",A:28,Z:14,mass_u:27.9769265344},"P-31":{symbol:"P",A:31,Z:15,mass_u:30.9737619977},"S-31":{symbol:"S",A:31,Z:16,mass_u:30.979557},"S-32":{symbol:"S",A:32,Z:16,mass_u:31.9720711735},"Ar-36":{symbol:"Ar",A:36,Z:18,mass_u:35.967545106},"Ca-40":{symbol:"Ca",A:40,Z:20,mass_u:39.962590851},"Ti-44":{symbol:"Ti",A:44,Z:22,mass_u:43.9596899},"Cr-48":{symbol:"Cr",A:48,Z:24,mass_u:47.954029},"Fe-52":{symbol:"Fe",A:52,Z:26,mass_u:51.94811336},"Ni-56":{symbol:"Ni",A:56,Z:28,mass_u:55.9421278},"Co-56":{symbol:"Co",A:56,Z:27,mass_u:55.939838},"Fe-56":{symbol:"Fe",A:56,Z:26,mass_u:55.93493554},"Fe-58":{symbol:"Fe",A:58,Z:26,mass_u:57.9332736},"Fe-59":{symbol:"Fe",A:59,Z:26,mass_u:58.9348735},"Co-59":{symbol:"Co",A:59,Z:27,mass_u:58.9331935},n:{symbol:"n",A:1,Z:0,mass_u:1.00866491606}};var cu={constants:{speed_of_light:{value:299792458,unit:"m/s",source:"SI definition (exact)",status:"sourced"},gravitational_constant:{value:66743e-15,unit:"m^3 kg^-1 s^-2",source:"CODATA 2018",status:"to-verify"},solar_mass:{value:198847e25,unit:"kg",source:"IAU nominal value GM_sun divided by CODATA 2018 G",status:"to-verify"},solar_radius:{value:695700,unit:"km",source:"IAU 2015 nominal solar radius",status:"to-verify"},earth_radius:{value:6371,unit:"km",source:"mean Earth radius, textbook value",status:"to-verify"},avogadro:{value:602214076e15,unit:"1/mol",source:"SI definition (exact)",status:"sourced"},MeV_to_J:{value:1602176634e-22,unit:"J/MeV",source:"SI definition (exact)",status:"sourced"},u_to_MeV:{value:931.49410242,unit:"MeV/u",source:"CODATA 2018",status:"to-verify"},keV_to_K:{value:116e5,unit:"K/keV",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},wien_constant:{value:.002897771955,unit:"m K",source:"CODATA 2018 (exact from SI constants)",status:"to-verify"},hydrogen_fusion_energy:{value:26.73,unit:"MeV per helium-4 nucleus formed",source:"University of Maryland ASTR 406 lecture 6; the check script recomputes it from masses",status:"sourced"},hydrogen_fusion_per_mol_he:{value:2579e6,unit:"kJ/mol of helium-4 formed",source:"calculated from 26.73 MeV",status:"calculated"},hydrogen_fusion_per_g_h:{value:6397e5,unit:"kJ/g of hydrogen fused",source:"calculated from 26.73 MeV and 1.00794 g/mol",status:"calculated"},h2_combustion_molar:{value:285.8,unit:"kJ/mol of H2 burned to liquid water",source:"textbook value, not re-sourced",status:"to-verify"},h2_combustion_per_g:{value:141.8,unit:"kJ/g of hydrogen burned",source:"calculated from 285.8 kJ/mol",status:"calculated"},fusion_to_combustion_ratio:{value:451e4,unit:"times (per gram of hydrogen)",source:"calculated",status:"calculated"},ni56_half_life:{value:6.1,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},co56_half_life:{value:77,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},low_high_mass_boundary:{value:8,unit:"solar masses (starting mass)",source:"NASA, The Lives, Times, and Deaths of Stars",status:"sourced"},chandrasekhar_limit:{value:1.44,unit:"solar masses",source:"Britannica, Chandrasekhar limit",status:"sourced"},neutron_star_max_core:{value:[2,3],unit:"solar masses (range)",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"The page says a remnant core below two to three solar masses stays a neutron star."},horizon_radius_per_solar_mass:{value:2.953,unit:"km per solar mass",source:"calculated from r_s = 2GM/c^2",status:"calculated"},white_dwarf_radius:{value:7e3,unit:"km",source:"about Earth-size (NASA describes it as roughly Earth-sized); the number itself is unchecked",status:"to-verify"},neutron_star_radius:{value:12,unit:"km",source:"typical textbook figure, unchecked",status:"to-verify"},tidal_example:{value:[2061e5,2061e-9],unit:"m/s^2 across a 2 m object at the horizon, for 10 and 1e8 solar masses",source:"Newtonian estimate 2GML/r^3, calculated",status:"calculated"},planck_constant:{value:662607015e-42,unit:"J s",source:"SI definition (exact); added during the build",status:"to-verify"},boltzmann_constant:{value:1380649e-29,unit:"J/K",source:"SI definition (exact); added during the build",status:"to-verify"},hydrogen_molar_mass:{value:1.00794,unit:"g/mol",source:"standard atomic weight of hydrogen as printed in general chemistry textbooks (the value tools/check.py uses); added during the build",status:"to-verify"},h2_molar_mass:{value:2.01588,unit:"g/mol",source:"calculated as 2 x hydrogen_molar_mass; added during the build",status:"to-verify"},days_per_year:{value:365.25,unit:"days per year",source:"Julian year (IAU definition); added during the build",status:"to-verify"},days_per_month:{value:30.4375,unit:"days per month",source:"one twelfth of a Julian year; added during the build",status:"to-verify"},visible_range:{value:[380,750],unit:"nm (range)",source:"range of visible light as printed in general chemistry textbooks; added during the build",status:"to-verify"},display_rgb_wavelengths:{value:[610,550,465],unit:"nm (red, green, blue)",source:"rendering choice made during the build: the star's on-screen color is its blackbody brightness at these three wavelengths. Not a measurement.",status:"draft"}},spectral_lines:{_about:{value:null,unit:"nm",source:"Air wavelengths as printed in general chemistry textbooks; unchecked against NIST. One field per line, so vacuum values can be swapped in.",status:"to-verify"},lines:[{element:"H",name:"H-alpha",nm:656.3},{element:"H",name:"H-beta",nm:486.1},{element:"H",name:"H-gamma",nm:434},{element:"H",name:"H-delta",nm:410.2},{element:"Na",name:"Na D2",nm:589},{element:"Na",name:"Na D1",nm:589.6},{element:"Ca",name:"Ca II K",nm:393.4},{element:"Ca",name:"Ca II H",nm:396.8},{element:"Mg",name:"Mg b",nm:518.4}]}};var Wd={elements:[{Z:1,symbol:"H",name:"Hydrogen"},{Z:2,symbol:"He",name:"Helium"},{Z:3,symbol:"Li",name:"Lithium"},{Z:4,symbol:"Be",name:"Beryllium"},{Z:5,symbol:"B",name:"Boron"},{Z:6,symbol:"C",name:"Carbon"},{Z:7,symbol:"N",name:"Nitrogen"},{Z:8,symbol:"O",name:"Oxygen"},{Z:9,symbol:"F",name:"Fluorine"},{Z:10,symbol:"Ne",name:"Neon"},{Z:11,symbol:"Na",name:"Sodium"},{Z:12,symbol:"Mg",name:"Magnesium"},{Z:13,symbol:"Al",name:"Aluminum"},{Z:14,symbol:"Si",name:"Silicon"},{Z:15,symbol:"P",name:"Phosphorus"},{Z:16,symbol:"S",name:"Sulfur"},{Z:17,symbol:"Cl",name:"Chlorine"},{Z:18,symbol:"Ar",name:"Argon"},{Z:19,symbol:"K",name:"Potassium"},{Z:20,symbol:"Ca",name:"Calcium"},{Z:21,symbol:"Sc",name:"Scandium"},{Z:22,symbol:"Ti",name:"Titanium"},{Z:23,symbol:"V",name:"Vanadium"},{Z:24,symbol:"Cr",name:"Chromium"},{Z:25,symbol:"Mn",name:"Manganese"},{Z:26,symbol:"Fe",name:"Iron"},{Z:27,symbol:"Co",name:"Cobalt"},{Z:28,symbol:"Ni",name:"Nickel"},{Z:29,symbol:"Cu",name:"Copper"},{Z:30,symbol:"Zn",name:"Zinc"},{Z:31,symbol:"Ga",name:"Gallium"},{Z:32,symbol:"Ge",name:"Germanium"},{Z:33,symbol:"As",name:"Arsenic"},{Z:34,symbol:"Se",name:"Selenium"},{Z:35,symbol:"Br",name:"Bromine"},{Z:36,symbol:"Kr",name:"Krypton"},{Z:37,symbol:"Rb",name:"Rubidium"},{Z:38,symbol:"Sr",name:"Strontium"},{Z:39,symbol:"Y",name:"Yttrium"},{Z:40,symbol:"Zr",name:"Zirconium"},{Z:41,symbol:"Nb",name:"Niobium"},{Z:42,symbol:"Mo",name:"Molybdenum"},{Z:43,symbol:"Tc",name:"Technetium"},{Z:44,symbol:"Ru",name:"Ruthenium"},{Z:45,symbol:"Rh",name:"Rhodium"},{Z:46,symbol:"Pd",name:"Palladium"},{Z:47,symbol:"Ag",name:"Silver"},{Z:48,symbol:"Cd",name:"Cadmium"},{Z:49,symbol:"In",name:"Indium"},{Z:50,symbol:"Sn",name:"Tin"},{Z:51,symbol:"Sb",name:"Antimony"},{Z:52,symbol:"Te",name:"Tellurium"},{Z:53,symbol:"I",name:"Iodine"},{Z:54,symbol:"Xe",name:"Xenon"},{Z:55,symbol:"Cs",name:"Cesium"},{Z:56,symbol:"Ba",name:"Barium"},{Z:57,symbol:"La",name:"Lanthanum"},{Z:58,symbol:"Ce",name:"Cerium"},{Z:59,symbol:"Pr",name:"Praseodymium"},{Z:60,symbol:"Nd",name:"Neodymium"},{Z:61,symbol:"Pm",name:"Promethium"},{Z:62,symbol:"Sm",name:"Samarium"},{Z:63,symbol:"Eu",name:"Europium"},{Z:64,symbol:"Gd",name:"Gadolinium"},{Z:65,symbol:"Tb",name:"Terbium"},{Z:66,symbol:"Dy",name:"Dysprosium"},{Z:67,symbol:"Ho",name:"Holmium"},{Z:68,symbol:"Er",name:"Erbium"},{Z:69,symbol:"Tm",name:"Thulium"},{Z:70,symbol:"Yb",name:"Ytterbium"},{Z:71,symbol:"Lu",name:"Lutetium"},{Z:72,symbol:"Hf",name:"Hafnium"},{Z:73,symbol:"Ta",name:"Tantalum"},{Z:74,symbol:"W",name:"Tungsten"},{Z:75,symbol:"Re",name:"Rhenium"},{Z:76,symbol:"Os",name:"Osmium"},{Z:77,symbol:"Ir",name:"Iridium"},{Z:78,symbol:"Pt",name:"Platinum"},{Z:79,symbol:"Au",name:"Gold"},{Z:80,symbol:"Hg",name:"Mercury"},{Z:81,symbol:"Tl",name:"Thallium"},{Z:82,symbol:"Pb",name:"Lead"},{Z:83,symbol:"Bi",name:"Bismuth"},{Z:84,symbol:"Po",name:"Polonium"},{Z:85,symbol:"At",name:"Astatine"},{Z:86,symbol:"Rn",name:"Radon"},{Z:87,symbol:"Fr",name:"Francium"},{Z:88,symbol:"Ra",name:"Radium"},{Z:89,symbol:"Ac",name:"Actinium"},{Z:90,symbol:"Th",name:"Thorium"},{Z:91,symbol:"Pa",name:"Protactinium"},{Z:92,symbol:"U",name:"Uranium"},{Z:93,symbol:"Np",name:"Neptunium"},{Z:94,symbol:"Pu",name:"Plutonium"},{Z:95,symbol:"Am",name:"Americium"},{Z:96,symbol:"Cm",name:"Curium"},{Z:97,symbol:"Bk",name:"Berkelium"},{Z:98,symbol:"Cf",name:"Californium"},{Z:99,symbol:"Es",name:"Einsteinium"},{Z:100,symbol:"Fm",name:"Fermium"},{Z:101,symbol:"Md",name:"Mendelevium"},{Z:102,symbol:"No",name:"Nobelium"},{Z:103,symbol:"Lr",name:"Lawrencium"},{Z:104,symbol:"Rf",name:"Rutherfordium"},{Z:105,symbol:"Db",name:"Dubnium"},{Z:106,symbol:"Sg",name:"Seaborgium"},{Z:107,symbol:"Bh",name:"Bohrium"},{Z:108,symbol:"Hs",name:"Hassium"},{Z:109,symbol:"Mt",name:"Meitnerium"},{Z:110,symbol:"Ds",name:"Darmstadtium"},{Z:111,symbol:"Rg",name:"Roentgenium"},{Z:112,symbol:"Cn",name:"Copernicium"},{Z:113,symbol:"Nh",name:"Nihonium"},{Z:114,symbol:"Fl",name:"Flerovium"},{Z:115,symbol:"Mc",name:"Moscovium"},{Z:116,symbol:"Lv",name:"Livermorium"},{Z:117,symbol:"Ts",name:"Tennessine"},{Z:118,symbol:"Og",name:"Oganesson"}]};var $d={_about:{status:"draft",what:"Main cosmic source or sources of each element, most important first.",source:"Draft assignment written from memory of Jennifer Johnson's Origin of the Elements chart. It has NOT been transcribed from the chart. Replace it with a checked transcription before any student sees the tool.",license:"CC BY-SA 4.0 (this folder only); see LICENSE and CREDITS.md here."},categories:{bigbang:"Big Bang fusion",cosmicray:"Cosmic ray fission",lowmass:"Dying low-mass stars",massive:"Exploding massive stars",whitedwarf:"Exploding white dwarfs",merger:"Merging neutron stars",none:"No stable isotopes (made by radioactive decay or in the laboratory)"},elements:[{Z:1,symbol:"H",sources:["bigbang"]},{Z:2,symbol:"He",sources:["bigbang","lowmass"]},{Z:3,symbol:"Li",sources:["lowmass","bigbang","cosmicray"]},{Z:4,symbol:"Be",sources:["cosmicray"]},{Z:5,symbol:"B",sources:["cosmicray"]},{Z:6,symbol:"C",sources:["lowmass","massive"]},{Z:7,symbol:"N",sources:["lowmass"]},{Z:8,symbol:"O",sources:["massive"]},{Z:9,symbol:"F",sources:["massive","lowmass"]},{Z:10,symbol:"Ne",sources:["massive"]},{Z:11,symbol:"Na",sources:["massive"]},{Z:12,symbol:"Mg",sources:["massive"]},{Z:13,symbol:"Al",sources:["massive"]},{Z:14,symbol:"Si",sources:["massive","whitedwarf"]},{Z:15,symbol:"P",sources:["massive"]},{Z:16,symbol:"S",sources:["massive","whitedwarf"]},{Z:17,symbol:"Cl",sources:["massive"]},{Z:18,symbol:"Ar",sources:["massive","whitedwarf"]},{Z:19,symbol:"K",sources:["massive"]},{Z:20,symbol:"Ca",sources:["massive","whitedwarf"]},{Z:21,symbol:"Sc",sources:["massive"]},{Z:22,symbol:"Ti",sources:["massive","whitedwarf"]},{Z:23,symbol:"V",sources:["whitedwarf","massive"]},{Z:24,symbol:"Cr",sources:["whitedwarf","massive"]},{Z:25,symbol:"Mn",sources:["whitedwarf","massive"]},{Z:26,symbol:"Fe",sources:["whitedwarf","massive"]},{Z:27,symbol:"Co",sources:["massive","whitedwarf"]},{Z:28,symbol:"Ni",sources:["whitedwarf","massive"]},{Z:29,symbol:"Cu",sources:["massive"]},{Z:30,symbol:"Zn",sources:["massive"]},{Z:31,symbol:"Ga",sources:["massive","lowmass"]},{Z:32,symbol:"Ge",sources:["massive","lowmass"]},{Z:33,symbol:"As",sources:["massive","merger"]},{Z:34,symbol:"Se",sources:["massive","merger"]},{Z:35,symbol:"Br",sources:["merger","massive"]},{Z:36,symbol:"Kr",sources:["massive","lowmass"]},{Z:37,symbol:"Rb",sources:["merger","lowmass"]},{Z:38,symbol:"Sr",sources:["lowmass"]},{Z:39,symbol:"Y",sources:["lowmass"]},{Z:40,symbol:"Zr",sources:["lowmass"]},{Z:41,symbol:"Nb",sources:["lowmass","merger"]},{Z:42,symbol:"Mo",sources:["lowmass","merger"]},{Z:43,symbol:"Tc",sources:["none"]},{Z:44,symbol:"Ru",sources:["merger","lowmass"]},{Z:45,symbol:"Rh",sources:["merger"]},{Z:46,symbol:"Pd",sources:["merger","lowmass"]},{Z:47,symbol:"Ag",sources:["merger"]},{Z:48,symbol:"Cd",sources:["lowmass","merger"]},{Z:49,symbol:"In",sources:["merger","lowmass"]},{Z:50,symbol:"Sn",sources:["lowmass","merger"]},{Z:51,symbol:"Sb",sources:["merger"]},{Z:52,symbol:"Te",sources:["merger"]},{Z:53,symbol:"I",sources:["merger"]},{Z:54,symbol:"Xe",sources:["merger"]},{Z:55,symbol:"Cs",sources:["merger"]},{Z:56,symbol:"Ba",sources:["lowmass"]},{Z:57,symbol:"La",sources:["lowmass"]},{Z:58,symbol:"Ce",sources:["lowmass"]},{Z:59,symbol:"Pr",sources:["lowmass","merger"]},{Z:60,symbol:"Nd",sources:["lowmass","merger"]},{Z:61,symbol:"Pm",sources:["none"]},{Z:62,symbol:"Sm",sources:["merger","lowmass"]},{Z:63,symbol:"Eu",sources:["merger"]},{Z:64,symbol:"Gd",sources:["merger"]},{Z:65,symbol:"Tb",sources:["merger"]},{Z:66,symbol:"Dy",sources:["merger"]},{Z:67,symbol:"Ho",sources:["merger"]},{Z:68,symbol:"Er",sources:["merger"]},{Z:69,symbol:"Tm",sources:["merger"]},{Z:70,symbol:"Yb",sources:["merger","lowmass"]},{Z:71,symbol:"Lu",sources:["merger"]},{Z:72,symbol:"Hf",sources:["lowmass","merger"]},{Z:73,symbol:"Ta",sources:["merger","lowmass"]},{Z:74,symbol:"W",sources:["lowmass","merger"]},{Z:75,symbol:"Re",sources:["merger"]},{Z:76,symbol:"Os",sources:["merger"]},{Z:77,symbol:"Ir",sources:["merger"]},{Z:78,symbol:"Pt",sources:["merger"]},{Z:79,symbol:"Au",sources:["merger"]},{Z:80,symbol:"Hg",sources:["lowmass","merger"]},{Z:81,symbol:"Tl",sources:["lowmass"]},{Z:82,symbol:"Pb",sources:["lowmass"]},{Z:83,symbol:"Bi",sources:["merger"]},{Z:84,symbol:"Po",sources:["none"]},{Z:85,symbol:"At",sources:["none"]},{Z:86,symbol:"Rn",sources:["none"]},{Z:87,symbol:"Fr",sources:["none"]},{Z:88,symbol:"Ra",sources:["none"]},{Z:89,symbol:"Ac",sources:["none"]},{Z:90,symbol:"Th",sources:["merger"]},{Z:91,symbol:"Pa",sources:["none"]},{Z:92,symbol:"U",sources:["merger"]},{Z:93,symbol:"Np",sources:["none"]},{Z:94,symbol:"Pu",sources:["none"]},{Z:95,symbol:"Am",sources:["none"]},{Z:96,symbol:"Cm",sources:["none"]},{Z:97,symbol:"Bk",sources:["none"]},{Z:98,symbol:"Cf",sources:["none"]},{Z:99,symbol:"Es",sources:["none"]},{Z:100,symbol:"Fm",sources:["none"]},{Z:101,symbol:"Md",sources:["none"]},{Z:102,symbol:"No",sources:["none"]},{Z:103,symbol:"Lr",sources:["none"]},{Z:104,symbol:"Rf",sources:["none"]},{Z:105,symbol:"Db",sources:["none"]},{Z:106,symbol:"Sg",sources:["none"]},{Z:107,symbol:"Bh",sources:["none"]},{Z:108,symbol:"Hs",sources:["none"]},{Z:109,symbol:"Mt",sources:["none"]},{Z:110,symbol:"Ds",sources:["none"]},{Z:111,symbol:"Rg",sources:["none"]},{Z:112,symbol:"Cn",sources:["none"]},{Z:113,symbol:"Nh",sources:["none"]},{Z:114,symbol:"Fl",sources:["none"]},{Z:115,symbol:"Mc",sources:["none"]},{Z:116,symbol:"Lv",sources:["none"]},{Z:117,symbol:"Ts",sources:["none"]},{Z:118,symbol:"Og",sources:["none"]}]};var qd={title:"Star to Black Hole",title_note:"Working title. Change it here only; nothing else in the repository spells it out.",modes:{elements:{label:"Elements",for:"Introductory chemistry: the periodic table",extra_credit_points:3,code_prefix:"BE",code_secret:"K1oE8E3vCARzFefNm9m9SadY"},nuclear:{label:"Nuclear equations",for:"Introductory chemistry: nuclear chemistry",extra_credit_points:3,code_prefix:"BN",code_secret:"A9davwtRhmTABaUvkrBLymnv"},genchem:{label:"Energy and light",for:"General Chemistry I",extra_credit_points:6,code_prefix:"BG",code_secret:"uSFXXxprJBqUgf4wgTZ7tEMj"}},extra_credit_note:"Owner's first figure is 6 points for the whole tool, possibly more later. Split here as 3 + 3 for the two introductory visits and 6 for General Chemistry I. The owner confirms or changes these numbers.",features:{completion_code:!0,code_registered:!1,code_note:"Same scheme as the owner's other games. The three prefixes and secrets are new and are not yet in the instructor's private checker; set code_registered to true once they are."},prelab_minutes:15,minutes_per_star:15,minutes_note:"minutes_per_star is an estimate written during the build for the pre-lab's 'Before you start' (about 30 equations and questions per massive star). The owner adjusts it."};var Zd={_about:{status:"draft",source:"Written during the first build from the ideas in HANDOFF.md and the other data files. Not yet read by the owner or the physics reviewer.",what:"Every sentence of science text the tool shows: captions, cards, feedback, questions, the 3D-view description and the About box. Words in braces are filled in by the tool from the other data files (a value and its unit, or a name). Formulas are TeX for KaTeX and take no tokens."},stages:{hydrogen:{name:"Hydrogen burning",short:"Hydrogen",remark:"This is by far the longest stage of the star's life."},helium:{name:"Helium burning",short:"Helium",remark:"With no hydrogen left in the core, the core shrinks and heats until helium can fuse. The outer layers swell and cool: the star becomes a giant."},carbon:{name:"Carbon burning",short:"Carbon",remark:"From here on each stage is shorter than the one before, by a wide margin."},neon:{name:"Neon burning",short:"Neon",remark:"Neon burning begins when gamma rays in the hot core break neon nuclei apart."},oxygen:{name:"Oxygen burning",short:"Oxygen",remark:"Each new fuel needs a hotter core than the one before."},silicon:{name:"Silicon burning",short:"Silicon",remark:"This is the last fusion stage. It builds the iron group, and then the core has no fuel left."}},stage_caption:"{stage}. The core, at about {core_temperature}, fuses {fuel} into {products}.",stage_duration:"This stage lasts {duration}.",endings:{nebula:{name:"The outer layers drift away",short:"Nebula",captions:[[0,"The core has run out of helium and never gets hot enough to burn carbon. The star's outer layers drift away into space as a glowing shell, a planetary nebula."],[.55,"What is left behind is the star's small, hot core."]]},whitedwarf:{name:"White dwarf",short:"White dwarf",captions:[[0,"The core that remains is a white dwarf: {remnant_mass} packed into a ball about {white_dwarf_radius} in radius."],[.5,"That is about the size of Earth, whose radius is {earth_radius}. The white dwarf no longer fuses anything; it cools slowly."]]},collapse:{name:"The core collapses",short:"Collapse",captions:[[0,"The core is now iron-group nuclei. Fusing them would absorb energy, so nothing is left to hold the core up against gravity."],[.4,"The core collapses. Electrons are forced into protons, turning them into neutrons and releasing neutrinos."]]},supernova:{name:"Supernova",short:"Supernova",captions:[[0,"The infalling layers rebound off the collapsed core and the star explodes as a supernova."],[.4,"Nickel-56 made in the explosion decays to cobalt-56 and then to iron-56. That decay keeps the expanding cloud glowing for months."]]},neutronstar:{name:"Neutron star",short:"Neutron star",captions:[[0,"Left behind is a neutron star: {remnant_mass} packed into a ball about {neutron_star_radius} in radius."],[.5,"It is made almost entirely of neutrons, the products of the electron capture in the collapsing core."]]},blackhole:{name:"Black hole",short:"Black hole",captions:[[0,"The collapsed core keeps collapsing. It becomes a black hole of {remnant_mass}: a region whose gravity is so strong that light cannot leave it."],[.5,"For a black hole that does not spin, the horizon radius is set by the mass. The black disc is an illustration: it bends the light of the stars behind it."]]},beyond:{name:"Beyond iron",short:"Beyond iron",captions:[[0,"Fusion stops at the iron group. Heavier elements are built another way: by neutron capture followed by beta decay."]]},summary:{name:"What your star made",short:"Summary",captions:[[0,"The run is over. The periodic table now shows what this star made, and what it could not."]]}},cards:{iron_limit:{title:"The iron-group limit",text:"Fusing nuclei heavier than the iron group absorbs energy instead of releasing it. The core is now made of iron-group nuclei, so it has no fuel left that releases energy, and nothing to hold it up against gravity."},iron_chart:{title:"Reaction energies by stage",text:"Each bar is one equation from this star's stages, in the order they appear. Bars above the line release energy; bars below it absorb energy. Energies are per reaction, in MeV. Energies come from atomic masses, so they include the energy released when positrons meet electrons."},pressure:{title:"Pressure against gravity",text:"Gravity pulls every layer of the star inward. The hot gas pushes outward. The ideal gas law, PV = nRT, says that for a fixed amount of gas in a fixed volume the pressure rises with the temperature: the hotter the core, the harder its gas pushes. While fusion keeps the core hot, the two balance.",after:"When a fuel runs out, the core cannot replace the energy it loses. Gravity squeezes it smaller, the squeezing heats it, and the hotter core can fuse the next fuel."},pauli:{title:"What holds up a white dwarf",text:"A white dwarf no longer fuses anything, so hot gas does not hold it up. Electrons do. The Pauli exclusion principle says no two electrons can be in the same state, so they cannot all crowd into the lowest energy states. Squeezed this close together, they resist being pushed any closer.",after:"This electron pressure can hold up a core of at most {chandrasekhar_limit}. A heavier core collapses further."},horizon:{title:"The horizon radius",text:"Nothing that crosses the horizon can come back out, not even light. For a black hole that does not spin, the horizon's radius depends only on the mass."},clock:{title:"Clocks near a black hole",text:"Seen by a distant observer, a clock close to a black hole runs slow. The plot shows the rate of such a clock against its distance, in horizon radii. Nothing in this tool is placed near the horizon; the plot is for thinking about it."},neutronstar:{title:"A neutron star",text:"The core that survives the explosion is made almost entirely of neutrons."},lightcurve:{title:"Why the supernova keeps glowing",text:"Nickel-56 decays with a half-life of {ni56_half_life} to cobalt-56, which decays with a half-life of {co56_half_life} to stable iron-56. The energy of these decays heats the expanding cloud. The curve shows the heating from both decays together, on a log scale."},beyond:{title:"How heavier elements are built",text:"A nucleus captures a neutron and becomes a heavier isotope of the same element. If that isotope is unstable, one of its neutrons can turn into a proton by beta decay: the mass number stays the same and the atomic number goes up by one, one place along the periodic table. Repeated many times, this builds elements such as gold."},endothermic:"This step absorbs energy: the products have more mass than the nuclei that went in. The heat of the core drives it.",net:"A net equation adds up the steps above it. It has no blank: read it and check that it balances.",elements_note:"Count the protons and neutrons before and after."},particles:{positron:{name:"positron",plural:"positrons",symbol:"e"},electron:{name:"electron",plural:"electrons",symbol:"e",emitted_name:"beta particle",emitted_plural:"beta particles"},neutrino:{name:"neutrino",plural:"neutrinos",symbol:"\u03BD"},antineutrino:{name:"antineutrino",plural:"antineutrinos",symbol:"\u03BD\u0304"},gamma:{name:"gamma ray",plural:"gamma rays",symbol:"\u03B3"},neutron:{name:"neutron",plural:"neutrons",symbol:"n"}},conversions:{positron:"Each positron given off means a proton turned into a neutron.",electron_emitted:"The beta particle given off means a neutron turned into a proton.",electron_captured:"Each electron captured turns a proton into a neutron."},nuclear:{prompt_A:"Fill in the mass number of the missing nucleus.",prompt_Z:"Fill in the atomic number of the missing nucleus.",prompt_symbol:"Fill in the symbol of the missing nucleus.",wrong_A:"With {guess}, the mass numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal.",wrong_Z:"With {guess}, the atomic numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal. A positron counts as +1 and a beta particle as \u22121.",wrong_symbol:"{guess} is {name}, atomic number {z}. The missing nucleus has atomic number {needed}. Which element is that?",unknown_symbol:"\u201C{guess}\u201D is not an element symbol. Use the atomic number of the missing nucleus and the periodic table.",worked_A:"Mass numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing mass number is {left} \u2212 {others} = {answer}.",worked_Z:"Atomic numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing atomic number is {left} \u2212 {others} = {answer}.",worked_symbol:"The missing nucleus has atomic number {answer_z}. Element {answer_z} is {name}, symbol {answer}.",check_A:"Mass numbers",check_Z:"Atomic numbers",balanced:"balanced",not_balanced:"not balanced yet"},elements:{question_protons:"How many protons does the new {nuclide} nucleus have?",question_neutrons:"How many neutrons does the new {nuclide} nucleus have?",hint_protons:"Count the protons on the left, then take away the protons in the other products. {conversion}",hint_neutrons:"The mass number is protons plus neutrons. Subtract the protons from the mass number.",worked_protons:"Protons on the left: {left}. Protons in the other products: {others}. {conversion} So the new nucleus has {answer} protons: it is {name}, atomic number {answer}.",worked_neutrons:"{nuclide} has mass number {a} and atomic number {z}, so it has {a} \u2212 {z} = {answer} neutrons.",right_protons:"Right: {answer} protons. That is the atomic number of {name}.",right_neutrons:"Right: {a} \u2212 {z} = {answer} neutrons.",question_free_neutron:"The proton has become a neutron. How many protons does a neutron have?",worked_free_neutron:"A neutron has no charge and is not a proton: its atomic number is 0, so it has 0 protons. The captured electron's charge cancelled the proton's.",right_free_neutron:"Right: a neutron has 0 protons.",before:"Before",after:"After"},halflife:{intro:"Two questions about the decays that keep the supernova glowing.",questions:[{id:"hl1",half_life:"ni56_half_life",nuclide:"nickel-56",half_lives:2,ask:"fraction",text:"Nickel-56 has a half-life of {half_life}. What fraction of the nickel-56 made in the explosion is left after {time}?",why:"{time} is {n} half-lives. Half is left after each one, so the fraction left is (1/2) raised to the power {n}: {answer}."},{id:"hl2",half_life:"co56_half_life",nuclide:"cobalt-56",half_lives:3,ask:"time",text:"Cobalt-56 has a half-life of {half_life}. How long does it take until one eighth of the cobalt-56 is left?",why:"One eighth is (1/2) \xD7 (1/2) \xD7 (1/2): three half-lives. 3 \xD7 {half_life} = {answer}."}]},origin_prompts:{intro:"Three questions to close. Answer each from the origin coloring of the periodic table.",questions:[{id:"o1",element:"Ca",text:"Where did the calcium in your bones come from?"},{id:"o2",element:"Fe",text:"Where did the iron in your blood come from?"},{id:"o3",element:"Au",text:"Where did the gold in a ring come from?"}],right:"Right. The origin data lists these sources for {name}, main source first: {sources}.",wrong:"Not this one. Turn on the origin coloring in the periodic table and find {name}."},summary:{made:"Your star made these elements by fusion:",released:"Released or made when this star dies (the origin data lists \u201C{category}\u201D as one of their sources):",cannot:"It could not make these, which need a different source:",none_category:"Elements with no stable isotopes are left out of the lists above."},periodic:{made_at:"Made by this star in {stage}.",released_at_end:"Released or made when this star dies.",not_made:"Not made by this star.",fuel_note:"This star starts with it as fuel."},view:{star:"{stage}: the star of {mass} appears {color} and its radius is about {radius}.",cutaway:"The cutaway shows the layers inside, from the outside in: {layers}. The thickness of the layers is not to scale.",nebula:"The outer layers drift away from the star as a glowing shell. The shell is an illustration, not to scale. In the middle is the star's small, hot core.",whitedwarf:"A small white dwarf, about {white_dwarf_radius} in radius, beside an outline of Earth for size.",collapse:"The star's core is collapsing.",supernova:"A bright flash and an expanding shell of gas: the supernova. The shell is an illustration, not to scale.",neutronstar:"A tiny, very hot neutron star, about {neutron_star_radius} in radius.",blackhole:"Illustration of a black hole: a black disc whose horizon radius is about {horizon_radius}. The stars behind it appear bent around it.",summary:"The star's remnant: {remnant}.",start:"A star like the Sun, shown for decoration while the graphics are checked.",zoom_out:"Zoomed out {factor}",zoom_in:"Zoomed in {factor}",not_to_scale:"Shell thickness not to scale",illustration:"Illustration",earth_label:"Earth, for size",layer_envelope:"Outer layers, mostly hydrogen",layer_core:"{fuel} fusing in the core",layer_shell:"{fuel} shell",layer_iron:"Iron-group core: no fuel left",shell_label:"Glowing shell",sound_note:"Sound is added for effect: space carries no sound."},colors:{_note:"Words for the star's color by surface temperature, used in the text description of the view. Lower bound of each band in kelvin.",bands:[[0,"red"],[3700,"orange-red"],[4500,"orange"],[5300,"yellow"],[6e3,"yellow-white"],[7500,"white"],[1e4,"blue-white"],[25e3,"blue"]]},energy:{intro:"Fusing hydrogen into helium against burning hydrogen with oxygen, gram for gram.",fusion_step1:"Making helium from hydrogen releases {hydrogen_fusion_energy}.",fusion_step2:"Per mole of helium-4: multiply by the joules in one MeV and by Avogadro's number, then divide by 1000 J per kJ.",fusion_step3:"Per gram of hydrogen: one mole of helium-4 is made from {n} moles of hydrogen atoms.",burn_step1:"Burning hydrogen releases {h2_combustion_molar}.",burn_step2:"Per gram of hydrogen: one mole of H\u2082 has a mass of {h2_molar_mass}.",ratio:"Divide the two energies per gram.",note:"The fusion energy comes from atomic masses, so it includes the energy from positron annihilation; the energy carried off by neutrinos is not subtracted.",fusion_title:"Fusing hydrogen",burn_title:"Burning hydrogen",ratio_title:"Fusion against burning",equation_line:"Net equation",data_says:"The data file gives"},equation_energy:{title:"Energy of this step",mass_line:"Mass before \u2212 mass after",release:"This step releases energy.",absorb:"This step absorbs energy (the value is negative)."},light:{intro:"A star's color tells its surface temperature, and its dark lines tell what it is made of.",wien:"Wien's law gives the wavelength at which a glowing body is brightest. A hotter surface is brightest at a shorter wavelength, toward the blue; a cooler one toward the red.",outside_visible:"That wavelength is outside the visible range ({visible_range}). The visible light is still brightest toward the end of the spectrum nearer the peak, which tints the star's color that way.",spectrum:"Each element in the star's outer layers absorbs light at its own wavelengths, leaving dark lines. Match each line to the element that made it, using the laboratory wavelengths in the table.",spectrum_note:"The lines drawn are the ones in the data, all at the same strength. A real spectrum of this star would show them at different strengths.",right:"Right: {element} absorbs at {nm}.",wrong:"Not {element}. Compare the wavelength of the line with the table.",spectrum_colors_note:"Colors used to draw the visible spectrum, by wavelength in nm. Drawn for effect, not a color standard.",spectrum_colors:[[380,"#3a0a5e"],[420,"#4a1dd6"],[460,"#1d5cff"],[490,"#13c6e8"],[520,"#2fd84a"],[565,"#d6e81a"],[590,"#ffb21a"],[620,"#ff5a1a"],[680,"#d31010"],[750,"#4a0606"]],planck_title:"Brightness against wavelength",planck_description:"The glow of a body at {temp}, by wavelength from {from} to {to}. It is brightest at {peak}. The shaded band is visible light.",match_title:"Which element made this line?",table_title:"Laboratory wavelengths",line_prompt:"Line {n} is at {nm}. Which element made it?"},lightcurve:{x:"Days after the explosion",y:"Heating by radioactive decay (relative, log scale)",description:"Heating of the supernova cloud by the decay of nickel-56 and cobalt-56 over the first {days}. It falls quickly at first, while nickel-56 decays, then more slowly as cobalt-56 decays."},clockplot:{x:"Distance from the black hole, in horizon radii (log scale)",y:"Clock rate seen from far away",description:"Clock rate against distance. The rate is zero at the horizon, rises steeply to about 0.71 at two horizon radii and is close to 1 far away."},formulas:{q:"Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}",molar:"E_{\\text{per mol}} = Q \\times N_{A}",horizon:"r_{s} = \\dfrac{2GM}{c^{2}}",wien:"\\lambda_{\\max} = \\dfrac{b}{T}",ideal_gas:"PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}",halflife:"\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}",clock:"\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}"},about:["The stars, their stages, core temperatures and durations come from the data files. Many of these values are still marked \u201Cto verify\u201D: they are typical textbook figures waiting for a check.","The 3D view is an illustration. The star's size and color follow the radius and surface temperature in the data; the thickness of the layers in the cutaway is not to scale, and the glowing shells at the end are drawn for effect.","Reaction energies are calculated from atomic masses. Atomic masses include the electrons, so the energies include the energy released when positrons meet electrons. The energy carried off by neutrinos is not subtracted.","Real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The tool shows the net climb to nickel-56 as a ladder of helium-4 captures.","Whether a star of 25 solar masses leaves a black hole or a neutron star depends on the model. The reviewer will rule on it.","The black hole is an illustration. The bending of starlight around it is drawn simply, and nothing is placed near its horizon.","The origin of each element is draft data adapted from Jennifer Johnson's chart \u201COrigin of the Elements in the Solar System\u201D (CC BY-SA 4.0)."],tries:{right:"Right.",try_again:"Try again.",tries_left:"{n} of 3 tries used.",revealed:"Here is the worked answer. You can go on.",first:"Answer this one to go on. After three tries the worked answer is shown.",empty:"Type an answer first.",whole_number:"Type a whole number."}};var Xt=Hd.stars,cn=Object.fromEntries(Tl.reactions.map(n=>[n.id,n])),Z1=Tl.reactions,aa=Gd,me=cu.constants,oa=cu.spectral_lines,ls=Wd.elements,It=$d,bn=qd,K=Zd,Yd=Tl._about.particles,qt=Object.fromEntries(ls.map(n=>[n.symbol,n])),X1=Object.fromEntries(ls.map(n=>[n.Z,n])),cs=Object.fromEntries(It.elements.map(n=>[n.Z,n]));var ni=new Set(["to-verify","draft"]),ra=!1,Jd=n=>{ra=!!n},qi=()=>ra,Kd="\u2212",vy={"-":"\u207B",0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079"},El=n=>String(n).split("").map(e=>vy[e]||e).join(""),Zt=n=>String(n).replace(/-/g,Kd),uu=n=>n.indexOf(".")>=0?n.replace(/0+$/,"").replace(/\.$/,""):n;function We(n,e=4){if(n===0)return"0";let t=Math.abs(n),i=Math.max(0,e-1-Math.floor(Math.log10(t))),s=uu(t.toFixed(Math.min(i,10))),[r,a]=s.split(".");return s=r.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(a?"."+a:""),(n<0?Kd:"")+s}function jd(n,e=3){let t=Math.floor(Math.log10(Math.abs(n))),i=n/Math.pow(10,t),s=uu(i.toFixed(Math.max(0,e-1)));return Math.abs(parseFloat(s))>=10?{mant:uu((i/10).toFixed(Math.max(0,e-1))),exp:t+1}:{mant:s,exp:t}}function Lt(n,e=3){let{mant:t,exp:i}=jd(n,e);return`${Zt(t)} \xD7 10<sup>${Zt(i)}</sup>`}function yy(n,e=3){let{mant:t,exp:i}=jd(n,e);return`${Zt(t)} \xD7 10${El(i)}`}function $i(n,{sig:e=3,html:t=!1}={}){let i=Math.abs(n);return i!==0&&(i<.01||i>=1e12)?t?Lt(n,e):yy(n,e):i>=1e9?`${We(n/1e9,e)} billion`:i>=1e6?`${We(n/1e6,e)} million`:We(n,Math.max(e,Math.ceil(Math.log10(i+1e-9))))}function xy(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>`<sup>${Zt(t)}</sup>`).replace(/\bH2\b/g,"H<sub>2</sub>")}function by(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>El(t)).replace(/\bH2\b/g,"H\u2082")}function Al(n){if(!n)return 1;let e=Math.abs(n).toExponential(12).split("e")[0].replace(".","").replace(/0+$/,"");return Math.max(1,Math.min(12,e.length))}var Xd={"solar radii":"solar radius","solar masses":"solar mass",years:"year",months:"month",days:"day"},Qd=n=>n.value===1&&Xd[n.unit]?Xd[n.unit]:n.unit||"";function us(n,e={}){if(!n)return"";let t=by(Qd(n));if(Array.isArray(n.value)){let i=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(s=>$i(s,{sig:Al(s),...e})).join(" to ")} ${i}`.trim()}return`${$i(n.value,{sig:Al(n.value),...e})} ${t}`.trim()}function ep(n,e={}){if(!n)return"";let t=xy(Qd(n));if(Array.isArray(n.value)){let i=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(s=>$i(s,{sig:Al(s),...e,html:!0})).join(" to ")} ${i}`.trim()}return`${$i(n.value,{sig:Al(n.value),...e,html:!0})} ${t}`.trim()}var hu=[];function My(n){return hu.push(n),hu.length-1}var tp=n=>hu[n];function mt(n,e={}){if(!n)return"";let t=My(n),i=ni.has(n.status),s=i&&ra?'<span class="rv-mark" aria-hidden="true">\u2691</span>':"",r=i&&ra?` <span class="rv">${n.status}: ${ae(n.source||"")}</span>`:"";return`<button type="button" class="val" data-vref="${t}" aria-haspopup="dialog" title="About this value">${s}${ep(n,e)}</button>${r}`}var ae=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Ue(n,e={},{html:t=!1}={}){return String(n).replace(/\{([A-Za-z0-9_]+)\}/g,(i,s)=>{let r=s in e?e[s]:me[s];return r===void 0?i:r&&typeof r=="object"&&"value"in r?(ni.has(r.status)&&ra?"\u2691":"")+(t?ep(r):us(r)):String(r)})}var vi=n=>n.charAt(0).toUpperCase()+n.slice(1),Cn=n=>qt[n]?qt[n].name.toLowerCase():n;function Cl(n,{side:e="rhs"}={}){if("p"in n){let t=K.particles[n.p];return n.p==="electron"&&e==="rhs"?n.n>1?t.emitted_plural:t.emitted_name:n.n>1?t.plural:t.name}return n.s==="n"?n.n>1?K.particles.neutron.plural:K.particles.neutron.name:`${Cn(n.s)}-${n.A}`}var er=n=>"p"in n?Yd[n.p].A:n.A,tr=n=>"p"in n?Yd[n.p].Z:n.Z,Sy=n=>"s"in n&&n.s!=="n";function la(n,e){let t=n.map(i=>{let s=Cl(i,{side:e});return Sy(i)?`${i.n} ${s} ${i.n>1?"nuclei":"nucleus"}`:`${i.n} ${s}`});return t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`}function du(n){let e=0,t=0;for(let i of n)e+=er(i)*i.n,t+=tr(i)*i.n;return{a:e,z:t}}function pu(n){if("p"in n)return 0;let e=n.s==="n"?"n":`${n.s}-${n.A}`;return aa[e].mass_u*n.n}function fu(n,e){let t=me.planck_constant.value,i=me.speed_of_light.value,s=me.boltzmann_constant.value,r=n*1e-9;return 1/(Math.pow(r,5)*(Math.exp(t*i/(r*s*e))-1))}function ca(n){let e=me.display_rgb_wavelengths.value.map(i=>fu(i,n)),t=Math.max(...e);return e.map(i=>i/t)}function np(n){let e=K.colors.bands[0][1];for(let[t,i]of K.colors.bands)n>=t&&(e=i);return e}function ip(n){let e=n.unit;return/^year/.test(e)?n.value*me.days_per_year.value:/^month/.test(e)?n.value*me.days_per_month.value:(/^day/.test(e),n.value)}var gu=n=>Math.min(1,Math.max(0,n)),Vt=n=>(n=gu(n),n*n*(3-2*n)),Nt=(n,e,t)=>gu((n-e)/(t-e)),Pl=(n,e,t)=>n+(e-n)*t,Rl=(n,e,t)=>Math.exp(Pl(Math.log(n),Math.log(e),t)),ua=[1,.56,.43,.34,.27,.21,.15,.085],rp={H:[.9,.42,.12],He:[.95,.72,.18],C:[.3,.7,.3],Ne:[.85,.25,.45],O:[.25,.5,.95],Si:[.6,.38,.9],Fe:[.45,.45,.48]},wy=[.42,.2,.08],Ty=[.92,.95,1],nr=n=>({kind:"reaction",id:n,needs:!!cn[n].blank});function _u(n,e){let t=Xt.find(h=>h.id===n),i=[],s=me.solar_radius.value;t.stages.forEach((h,p)=>{let u=h.reactions.map(nr);e==="genchem"&&p===0&&u.unshift({kind:"card",id:"pressure"}),h.id==="silicon"&&u.push({kind:"card",id:"iron_limit"}),i.push({id:h.id,kind:"stage",stageIndex:p,stage:h,items:u,radiusKm:h.radius.value*s,temp:h.surface_temperature.value,name:K.stages[h.id].name,short:K.stages[h.id].short})});let r=t.ending.remnant,a=(h,p)=>({id:h,kind:h,items:p,name:K.endings[h].name,short:K.endings[h].short,ending:!0});if(r==="white dwarf")i.push(a("nebula",[])),i.push(a("whitedwarf",e==="genchem"?[{kind:"card",id:"pauli"}]:[]));else{i.push(a("collapse",[nr("ec1")]));let h=[nr("d1"),nr("d2"),{kind:"card",id:"lightcurve"}];if(e!=="elements")for(let p of K.halflife.questions)h.push({kind:"halflife",id:p.id,needs:!0});i.push(a("supernova",h)),r==="neutron star"?i.push(a("neutronstar",[{kind:"card",id:"neutronstar"}])):i.push(a("blackhole",[{kind:"card",id:"horizon"},...e==="genchem"?[{kind:"card",id:"clock"}]:[]]))}i.push(a("beyond",[{kind:"card",id:"beyond"},nr("n1"),nr("n2")]));let o=[{kind:"card",id:"summary"}];if(e==="elements")for(let h of K.origin_prompts.questions)o.push({kind:"origin",id:h.id,needs:!0});i.push(a("summary",o));for(let h of i){h.dur=h.kind==="stage"?12+1.6*h.items.length:{nebula:16,whitedwarf:13,collapse:11,supernova:16,neutronstar:13,blackhole:14,beyond:9,summary:6}[h.kind];let p=h.items.length,u=h.kind==="stage"?h.stageIndex===0?.12:.34:h.kind==="supernova"?.42:h.kind==="collapse"?.45:.3;h.items.forEach((f,_)=>{f.at=p===1?u:Pl(u,.94,_/(p-1)),f.beat=h,f.key=`${h.id}:${_}`})}let l=i.filter(h=>h.kind==="stage").pop(),c=i[0].radiusKm/1.1;for(let h of i){if(h.K0=c,h.kind==="stage"){let p=h.radiusKm/c;(p<.6||p>1.5)&&(c=h.radiusKm/1.1)}else h.kind==="whitedwarf"?c=me.white_dwarf_radius.value/.5:h.kind==="neutronstar"?c=me.neutron_star_radius.value/.5:h.kind==="blackhole"&&(c=Zi(t)/.42);h.K=c}return{star:t,mode:e,beats:i,lastStage:l}}function Zi(n){let e=n.ending.remnant_mass.value*me.solar_mass.value;return 2*me.gravitational_constant.value*e/me.speed_of_light.value**2/1e3}function sp(n,e,t){let i=n.star.stages,s=[{fuel:"H",role:"envelope",outer:1,inner:ua[1],color:wy}];for(let r=0;r<=e;r++){let a=i[r].fuel,o=r===e,l=ua[r+1];o&&(l*=t);let c=o?0:ua[r+2],h=rp[a]||[.8,.8,.8];s.push({fuel:a,role:o?"core":"shell",outer:l,inner:c,color:o?h.map(p=>Math.min(1,p*1.35)):h.map(p=>p*.75)})}return s}var mu=1e-6,ha=class{constructor(e){this.run=e,this.beat=0,this.p=0,this.playing=!1,this.speed=1,this.held=!1,this.pauseAtEquations=!0,this.cutaway=!0,this.reduceMotion=!1,this.look={yaw:0,pitch:0,zoom:1},this.onHold=null,this.onBeatChange=null,this.onEnd=null,this.out={}}get beats(){return this.run.beats}get current(){return this.run.beats[this.beat]}goto(e,t=0){e=Math.max(0,Math.min(this.beats.length-1,e));let i=e!==this.beat;this.beat=e,this.p=gu(t),this.held=!1,i&&(this.look.yaw=0,this.look.pitch=0,this.look.zoom=1),i&&this.onBeatChange&&this.onBeatChange(this.beat)}gotoItem(e){let t=this.beats.indexOf(e.beat);this.goto(t,e.at),this.playing=!1,this.held=!0}next(){return this.beat<this.beats.length-1?(this.goto(this.beat+1,0),!0):(this.p=1,this.playing=!1,!1)}prev(){this.goto(this.p<.05&&this.beat>0?this.beat-1:this.beat,0)}get itemIndex(){let e=this.current.items,t=-1;for(let i=0;i<e.length;i++)this.p>=e[i].at-mu&&(t=i);return t}get item(){let e=this.itemIndex;return e>=0?this.current.items[e]:null}get caption(){let e=this.current;if(e.kind==="stage")return null;let t=K.endings[e.kind].captions,i=t[0][1];for(let[s,r]of t)this.p>=s&&(i=r);return i}get captionPhase(){let e=this.current;if(e.kind==="stage")return this.p<.5?0:1;let t=K.endings[e.kind].captions,i=0;return t.forEach(([s],r)=>{this.p>=s&&(i=r)}),i}frame(e){let t=this.current;if(this.playing){let i=this.p;if(this.p+=e*this.speed/t.dur,this.pauseAtEquations){for(let s of t.items)if(i<s.at-mu&&this.p>=s.at-mu){this.p=s.at,this.playing=!1,this.held=!0,this.onHold&&this.onHold(s);break}}this.p>=1&&(this.p=1,this.beat<this.beats.length-1?(this.goto(this.beat+1,0),this.playing=!0):(this.playing=!1,this.onEnd&&this.onEnd()))}return this.pose()}pose(){let e=this.run,t=this.current,i=this.p,s=e.beats,r=s.filter(p=>p.kind==="stage"),a=e.lastStage,o={kmPerUnit:t.K,starVisible:!0,starRadius:0,temp:5772,rgb:null,bright:1,cut:this.cutaway?1:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,remnantPoint:!1,earth:!1,earthRadius:me.earth_radius.value,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,illustration:!1,earthLabel:!1,view:t.kind,layerLabels:!0},l=this.reduceMotion,c=l?i>=.06?1:0:Vt(Nt(i,.06,.32));if(t.K0!==t.K&&(o.kmPerUnit=Rl(t.K0,t.K,c),i<.5&&(o.zoom={factor:t.K0/t.K})),t.kind==="stage"){let p=t.stageIndex>0?r[t.stageIndex-1]:t,u=l?i>=.06?1:0:Vt(Nt(i,.02,.26));o.starRadius=Rl(p.radiusKm,t.radiusKm,u),o.temp=Rl(p.temp,t.temp,u);let f=t.stageIndex===0||l&&i>=.06?1:l?0:Vt(Nt(i,.08,.3));o.layers=sp(e,t.stageIndex,f),o.notToScale=o.cut>0}else if(t.kind==="nebula"){let p=Vt(Nt(i,.12,.85));o.starRadius=Rl(a.radiusKm,me.white_dwarf_radius.value,p),o.temp=a.temp,o.whiten=Vt(Nt(i,.3,.9)),o.cut=0,o.nebula=Pl(1,1.65,Vt(Nt(i,.05,1)))*(a.radiusKm/o.kmPerUnit),o.nebulaAlpha=Vt(Nt(i,.05,.3))*(1-.35*Vt(Nt(i,.7,1))),o.illustration=!0,i>.8&&(o.starVisible=!1,o.remnant="wd",o.remnantRadius=o.starRadius,o.remnantAlpha=1)}else if(t.kind==="whitedwarf"){o.starVisible=!1,o.cut=0,o.remnant="wd",o.remnantRadius=me.white_dwarf_radius.value,o.remnantAlpha=1,o.remnantPoint=i<.3,o.nebula=1.65*(a.radiusKm/o.kmPerUnit),o.nebulaAlpha=.65*(1-Vt(Nt(i,0,.25)));let p=Vt(Nt(i,.3,.5));o.earth=p>.01,o.earthOffset=me.white_dwarf_radius.value*2.6,o.earthLabel=p>.5}else if(t.kind==="collapse"){o.starRadius=a.radiusKm,o.temp=a.temp,o.layers=sp(e,a.stageIndex,1);let p=o.layers[o.layers.length-1];p.role="shell",p.inner=ua[7];let u=Vt(Nt(i,.04,.3)),f=Vt(Nt(i,.5,.78));o.layers.push({fuel:"Fe",role:"iron",outer:ua[7]*u*(1-.97*f),inner:0,color:rp.Fe}),o.bright=1+.6*Vt(Nt(i,.85,1)),o.notToScale=o.cut>0}else if(t.kind==="supernova"){o.starRadius=a.radiusKm,o.temp=a.temp,o.starVisible=i<.05,o.cut=0,o.flash=this.reduceMotion?.3*(1-Vt(Nt(i,0,.3))):i<.02?i/.02:1-Nt(i,.02,.16);let p=Nt(i,0,1);o.sn=(.9+.75*Math.pow(p,.6))*(a.radiusKm/o.kmPerUnit),o.snAlpha=Vt(Nt(i,0,.05))*(1-.7*Vt(Nt(i,.4,1))),o.snHeat=1-Vt(Nt(i,.05,.85)),o.glow=0,o.illustration=!0}else if(t.kind==="neutronstar"||t.kind==="blackhole")o.starVisible=!1,o.cut=0,o.glow=0,o.sn=1.65*(a.radiusKm/o.kmPerUnit),o.snAlpha=.3*(1-Vt(Nt(i,0,.12))),o.snHeat=0,t.kind==="neutronstar"?(o.remnant="ns",o.remnantRadius=me.neutron_star_radius.value,o.remnantAlpha=Vt(Nt(i,.15,.35)),o.remnantPoint=i<.3):(o.bh=i>.2,o.bhRadius=Zi(e.star),o.illustration=!0);else{let p=s.find(u=>["whitedwarf","neutronstar","blackhole"].includes(u.kind));o.starVisible=!1,o.cut=0,o.glow=0,o.view=p.kind,p.kind==="whitedwarf"?(o.remnant="wd",o.remnantRadius=me.white_dwarf_radius.value,o.remnantAlpha=1,o.earth=!0,o.earthOffset=me.white_dwarf_radius.value*2.6,o.earthLabel=!0):p.kind==="neutronstar"?(o.remnant="ns",o.remnantRadius=me.neutron_star_radius.value,o.remnantAlpha=1):(o.bh=!0,o.bhRadius=Zi(e.star),o.illustration=!0)}o.rgb=ca(o.temp);let h=Math.max(1,(o.starRadius||me.solar_radius.value)/me.solar_radius.value);return o.cellScale=22-18*Math.min(1,Math.log10(h)/3),o.whiten&&(o.rgb=o.rgb.map((p,u)=>Pl(p,Ty[u],o.whiten))),this.out=o,o}};function ap(){let n=Xt[0].stages[0],e=n.radius.value*me.solar_radius.value;return{kmPerUnit:e/1.1,starVisible:!0,starRadius:e,temp:n.surface_temperature.value,rgb:ca(n.surface_temperature.value),bright:1,cut:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,view:"start"}}var op={display:{q:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence="true">(</mo><msub><mi>m</mi><mtext>before</mtext></msub><mo>\u2212</mo><msub><mi>m</mi><mtext>after</mtext></msub><mo fence="true">)</mo></mrow><msup><mi>c</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">(</span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">before</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">after</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;">)</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span></span>',molar:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>E</mi><mtext>per\xA0mol</mtext></msub><mo>=</mo><mi>Q</mi><mo>\xD7</mo><msub><mi>N</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">E_{\\text{per mol}} = Q \\times N_{A}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">per\xA0mol</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">A</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>',horizon:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>r</mi><mi>s</mi></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac></mstyle></mrow><annotation encoding="application/x-tex">r_{s} = \\dfrac{2GM}{c^{2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',wien:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>\u03BB</mi><mi>max</mi><mo>\u2061</mo></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>b</mi><mi>T</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\lambda_{\\max} = \\dfrac{b}{T}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8444em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mtight">m</span><span class="mtight">a</span><span class="mtight">x</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">b</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',ideal_gas:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi><mspace width="1em"/><mo>\u21D2</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>n</mi><mi>R</mi><mi>T</mi></mrow><mi>V</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u21D2</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',halflife:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="false"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo fence="true">)</mo></mrow><mrow><mi>t</mi><mi mathvariant="normal">/</mi><msub><mi>t</mi><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn></mrow></msub></mrow></msup></mrow><annotation encoding="application/x-tex">\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1963em;vertical-align:-0.836em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">0</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.836em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.4779em;vertical-align:-0.35em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size1">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size1">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.1279em;"><span style="top:-3.3029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3448em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5357em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mtight"><span class="mord mtight">1/2</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.3695em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span>',clock:`<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>d</mi><mi>\u03C4</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><msqrt><mrow><mn>1</mn><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><msub><mi>r</mi><mi>s</mi></msub><mi>r</mi></mfrac></mstyle></mrow></msqrt></mrow><annotation encoding="application/x-tex">\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.1132em;">\u03C4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.8953em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5447em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.1076em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.5047em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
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
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.9442em;"><span></span></span></span></span></span></span></span></span>`}};var Rn=(n,e=!0)=>op[e?"display":"inline"][n];var da=3,nn=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i},Ay=(n,e)=>"p"in n&&e>0?`+${e}`:Zt(e);function Ey(n){return"p"in n?K.particles[n.p].symbol:n.s}function Cy(n,e,t,i){let s=er(n),r=tr(n),a=Ey(n),o=n.n>1?`<span class="coef">${n.n}</span>`:"",l=t==="A"?`<input class="blank num" id="${i}" inputmode="numeric" autocomplete="off" aria-label="Mass number of the missing nucleus">`:`<span aria-hidden="true">${s}</span>`,c=t==="Z"?`<input class="blank num" id="${i}" inputmode="numeric" autocomplete="off" aria-label="Atomic number of the missing nucleus">`:`<span aria-hidden="true">${Ay(n,r)}</span>`,h=t==="symbol"?`<input class="blank sym" id="${i}" maxlength="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Symbol of the missing nucleus">`:`<span class="s" aria-hidden="true">${a}</span>`,p;if(t){let f=["missing nucleus"];t!=="A"&&f.push(`mass number ${s}`),t!=="Z"&&f.push(`atomic number ${r}`),t!=="symbol"&&f.push(`symbol ${a}`),p=f.join(", ")}else p=`${n.n>1?n.n+" ":""}${Cl(n,{side:e})}, mass number ${s}, atomic number ${Zt(r)}`;return`<span class="term${t?" has-blank":""}">${o}<span class="nuc"${t?"":` role="img" aria-label="${ae(p)}"`}>${t?`<span class="sr-only">${ae(p)}:</span>`:""}<span class="az"${t?"":' aria-hidden="true"'}>${l}${c}</span>${t==="symbol"?h:`<span class="s"${t?"":' aria-hidden="true"'}>${a}</span>`}</span></span>`}function pa(n,e,t){let i=s=>n[s].map((r,a)=>Cy(r,s,e&&e.side===s&&e.index===a?e.hide:null,t)).join('<span class="op" role="img" aria-label="plus">+</span>');return`<div class="eq">${i("lhs")}<span class="op arrow" role="img" aria-label="yields">\u2192</span>${i("rhs")}</div>`}function lp(n,e,t){let i=(s,r)=>{let a=p=>{let u=0,f=!0;return{text:n[p].map((b,m)=>{let d=e&&e.side===p&&e.index===m&&e.hide===s,M=s==="A"?er(b):tr(b);if(d){if(t===null)return f=!1,b.n>1?`${b.n} \xD7 ?`:"?";M=t}u+=M*b.n;let C=M<0?`(${Zt(M)})`:s==="Z"&&"p"in b&&M>0?`(+${M})`:String(M);return b.n>1?`${b.n} \xD7 ${C}`:C}).join(" + "),total:f?u:null}},o=a("lhs"),l=a("rhs"),h=o.total!==null&&l.total!==null?o.total===l.total?`<span class="ok"><span class="sr-only">;</span> ${K.nuclear.balanced}</span>`:`<span class="no"><span class="sr-only">;</span> ${K.nuclear.not_balanced}</span>`:"";return`<div class="sumrow"><span class="lbl">${r}<span class="sr-only">:</span></span> <span class="vs">left</span> <span class="side">${o.text} = ${o.total===null?"?":Zt(o.total)}<span class="sr-only">;</span></span> <span class="vs">right</span> <span class="side">${l.text} = ${l.total===null?"?":Zt(l.total)}</span>${h}<span class="sr-only">.</span></div>`};return i("A",K.nuclear.check_A)+i("Z",K.nuclear.check_Z)}var cp=(n,e)=>n[e.side][e.index];function up(n){let e=n.lhs.reduce((c,h)=>c+pu(h),0),t=n.rhs.reduce((c,h)=>c+pu(h),0),i=e-t,s=i*me.u_to_MeV.value,r=s*me.MeV_to_J.value*me.avogadro.value/1e3,a={value:n.q_MeV,unit:"MeV",source:n.q_note,status:n.q_status},o={value:n.q_kJ_per_mol,unit:"kJ/mol",source:n.q_note,status:n.q_status},l=c=>c.filter(h=>!("p"in h)).map(h=>`${h.n>1?h.n+" \xD7 ":""}${Ry(h)} u`).join(" + ");return`<div class="energy">
    <div class="card-label">${K.equation_energy.title}: ${mt(a,{sig:4})} = ${mt(o,{sig:4})}</div>
    <div class="formula">${Rn("q",!1)}</div>
    <p class="live">${K.equation_energy.mass_line}: (${l(n.lhs)}) \u2212 (${l(n.rhs)}) = ${We(i,6)} u<br>
    Q = ${We(i,6)} u \xD7 ${We(me.u_to_MeV.value,9)} MeV/u = ${We(s,4)} MeV</p>
    <div class="formula">${Rn("molar",!1)}</div>
    <p class="live">${We(s,4)} MeV \xD7 ${Lt(me.MeV_to_J.value,4)} J/MeV \xD7 ${Lt(me.avogadro.value,4)} /mol \xF7 1000 J/kJ = ${Lt(r,4)} kJ/mol</p>
    <p class="note">${s<0?K.equation_energy.absorb+" "+K.cards.endothermic:K.equation_energy.release} ${ae(n.q_note)}</p>
  </div>`}function Ry(n){return aa[n.s==="n"?"n":`${n.s}-${n.A}`].mass_u}function hp(n,e,t,i){let s=cn[n.id],r=nn("div","item-body"),a=s.note?`<p class="note">${ae(s.note)}</p>`:"";return s.blank?e==="elements"?Iy(s,r,t,i,a):Py(s,r,t,i,a,e):(r.innerHTML=`${e==="elements"?`<p class="words">${vi(la(s.lhs,"lhs"))} make ${la(s.rhs,"rhs")}.</p>`:""}${pa(s,null)}<div class="check">${lp(s,null,null)}</div><p class="note">${K.cards.net}</p>${a}${e==="genchem"?up(s):""}`,t.done||(t.done=!0,i(t)),r)}function vu(){let n=nn("p","feedback");return n.setAttribute("aria-live","polite"),n}function Il(n){return n.done?"":n.tries?Ue(K.tries.tries_left,{n:n.tries}):""}function Py(n,e,t,i,s,r){let a=n.blank,o=cp(n,a),l=`blank-${n.id}`,c=a.hide==="A"?o.A:a.hide==="Z"?o.Z:o.s;e.innerHTML=`<p class="prompt" id="${l}-prompt">${K.nuclear["prompt_"+a.hide]}</p>${pa(n,a,l)}`;let h=nn("div","check");h.setAttribute("aria-live","off");let p=nn("div","answer-row"),u=nn("button","btn primary","Check");u.type="button",p.appendChild(u);let f=nn("span","tries muted small");p.appendChild(f);let _=vu();e.append(p,h,_);let b=nn("div","worked");e.appendChild(b),s&&e.insertAdjacentHTML("beforeend",s);let m=nn("div");e.appendChild(m);let d=e.querySelector("input");d.setAttribute("aria-describedby",`${l}-prompt`);let M=()=>{let T=d.value.trim().replace("\u2212","-");return/^[+-]?\d+$/.test(T)?parseInt(T,10):null},C=()=>{let T=a.hide==="symbol"?null:M();h.innerHTML=lp(n,a,T)},y=()=>{let T=n[a.side],g=R=>T.reduce((L,P,F)=>L+(F===a.index?0:(R==="A"?er(P):tr(P))*P.n),0),A=du(a.side==="rhs"?n.lhs:n.rhs);return a.hide==="A"?Ue(K.nuclear.worked_A,{left:A.a,others:g("A"),answer:o.A}):a.hide==="Z"?Ue(K.nuclear.worked_Z,{left:Zt(A.z),others:Zt(g("Z")),answer:o.Z}):Ue(K.nuclear.worked_symbol,{answer_z:o.Z,name:Cn(o.s),answer:o.s})},x=T=>{t.done=!0,t.revealed=T,d.value=String(c),d.readOnly=!0,u.disabled=!0,C(),b.innerHTML=`<p class="live">${y()}</p>`,_.innerHTML=T?`<b class="no">${K.tries.revealed}</b>`:`<b class="ok">${K.tries.right}</b>`,r==="genchem"&&(m.innerHTML=up(n)),f.textContent="",i(t)},w=()=>{if(t.done)return;let T;if(a.hide==="symbol"){let g=d.value.trim();if(!g){_.textContent=K.tries.empty;return}if(T=g.charAt(0).toUpperCase()+g.slice(1).toLowerCase(),T===c)return x(!1);t.tries++;let A=qt[T];_.textContent=(A?Ue(K.nuclear.wrong_symbol,{guess:T,name:A.name,z:A.Z,needed:o.Z}):Ue(K.nuclear.unknown_symbol,{guess:g}))+" "+K.tries.try_again}else{if(T=M(),d.value.trim()===""){_.textContent=K.tries.empty;return}if(T===null){_.textContent=K.tries.whole_number;return}if(T===c)return x(!1);t.tries++;let g=a.hide,A=du(a.side==="rhs"?n.lhs:n.rhs),R=n[a.side].reduce((P,F,I)=>P+(I===a.index?T*F.n:(g==="A"?er(F):tr(F))*F.n),0),L={guess:Zt(T),left:Zt(g==="A"?A.a:A.z),right:Zt(R)};a.side==="lhs"&&([L.left,L.right]=[L.right,L.left]),_.textContent=Ue(K.nuclear["wrong_"+g],L)+" "+K.tries.try_again}if(t.tries>=da)return x(!0);f.textContent=Il(t),i(t),d.select()};return u.addEventListener("click",w),d.addEventListener("keydown",T=>{T.key==="Enter"&&(T.preventDefault(),w())}),d.addEventListener("input",C),C(),f.textContent=Il(t),t.done&&x(t.revealed),e}function Iy(n,e,t,i,s){let r=n.blank,a=cp(n,r),o=P=>P.filter(F=>"s"in F),l=P=>o(P).map(F=>({n:F.n,z:F.Z,nn:F.A-F.Z})),c=(P,F)=>{let I=P.map(J=>J.n>1?`${J.n} \xD7 ${J[F]}`:`${J[F]}`),B=P.reduce((J,X)=>J+X.n*X[F],0);return`${I.join(" + ")} = ${B}`},h=l(n.lhs),p=a.s==="n",u=p?"free":r.hide==="A"?"neutrons":"protons",f=Cl(a),_=u==="neutrons"?a.A-a.Z:a.Z,b=`count-${n.id}`,m=p?K.elements.question_free_neutron:Ue(K.elements["question_"+u],{nuclide:f});e.innerHTML=`<p class="words">${vi(la(n.lhs,"lhs"))} make ${la(n.rhs,"rhs")}.</p>
    <div class="counts"><div class="count-head">${K.elements.before}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(h,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(h,"nn")} neutrons</span></div></div>
    <p class="prompt"><label for="${b}">${m}</label></p>`;let d=nn("div","answer-row");d.innerHTML=`<input class="blank num wide" id="${b}" inputmode="numeric" autocomplete="off"><span class="unit">${u==="neutrons"?"neutrons":"protons"}</span>`;let M=nn("button","btn primary","Check");M.type="button",d.appendChild(M);let C=nn("span","tries muted small");d.appendChild(C);let y=vu(),x=nn("div","worked");e.append(d,y,x),s&&e.insertAdjacentHTML("beforeend",s);let w=d.querySelector("input"),T=()=>{let P=[];for(let F of n.rhs)F.p==="positron"&&P.push(K.conversions.positron);for(let F of n.rhs)F.p==="electron"&&P.push(K.conversions.electron_emitted);for(let F of n.lhs)F.p==="electron"&&P.push(K.conversions.electron_captured);return[...new Set(P)].join(" ")},g=()=>{if(u==="free")return K.elements.worked_free_neutron;if(u==="neutrons")return Ue(K.elements.worked_neutrons,{nuclide:vi(f),a:a.A,z:a.Z,answer:_});let P=h.reduce((I,B)=>I+B.n*B.z,0),F=n.rhs.reduce((I,B,J)=>I+(J===r.index||!("s"in B)?0:B.n*B.Z),0);return Ue(K.elements.worked_protons,{left:P,others:F,conversion:T(),answer:_,name:Cn(a.s)})},A=()=>{let P=l(n.rhs);return`<div class="counts"><div class="count-head">${K.elements.after}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(P,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(P,"nn")} neutrons</span></div></div>${pa(n,null)}`},R=P=>{t.done=!0,t.revealed=P,w.value=String(_),w.readOnly=!0,M.disabled=!0;let F=u==="free"?K.elements.right_free_neutron:u==="neutrons"?Ue(K.elements.right_neutrons,{a:a.A,z:a.Z,answer:_}):Ue(K.elements.right_protons,{answer:_,name:Cn(a.s)});y.innerHTML=P?`<b class="no">${K.tries.revealed}</b>`:`<b class="ok">${F}</b>`,x.innerHTML=`${P?`<p class="live">${g()}</p>`:""}${A()}`,C.textContent="",i(t)},L=()=>{if(t.done)return;let P=w.value.trim();if(!P){y.textContent=K.tries.empty;return}if(!/^\d+$/.test(P)){y.textContent=K.tries.whole_number;return}if(parseInt(P,10)===_)return R(!1);t.tries++;let I=u==="neutrons"?K.elements.hint_neutrons:Ue(K.elements.hint_protons,{conversion:T()});if(y.textContent=`${K.tries.try_again} ${u==="free"?"":I}`.trim(),t.tries>=da)return R(!0);C.textContent=Il(t),i(t),w.select()};return M.addEventListener("click",L),w.addEventListener("keydown",P=>{P.key==="Enter"&&(P.preventDefault(),L())}),C.textContent=Il(t),t.done&&R(t.revealed),e}function yu({prompt:n,options:e,why:t,wrong:i},s,r){let a=nn("div","item-body"),o=`q-${Math.random().toString(36).slice(2,8)}`;a.innerHTML=`<p class="prompt" id="${o}">${n}</p>`;let l=nn("div","options");l.setAttribute("role","group"),l.setAttribute("aria-labelledby",o);let c=vu(),h=nn("p","tries muted small");s.order=s.order||e.map((f,_)=>_).sort(()=>Math.random()-.5);let p=s.order.map(f=>{let _=e[f],b=nn("button","opt",_.html);return b.type="button",b.setAttribute("aria-pressed","false"),b._right=!!_.right,b.addEventListener("click",()=>{if(!s.done){if(_.right)return u(!1,b);if(s.tries++,b.disabled=!0,b.dataset.state="wrong",b.setAttribute("aria-pressed","true"),s.wrongs=[...s.wrongs||[],f],c.innerHTML=`<b class="no">${typeof i=="function"?i(_):i}</b> ${K.tries.try_again}`,s.tries>=da)return u(!0);h.textContent=Ue(K.tries.tries_left,{n:s.tries}),r(s)}}),l.appendChild(b),{btn:b,o:_,i:f}});function u(f,_){s.done=!0,s.revealed=f;for(let b of p)b.btn.disabled=!0,b.o.right&&(b.btn.dataset.state="right",b.btn.setAttribute("aria-pressed",_?"true":"false"));c.innerHTML=`${f?`<b class="no">${K.tries.revealed}</b>`:`<b class="ok">${K.tries.right}</b>`} ${t}`,h.textContent="",r(s)}if(a.append(l,c,h),s.wrongs)for(let f of p)s.wrongs.includes(f.i)&&(f.btn.disabled=!0,f.btn.dataset.state="wrong");return s.done?u(s.revealed,null):s.tries&&(h.textContent=Ue(K.tries.tries_left,{n:s.tries})),a}var ir={bigbang:{letter:"B",color:"#74a3e8",pattern:"none"},cosmicray:{letter:"R",color:"#c9a227",pattern:"dots"},lowmass:{letter:"L",color:"#e48d55",pattern:"diag"},massive:{letter:"M",color:"#e8879d",pattern:"cross"},whitedwarf:{letter:"W",color:"#8fc9e8",pattern:"vert"},merger:{letter:"N",color:"#b19ae6",pattern:"rdiag"},none:{letter:"X",color:"#9ea7ae",pattern:"horiz"}};function dp(n){return n===1?[1,1]:n===2?[1,18]:n<=10?[2,n<=4?n-2:n+8]:n<=18?[3,n<=12?n-10:n]:n<=36?[4,n-18]:n<=54?[5,n-36]:n<=86?n>=57&&n<=71?[9,n-54]:[6,n<57?n-54:n-68]:n>=89&&n<=103?[10,n-86]:[7,n<89?n-86:n-100]}function pp(n,{onSelect:e}={}){let t=ni.has(It._about.status);n.innerHTML=`
    <div class="pt-head">
      <button type="button" class="btn toggle" id="pt-origin" aria-pressed="false">Color by origin</button>
      ${t?`<span class="badge draft" id="pt-draft" title="${ae(It._about.source)}">Draft data</span>`:""}
      <span class="muted small pt-key">Number in each cell: atomic number. <span class="mk-made" aria-hidden="true"></span> made by this star \xB7 <span class="mk-rel" aria-hidden="true"></span> released when it dies</span>
    </div>
    <div class="pt-legend" id="pt-legend" hidden></div>
    <div class="pt-scroll"><div class="pt-grid" id="pt-grid" role="group" aria-label="Periodic table. Use the arrow keys to move between elements."></div></div>
    <div class="pt-card" id="pt-card"></div>`;let i=n.querySelector("#pt-grid"),s=n.querySelector("#pt-card"),r=n.querySelector("#pt-legend"),a=n.querySelector("#pt-origin"),o=new Map;for(let x of ls){let[w,T]=dp(x.Z),g=document.createElement("button");g.type="button",g.className="pt-el",g.dataset.z=x.Z,g.style.gridRow=String(w),g.style.gridColumn=String(T);let A=cs[x.Z].sources[0];g.dataset.origin=A,g.innerHTML=`<span class="z">${x.Z}</span><span class="sym">${x.symbol}</span><span class="code" aria-hidden="true">${cs[x.Z].sources.map(R=>ir[R].letter).join("")}</span>`,g.tabIndex=x.Z===1?0:-1,g.addEventListener("click",()=>y(x.Z,!0)),i.appendChild(g),o.set(x.Z,g)}for(let[x,w]of[[6,"57\u201371"],[7,"89\u2013103"]]){let T=document.createElement("span");T.className="pt-gap",T.style.gridRow=String(x),T.style.gridColumn="3",T.textContent=w,T.setAttribute("aria-hidden","true"),i.appendChild(T)}r.innerHTML=Object.entries(It.categories).map(([x,w])=>`<span class="lg"><i class="sw" data-origin="${x}" aria-hidden="true"></i><b>${ir[x].letter}</b> ${ae(w)}</span>`).join("")+`<span class="muted small">Letters in a cell: all sources, main source first. Fill: main source.${t?" Draft data: written from memory of the published chart, not yet checked.":""}</span>`;let l=new Map(ls.map(x=>[x.Z,dp(x.Z)]));function c(x,w,T,g){let A=null,R=1e9;for(let[L,[P,F]]of l){if(T&&Math.sign(P-x)!==T||g&&(P!==x||Math.sign(F-w)!==g))continue;let I=T?Math.abs(P-x)*100+Math.abs(F-w):Math.abs(F-w);I<R&&(R=I,A=L)}return A}i.addEventListener("keydown",x=>{let w=Number(x.target.dataset&&x.target.dataset.z);if(!w)return;let[T,g]=l.get(w),A=null;x.key==="ArrowRight"?A=c(T,g,0,1)||(w<118?w+1:null):x.key==="ArrowLeft"?A=c(T,g,0,-1)||(w>1?w-1:null):x.key==="ArrowDown"?A=c(T,g,1,0):x.key==="ArrowUp"?A=c(T,g,-1,0):x.key==="Home"?A=1:x.key==="End"&&(A=118),A&&(x.preventDefault(),h(A))});function h(x){for(let T of o.values())T.tabIndex=-1;let w=o.get(x);w.tabIndex=0,w.focus()}let p=new Map,u=new Set,f=new Set,_=!1,b=null;a.addEventListener("click",()=>m(!_));function m(x){_=x,a.setAttribute("aria-pressed",String(x)),n.classList.toggle("by-origin",x),r.hidden=!x}function d(x){let w=p.get(x.symbol),T=cs[x.Z].sources.map(A=>It.categories[A]).join("; "),g=w?Ue(K.periodic.made_at,{stage:w}):u.has(x.symbol)?K.periodic.released_at_end:K.periodic.not_made;return`${x.name}, ${x.symbol}, atomic number ${x.Z}. ${g} Origin: ${T}.`}function M(){for(let x of ls){let w=o.get(x.Z);w.classList.toggle("made",p.has(x.symbol)),w.classList.toggle("released",!p.has(x.symbol)&&u.has(x.symbol)),w.setAttribute("aria-label",d(x))}b&&C(b)}function C(x){let w=ls[x-1],T=cs[x],g=p.get(w.symbol),A=g?Ue(K.periodic.made_at,{stage:g}):u.has(w.symbol)?K.periodic.released_at_end:K.periodic.not_made,R=t&&qi()?` <span class="rv">${ae(It._about.status)}: ${ae(It._about.source)}</span>`:"";s.innerHTML=`<div class="pt-card-in">
      <div class="big-sym"><span class="z">${w.Z}</span>${w.symbol}</div>
      <div><h3>${ae(w.name)}</h3>
      <p>Atomic number ${w.Z}: ${w.Z} ${w.Z===1?"proton":"protons"} in each nucleus.</p>
      <p>${A}${f.has(w.symbol)?" "+K.periodic.fuel_note:""}</p>
      <p>Cosmic origin, main source first${t?' <span class="badge draft">Draft data</span>':""}:</p>
      <ul class="origin-list">${T.sources.map(L=>`<li><i class="sw" data-origin="${L}" aria-hidden="true"></i><b>${ir[L].letter}</b> ${ae(It.categories[L])}</li>`).join("")}</ul>${R}</div></div>`}function y(x,w){b=x;for(let T of o.values())T.classList.toggle("selected",Number(T.dataset.z)===x);C(x),e&&e(x,w)}return{set(x,w,T){p=x,u=w,f=T||new Set,M()},select:y,setOrigin:m,get originOn(){return _},bySymbol:x=>qt[x]}}var fp="http://www.w3.org/2000/svg",Yt=(n,e={},t)=>{let i=document.createElementNS(fp,n);for(let s in e)i.setAttribute(s,e[s]);return t&&t.appendChild(i),i},ii=(n,e,t,i,s={})=>{let r=Yt("text",{x:e,y:t,...s},n);return r.textContent=i,r},Mt={grid:"#2A323A",axis:"#8B949C",ink:"#ECE8DF",ink2:"#A7AFB6",curve:"#E3A535",curve2:"#6FA8E8",surface:"#12161A",neg:"#E0816A"};function Ly(n){let e=Math.LN2/me.ni56_half_life.value,t=Math.LN2/me.co56_half_life.value,i=cn.d1.q_MeV,s=cn.d2.q_MeV,r=Math.exp(-e*n),a=e/(t-e)*(Math.exp(-e*n)-Math.exp(-t*n));return(e*r*i+t*a*s)/(e*i)}function xu(n){let l=Ue(K.lightcurve.description,{days:"400 days"}),c=Yt("svg",{viewBox:"0 0 380 210",role:"img","aria-label":l},n),h=-3,p=0,u=m=>52+m/400*314,f=m=>14+(p-Math.log10(Math.max(m,1e-6)))/(p-h)*156;for(let m=h;m<=p;m++)Yt("line",{x1:52,x2:366,y1:f(10**m),y2:f(10**m),stroke:Mt.grid},c),ii(c,46,f(10**m)+4,m===0?"1":`10${El(m)}`,{"text-anchor":"end","font-size":12,fill:Mt.axis});for(let m=0;m<=400;m+=100)Yt("line",{x1:u(m),x2:u(m),y1:f(10**h),y2:f(10**h)+4,stroke:Mt.axis},c),ii(c,u(m),188,`${m}`,{"text-anchor":"middle","font-size":12,fill:Mt.axis});ii(c,418/2,204,K.lightcurve.x,{"text-anchor":"middle","font-size":12,fill:Mt.ink2});let _="";for(let m=0;m<=200;m++){let d=m/200*400;_+=`${m?"L":"M"}${u(d).toFixed(1)} ${f(Ly(d)).toFixed(1)}`}Yt("path",{d:_,fill:"none",stroke:Mt.curve,"stroke-width":2.2},c);for(let[m,d]of[["ni56_half_life","Ni-56"],["co56_half_life","Co-56"]]){let M=me[m].value,C=u(M);Yt("line",{x1:C,x2:C,y1:14,y2:f(10**h),stroke:Mt.curve2,"stroke-dasharray":"3 3"},c),ii(c,C+4,26+(d==="Co-56"?14:0),`${d} half-life, ${We(M)} ${me[m].unit}`,{"font-size":11,fill:Mt.curve2})}let b=document.createElement("p");return b.className="muted small",b.textContent=`${K.lightcurve.y}. ${l}`,n.appendChild(b),c}function bu(n){let e={w:372,h:200,l:36,r:14,t:16,b:40,xMax:200},t=Math.log10(e.xMax),i=m=>m<=1?0:Math.sqrt(1-1/m),s=m=>e.l+Math.log10(Math.max(1,Math.min(e.xMax,m)))/t*(e.w-e.l-e.r),r=m=>e.t+(1-m)*(e.h-e.t-e.b),a=m=>Math.pow(10,Math.min(1,Math.max(0,(m-e.l)/(e.w-e.l-e.r)))*t),o=Yt("svg",{viewBox:`0 0 ${e.w} ${e.h}`,role:"slider",tabindex:"0","aria-label":`${K.clockplot.description} Use the left and right arrow keys to read values.`,"aria-valuemin":1,"aria-valuemax":e.xMax,"aria-orientation":"horizontal"},n);for(let m of[0,.5,1])Yt("line",{x1:e.l,x2:e.w-e.r,y1:r(m),y2:r(m),stroke:Mt.grid},o),ii(o,e.l-8,r(m)+4,m===.5?"0.5":String(m),{"text-anchor":"end","font-size":12,fill:Mt.axis});for(let m of[1,2,5,10,20,50,100,200])Yt("line",{x1:s(m),x2:s(m),y1:r(0),y2:r(0)+4,stroke:Mt.axis},o),ii(o,s(m),e.h-e.b+18,String(m),{"text-anchor":"middle","font-size":12,fill:Mt.axis});ii(o,(e.l+e.w-e.r)/2,e.h-6,K.clockplot.x,{"text-anchor":"middle","font-size":12,fill:Mt.ink2});let l="";for(let m=0;m<=140;m++){let d=m/140,M=Math.pow(10,t*d*d);l+=`${m?"L":"M"}${s(M).toFixed(2)} ${r(i(M)).toFixed(2)}`}Yt("path",{d:l,fill:"none",stroke:Mt.curve,"stroke-width":2,"stroke-linejoin":"round"},o);let c=Yt("g",{visibility:"hidden"},o),h=Yt("line",{y1:e.t,y2:r(0),stroke:"#5B6672"},c),p=Yt("circle",{r:4,fill:Mt.ink,stroke:Mt.surface,"stroke-width":2},c),u=document.createElement("p");u.className="live",u.textContent=`${K.clockplot.y}: move over the plot, or focus it and use the arrow keys.`,n.appendChild(u);let f=10;function _(m){f=Math.min(e.xMax,Math.max(1,m));let d=i(f),M=s(f);c.setAttribute("visibility","visible"),h.setAttribute("x1",M),h.setAttribute("x2",M),p.setAttribute("cx",M),p.setAttribute("cy",r(d)),u.textContent=`At ${We(f,3)} horizon radii: a clock runs at ${d.toFixed(3)} seconds per second of a distant clock (\u221A(1 \u2212 1/${We(f,3)}) = ${d.toFixed(3)}).`,o.setAttribute("aria-valuenow",We(f,3)),o.setAttribute("aria-valuetext",`${We(f,3)} horizon radii: a clock runs at ${d.toFixed(3)} seconds per second of a distant clock`)}let b=m=>{let d=o.getBoundingClientRect();return a((m.clientX-d.left)/d.width*e.w)};return o.addEventListener("pointermove",m=>_(b(m))),o.addEventListener("focus",()=>_(f)),o.addEventListener("keydown",m=>{let d=m.shiftKey?.1:.02;m.key==="ArrowLeft"&&(_(Math.pow(10,Math.log10(f)-d)),m.preventDefault()),m.key==="ArrowRight"&&(_(Math.pow(10,Math.log10(f)+d)),m.preventDefault())}),o}function mp(n,e){let t=[];for(let y of e.stages)for(let x of y.reactions)cn[x].kind!=="net"&&t.push({st:y,r:cn[x]});let i=380,s=220,r=44,a=8,o=12,l=46,c=Math.max(...t.map(y=>y.r.q_MeV)),h=Math.min(0,...t.map(y=>y.r.q_MeV)),p=Math.ceil(c/2)*2,u=Math.floor(h/2)*2,f=y=>o+(p-y)/(p-u)*(s-o-l),_=(i-r-a)/t.length,b=t.filter(y=>y.r.q_MeV<0).map(y=>y.r.id).join(", "),m=`Bar chart of ${t.length} reaction energies in MeV, by stage. Most are positive (energy released); ${b?`these absorb energy: ${b}`:"none absorb energy"}.`,d=Yt("svg",{viewBox:`0 0 ${i} ${s}`,role:"img","aria-label":m},n);for(let y=u;y<=p;y+=2)Yt("line",{x1:r,x2:i-a,y1:f(y),y2:f(y),stroke:y===0?Mt.axis:Mt.grid},d),ii(d,r-6,f(y)+4,`${Zt(y)}`,{"text-anchor":"end","font-size":11,fill:Mt.axis});ii(d,10,o+(s-o-l)/2,"MeV",{"font-size":11,fill:Mt.ink2,transform:`rotate(-90 10 ${o+(s-o-l)/2})`,"text-anchor":"middle"});let M=null;t.forEach((y,x)=>{let w=y.r.q_MeV,T=r+x*_;Yt("rect",{x:T+1,width:Math.max(1,_-2),y:Math.min(f(w),f(0)),height:Math.abs(f(w)-f(0)),fill:w<0?Mt.neg:Mt.curve},d).appendChild(Object.assign(document.createElementNS(fp,"title"),{textContent:`${y.r.id}: ${We(w,4)} MeV`})),y.st!==M&&(M=y.st,Yt("line",{x1:T,x2:T,y1:f(u),y2:s-l+6,stroke:Mt.grid},d),ii(d,T+2,s-l+18,K.stages[y.st.id].short,{"font-size":10.5,fill:Mt.ink2}))});let C=document.createElement("p");return C.className="muted small",C.textContent=m,n.appendChild(C),d}var si=n=>document.getElementById(n),Ny=n=>n.map(e=>Cn(e)),gp=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`;function _p(n,e){let t=new Map;n.beats.forEach((r,a)=>{if(!(r.kind!=="stage"||a>e))for(let o of r.stage.products)t.has(o)||t.set(o,K.stages[r.stage.id].name.toLowerCase())});let i=n.beats.findIndex(r=>r.kind==="nebula"||r.kind==="supernova"),s=new Set;if(e>=i)for(let r of It.elements)r.sources.includes(n.star.origin_category)&&!t.has(r.symbol)&&s.add(r.symbol);return{made:t,released:s,fuel:new Set([n.star.stages[0].fuel])}}function vp({mode:n,onGoto:e,onChange:t,reachedEnd:i=()=>!1}){let s=document.querySelector(".panel"),r=["star","eq","table"].concat(n==="genchem"?["energy","light"]:[]);for(let N of["energy","light"]){let k=si("tab-"+N);k&&(k.hidden=!r.includes(N))}let a="star",o=!1;function l(N,k=!1){a=N;for(let $ of r){let G=$===N,te=si("tab-"+$);te.setAttribute("aria-selected",G?"true":"false"),te.tabIndex=G?0:-1,si("panel-"+$).hidden=!G,G&&k&&te.focus()}}r.forEach((N,k)=>{let $=si("tab-"+N);$.addEventListener("click",()=>{o=!0,l(N)}),$.addEventListener("keydown",G=>{G.key==="ArrowRight"&&(o=!0,l(r[(k+1)%r.length],!0),G.preventDefault()),G.key==="ArrowLeft"&&(o=!0,l(r[(k+r.length-1)%r.length],!0),G.preventDefault())})}),l("star");let c=pp(si("panel-table")),h=null,p=null,u=null,f=-1,_=null,b=()=>h.state,m=N=>{let k=h.state.get(N.key);return k||(k={tries:0,done:!1,revealed:!1},h.state.set(N.key,k)),k},d=si("eq-now"),M=si("eq-list");function C(N){let k=N.beat,$=k.items.indexOf(N)+1,G=k.items.length,te=`${k.name} \xB7 ${$} of ${G}`;return N.kind==="reaction"?{where:te,title:cn[N.id].label}:N.kind==="card"?{where:te,title:N.id==="summary"?K.endings.summary.name:K.cards[N.id].title}:N.kind==="halflife"?{where:te,title:"Half-life"}:{where:te,title:"Where it came from"}}function y(N,k){u=N;let $=m(N),G=document.createElement("div");G.className="card"+(k?" focus":""),G.dataset.key=N.key;let{where:te,title:oe}=C(N);G.innerHTML=`<div class="card-where muted small">${ae(te)}</div><h3 class="card-label">${ae(oe)}</h3>`;let ye=document.createElement("div");ye.className="after-actions";let xe=()=>{if(ye.replaceChildren(),!N.needs||!$.done||!i()||N.beat===h.beats[h.beats.length-1])return;let z=T().filter(Me=>Me.needs&&Me!==N&&!(h.state.get(Me.key)||{}).done),ce=z[0]||h.beats[h.beats.length-1].items[0],Re=document.createElement("button");Re.type="button",Re.className="btn small-btn",Re.textContent=z.length?`Next open item (${z.length} left): ${C(ce).where}: ${C(ce).title}`:"All done: back to the summary",Re.addEventListener("click",()=>{e&&e(ce)}),ye.appendChild(Re)},He=()=>{w(),xe(),t&&t(N,$)},W;N.kind==="reaction"?W=hp(N,n,$,He):N.kind==="card"?W=g(N,$,He):N.kind==="halflife"?W=R(N,$,He):W=L(N,$,He),G.appendChild(W),G.appendChild(ye),xe(),d.replaceChildren(G),w()}function x(N){if(!N){u&&u.beat!==p.current&&(u=null,d.innerHTML=`<p class="muted">${ae(K.cards.elements_note)}</p>`);return}if(N===u){let $=d.firstElementChild;$&&$.classList.toggle("focus",!0);return}let k=d.firstElementChild;if(k&&u&&k.contains(document.activeElement)&&!m(u).done){_=N;return}_=null,y(N,!0),o||l("eq")}document.addEventListener("focusout",()=>setTimeout(()=>{if(_&&!d.contains(document.activeElement)){let N=_;_=null,y(N,N===p.item)}},0));function w(){if(!h)return;let N=[];for(let k of h.beats){if(!k.items.length)continue;let $=k.items.map(G=>{let te=h.state.get(G.key),oe=te&&te.done,ye=G.needs?oe?te.revealed?"shown":"done":"to do":oe?"read":"not yet",{title:xe}=C(G);return`<li><button type="button" class="itembtn${G===u?" current":""}" data-key="${G.key}"><span class="st st-${ye.replace(" ","")}">${ye}<span class="sr-only">:</span></span>${ae(xe)}</button></li>`}).join("");N.push(`<li class="grp"><span class="grp-name">${ae(k.name)}</span><ul>${$}</ul></li>`)}M.innerHTML=`<ul class="itemlist">${N.join("")}</ul>`}M.addEventListener("click",N=>{let k=N.target.closest(".itembtn");if(!k)return;let $=T().find(G=>G.key===k.dataset.key);$&&e&&e($)});let T=()=>h.beats.flatMap(N=>N.items);function g(N,k,$){let G=document.createElement("div");G.className="item-body";let te=K.cards[N.id],oe=h.star;if(N.id==="summary")G.innerHTML=P(),F(G);else{if(G.innerHTML=`<p>${Ue(te.text,{},{html:!0})}</p>`,N.id==="pressure"&&G.insertAdjacentHTML("beforeend",`<div class="formula">${Rn("ideal_gas")}</div><p class="note">${Ue(te.after,{},{html:!0})}</p>`),N.id==="pauli"&&G.insertAdjacentHTML("beforeend",`<p class="note">${Ue(te.after,{},{html:!0})}</p><p class="live">Limit: ${mt(me.chandrasekhar_limit)}. This white dwarf: ${mt(oe.ending.remnant_mass)}.</p>`),N.id==="iron_limit"&&n==="genchem"){let ye=document.createElement("div");ye.className="chart",ye.innerHTML=`<h4 class="card-label">${ae(K.cards.iron_chart.title)}</h4><p class="note">${ae(K.cards.iron_chart.text)}</p>`,mp(ye,oe),G.appendChild(ye)}if(N.id==="lightcurve"){let ye=document.createElement("div");ye.className="chart",xu(ye),G.appendChild(ye)}if(N.id==="horizon"&&G.insertAdjacentHTML("beforeend",A()),N.id==="neutronstar"&&G.insertAdjacentHTML("beforeend",`<p class="live">Mass: ${mt(oe.ending.remnant_mass)}. Radius: about ${mt(me.neutron_star_radius)}.</p>`),N.id==="clock"){G.insertAdjacentHTML("beforeend",`<div class="formula">${Rn("clock")}</div>`);let ye=document.createElement("div");ye.className="chart plot",bu(ye),G.appendChild(ye)}}return(!k.done||N.id==="summary")&&(k.done=!0,setTimeout($,0)),G}function A(){let N=h.star,k=N.ending.remnant_mass,$=Zi(N),G=me.gravitational_constant,te=me.speed_of_light,oe=me.solar_mass;return`<div class="formula">${Rn("horizon")}</div>
      <p class="live">M = ${mt(k)} \xD7 ${Lt(oe.value,6)} kg = ${Lt(k.value*oe.value,4)} kg<br>
      r<sub>s</sub> = 2 \xD7 ${Lt(G.value,5)} m<sup>3</sup> kg<sup>\u22121</sup> s<sup>\u22122</sup> \xD7 ${Lt(k.value*oe.value,4)} kg \xF7 (${We(te.value,9)} m/s)<sup>2</sup> = ${We($*1e3,4)} m = ${We($,3)} km</p>
      <p class="note">Check: ${mt(me.horizon_radius_per_solar_mass)} \xD7 ${We(k.value)} = ${We(me.horizon_radius_per_solar_mass.value*k.value,3)} km.</p>`}function R(N,k,$){let G=K.halflife.questions.find(Re=>Re.id===N.id),te=me[G.half_life],oe=G.half_lives,ye={value:+(te.value*oe).toFixed(6),unit:te.unit,source:`${oe} \xD7 ${G.half_life}`,status:te.status},xe={half_life:te,time:us(ye),n:oe},He,W;G.ask==="fraction"?(He=[1,2,3,4].map(Re=>({html:`1/${2**Re} of the sample`,right:Re===oe})),W=`1/${2**oe} of the sample`):(He=[1,2,3,8].map(Re=>({html:us({value:+(te.value*Re).toFixed(6),unit:te.unit}),right:Re===oe})),W=us(ye));let z=Ue(G.why,{...xe,answer:W}),ce=yu({prompt:Ue(G.text,xe),options:He,why:z,wrong:"Not quite."},k,$);return ce.insertAdjacentHTML("afterbegin",`<div class="formula">${Rn("halflife")}</div>`),ce}function L(N,k,$){let G=K.origin_prompts.questions.find(z=>z.id===N.id),te=qt[G.element],oe=cs[te.Z],ye=oe.sources.map(z=>It.categories[z]),xe=Object.entries(It.categories).filter(([z])=>z!=="none").map(([z,ce])=>({html:`<i class="sw" data-origin="${z}" aria-hidden="true"></i><b>${ir[z].letter}</b> ${ae(ce)}`,right:oe.sources.includes(z)})),He=ni.has(It._about.status)?' <span class="badge draft">Draft data</span>':"";return yu({prompt:ae(G.text)+He,options:xe,why:Ue(K.origin_prompts.right,{name:te.name.toLowerCase(),sources:ye.join("; ")}),wrong:Ue(K.origin_prompts.wrong,{name:te.name.toLowerCase()})},k,$)}function P(){let{made:N,released:k}=_p(h,h.beats.length),$=[...N.keys()],G=[...k],te=new Map;for(let W of It.elements){if(N.has(W.symbol)||k.has(W.symbol)||W.sources.length===1&&W.sources[0]==="none")continue;let z=W.sources[0];te.has(z)||te.set(z,[]),te.get(z).push(W.symbol)}let oe=W=>`<span class="chip-el" title="${ae(qt[W].name)}">${W}</span>`,ye=ni.has(It._about.status)?' <span class="badge draft">Draft data</span>':"",xe=T().filter(W=>W.needs&&!(h.state.get(W.key)||{}).done),He=xe.length?`<div class="open"><p><b>${xe.length} ${xe.length===1?"item is":"items are"} still open.</b> Finish ${xe.length===1?"it":"them"} to complete this star:</p><ul>${xe.slice(0,5).map(W=>`<li><button type="button" class="btn small-btn" data-goto="${W.key}">${ae(C(W).where)}: ${ae(C(W).title)}</button></li>`).join("")}</ul>${xe.length>5?`<p class="small muted">and ${xe.length-5} more, listed under \u201CEverything in this run\u201D.</p>`:""}</div>`:"";return`<p>${ae(K.summary.made)}</p><p class="chips">${$.map(oe).join("")}</p>
      <p class="muted small">${ae(gp(Ny($)))}.</p>
      <p>${Ue(K.summary.released,{category:ae(It.categories[h.star.origin_category])})}${ye}</p><p class="chips">${G.map(oe).join("")}</p>
      <p>${ae(K.summary.cannot)}${ye}</p>
      ${[...te.entries()].map(([W,z])=>`<div class="grp-cannot"><span class="lg"><i class="sw" data-origin="${W}" aria-hidden="true"></i><b>${ir[W].letter}</b> ${ae(It.categories[W])}</span><p class="chips">${z.map(oe).join("")}</p></div>`).join("")}
      <p class="muted small">${ae(K.summary.none_category)}</p>
      ${He}<div id="finish-note"></div>`}function F(N){N.addEventListener("click",k=>{let $=k.target.closest("[data-goto]");if(!$)return;let G=T().find(te=>te.key===$.dataset.goto);G&&e&&e(G)})}function I(N){let k=h.star,$=si("star-info"),G=`${ae(k.label)}: ${ae(k.like)}`;if(N.kind==="stage"){let te=N.stage,oe=qt[te.fuel],ye=me.keV_to_K.value,xe=te.core_temperature.value/ye,He=te.radius.value*me.solar_radius.value;$.innerHTML=`<div class="card focus-able" data-focus="stage">
        <div class="card-where muted small">${G}</div>
        <h3 class="card-label">${ae(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Fuel</span><span class="num">${ae(oe.name)} (${oe.symbol})</span></div>
          <div class="row"><span class="name">Products</span><span class="num">${ae(gp(te.products.map(W=>qt[W].name)))}</span></div>
          <div class="row"><span class="name">Core temperature</span><span class="num">${mt(te.core_temperature)}</span></div>
          <div class="row"><span class="name">Time spent in this stage</span><span class="num">${mt(te.duration)}</span></div>
          <div class="row"><span class="name">Radius of the star</span><span class="num">${mt(te.radius)}</span></div>
          <div class="row"><span class="name">Surface temperature</span><span class="num">${mt(te.surface_temperature)}</span></div>
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        <p class="live">Radius: ${We(te.radius.value)} \xD7 ${mt(me.solar_radius)} = ${We(He,4)} km</p>
        ${n==="genchem"?`<p class="live">Core temperature as an energy: ${We(te.core_temperature.value,3)} K \xF7 ${mt(me.keV_to_K)} = ${We(xe,3)} keV</p>`:""}
        <p class="note">${ae(K.stages[te.id].remark)}${te.note?" "+ae(te.note):""}</p>
      </div>`}else{let te=k.ending,oe="";if(["whitedwarf","beyond","summary","nebula"].includes(N.kind)&&te.remnant==="white dwarf"&&(oe=`<div class="row"><span class="name">Radius</span><span class="num">${mt(me.white_dwarf_radius)}</span></div><div class="row"><span class="name">Earth's radius, for size</span><span class="num">${mt(me.earth_radius)}</span></div>`),te.remnant==="neutron star"&&["neutronstar","beyond","summary"].includes(N.kind)&&(oe=`<div class="row"><span class="name">Radius</span><span class="num">${mt(me.neutron_star_radius)}</span></div>`),te.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)&&(oe=`<div class="row"><span class="name">Horizon radius</span><span class="num">${We(Zi(k),3)} km</span></div>`),$.innerHTML=`<div class="card">
        <div class="card-where muted small">${G}</div>
        <h3 class="card-label">${ae(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Ending</span><span class="num">${ae(vi(te.event))}, leaving a ${ae(te.remnant)}${ni.has(te.status)&&qi()?` <span class="rv">${te.status}: ${ae(te.source)}</span>`:""}</span></div>
          <div class="row"><span class="name">Mass of the remnant</span><span class="num">${mt(te.remnant_mass)}</span></div>
          ${oe}
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        ${te.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)?A():""}
      </div>`,te.remnant!=="white dwarf"&&["supernova","neutronstar","blackhole","beyond","summary"].includes(N.kind)){let ye=document.createElement("div");ye.className="card",ye.innerHTML=`<h3 class="card-label">${ae(K.cards.lightcurve.title)}</h3><p class="note">${Ue(K.cards.lightcurve.text,{},{html:!0})}</p>`;let xe=document.createElement("div");xe.className="chart",xu(xe),ye.appendChild(xe),$.appendChild(ye)}if(n==="genchem"&&te.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)){let ye=document.createElement("div");ye.className="card",ye.innerHTML=`<h3 class="card-label">${ae(K.cards.clock.title)}</h3><p class="note">${ae(K.cards.clock.text)}</p><div class="formula">${Rn("clock")}</div>`;let xe=document.createElement("div");xe.className="chart plot",bu(xe),ye.appendChild(xe),$.appendChild(ye)}}si("scale-text").textContent=B}let B="\u2026";function J(N){if(N===B)return;B=N;let k=si("scale-text");k&&(k.textContent=N)}function X(){let N=p.beat,{made:k,released:$,fuel:G}=_p(h,N);c.set(k,$,G)}return{periodic:c,showTab:l,setScale:J,setRun(N,k){h=N,p=k,u=null,f=-1,_=null,h.state||(h.state=new Map),d.innerHTML="",w()},update(){p.beat!==f&&(f=p.beat,o=!1,I(p.current),X()),x(p.item)},beatChanged(){o=!1},currentDone(){let N=p.item;return!N||!N.needs||m(N).done},focusAnswer(){l("eq");let N=d.querySelector("input:not([readonly]), .opt:not([disabled])");N&&N.focus()},showItem(N){y(N,N===p.item),l("eq")},allDone(){return T().every(N=>!N.needs||m(N).done)},refreshSummary(){u&&u.kind==="card"&&u.id==="summary"&&y(u,!0)},get tab(){return a}}}var Dy=.1;function yp(n,{onPick:e}){let t=null,i=[],s=[];function r(c){t=c;let p=t.beats.filter(b=>b.kind==="stage").map(b=>Math.log10(ip(b.stage.duration)/Dy));n.innerHTML=`<div class="tl-row"><div class="tl-stages" role="group" aria-label="Stages, widths on a log scale of time"></div><div class="tl-ends" role="group" aria-label="The ending"></div></div>
      <div class="tl-key muted small"><span class="tl-decade" aria-hidden="true"></span><span>Stage widths are on a log scale: the bracket is a factor of 10 in time. The ending is not on the time scale.</span></div>`;let u=n.querySelector(".tl-stages"),f=n.querySelector(".tl-ends");i=[],s=[],t.beats.forEach((b,m)=>{let d=document.createElement("button");d.type="button",d.className="tl-seg"+(b.kind==="stage"?"":" end");let M=b.kind==="stage"?us(b.stage.duration):"",C=b.kind==="stage"&&ni.has(b.stage.duration.status)&&qi()?"\u2691 ":"";d.innerHTML=`<span class="fill" aria-hidden="true"></span><span class="t">${ae(b.short)}</span>${M?`<span class="d">${C}${ae(M)}</span>`:""}`,d.setAttribute("aria-label",`${b.name}${M?`, ${M}`:""}`),d.addEventListener("click",()=>e(m)),b.kind==="stage"?(d.style.flexGrow=String(p[b.stageIndex]),u.appendChild(d)):f.appendChild(d),i.push(d),s.push(d.querySelector(".fill"))});let _=()=>{let b=u.firstElementChild,m=n.querySelector(".tl-decade");m&&b&&b.clientWidth&&(m.style.width=`${Math.max(6,b.getBoundingClientRect().width/p[0])}px`)};requestAnimationFrame(_),n._ro||(n._ro=new ResizeObserver(()=>n._sizeKey&&n._sizeKey()),n._ro.observe(n)),n._sizeKey=_}let a=-1,o=-1;function l(c,h){c!==a&&(i.forEach((u,f)=>{u.classList.toggle("done",f<c),u.classList.toggle("current",f===c),f===c?u.setAttribute("aria-current","step"):u.removeAttribute("aria-current"),s[f].style.transform=`scaleX(${f<c?1:0})`}),a=c,o=-1);let p=Math.round(h*200)/200;p!==o&&(o=p,s[c].style.transform=`scaleX(${p})`)}return{build:r,update:l}}function xp(n,e,t){let i=n.sampleRate,s=i*4,r=n.createBuffer(1,s,i),a=r.getChannelData(0),o=()=>(t=t*16807%2147483647)/2147483647*2-1,l=0,c=0;for(let p=0;p<s;p++){let u=o();e==="brown"?(l=(l+.02*u)/1.02,a[p]=l):a[p]=u,c=Math.max(c,Math.abs(a[p]))}for(let p=0;p<s;p++)a[p]/=c;let h=Math.round(i*.05);for(let p=0;p<h;p++){let u=p/h;a[p]=a[p]*u+a[s-h+p]*(1-u)}return r}var Uy={hydrogen:55,helium:61.7,carbon:69.3,neon:77.8,oxygen:87.3,silicon:98,collapse:98,nebula:49,whitedwarf:220,supernova:41.2,neutronstar:196,blackhole:32.7,beyond:110,summary:110};function bp(){let n=null,e=null,t=null,i=null,s=null,r={},a="",o=-1,l={on:!1,ready:!1,async enable(){let u=window.AudioContext||window.webkitAudioContext;return u?(n||p(new u),n.state==="suspended"&&await n.resume().catch(()=>{}),l.ready=n.state==="running",l.ready):!1},update(u,f,_,b){if(!n)return;let m=n.currentTime,d=u==="stage"?b:u,M=(T,g,A=.3)=>T.setTargetAtTime(g,m,A);M(e.gain,l.on?.9:0,.1);let C=Uy[d]||55;M(r.humA.frequency,C,.8),M(r.humB.frequency,C*1.5*1.003,.8);let y=["hydrogen","helium","carbon","neon","oxygen","silicon"].indexOf(d);M(r.trem.frequency,y>=0?.25+.35*y:.2,1),M(r.humFilter.frequency,y>=0?220+80*y:260,1);let x=_?1:.55,w=u==="stage"||u==="collapse";M(r.hum.gain,(w?.32:u==="blackhole"?.4:u==="neutronstar"||u==="whitedwarf"?.08:u==="nebula"?.18:.12)*x),M(r.rumble.gain,(w?.22:u==="blackhole"?.3:.05)*x*(u==="collapse"?1+2*Math.max(0,f-.45):1)),M(r.wind.gain,u==="nebula"?.2*Math.sin(Math.PI*Math.min(1,f))*x:u==="supernova"?.25*(1-f)*x:0,.5),u==="collapse"&&f>.5&&M(r.humA.frequency,C*(1-.6*Math.min(1,(f-.5)/.3)),.2),u==="supernova"&&f<.05&&a!=="supernova"&&l.on&&h(),u!==a&&(a=u)},beat(){},hold(){c([660,990],.09,.5,"sine")},right(){c([660],.1,.16,"sine"),setTimeout(()=>c([880],.1,.25,"sine"),110)},wrong(){c([196],.12,.22,"triangle")},reveal(){c([523],.1,.4,"sine")}};function c(u,f,_,b){if(!n||!l.on||n.state!=="running")return;let m=n.currentTime;for(let d of u){let M=n.createOscillator(),C=n.createGain();M.type=b,M.frequency.value=d,C.gain.setValueAtTime(0,m),C.gain.linearRampToValueAtTime(f,m+.01),C.gain.exponentialRampToValueAtTime(1e-4,m+_),M.connect(C),C.connect(t),M.start(m),M.stop(m+_+.05)}}function h(){if(!n||n.state!=="running")return;let u=n.currentTime;if(u-o<2)return;o=u;let f=n.createBufferSource();f.buffer=s;let _=n.createBiquadFilter();_.type="lowpass",_.frequency.setValueAtTime(900,u),_.frequency.exponentialRampToValueAtTime(60,u+3.5);let b=n.createGain();b.gain.setValueAtTime(0,u),b.gain.linearRampToValueAtTime(.9,u+.04),b.gain.exponentialRampToValueAtTime(.001,u+4),f.connect(_),_.connect(b),b.connect(e),f.start(u),f.stop(u+4.2)}function p(u){n=u;let f=n.createDynamicsCompressor();f.threshold.value=-16,f.ratio.value=4,f.connect(n.destination),e=n.createGain(),e.gain.value=0,e.connect(f),t=n.createGain(),t.gain.value=1,t.connect(e),i=xp(n,"white",777),s=xp(n,"brown",4242);let _=(T,g=1)=>{let A=n.createBufferSource();return A.buffer=T,A.loop=!0,A.playbackRate.value=g,A.start(),A},b=(T,g,A=.7)=>{let R=n.createBiquadFilter();return R.type=T,R.frequency.value=g,R.Q.value=A,R},m=(T=0)=>{let g=n.createGain();return g.gain.value=T,g},d=(...T)=>{for(let g=0;g<T.length-1;g++)T[g].connect(T[g+1]);return T[T.length-1]};r.humA=n.createOscillator(),r.humA.type="triangle",r.humA.frequency.value=55,r.humB=n.createOscillator(),r.humB.type="sine",r.humB.frequency.value=82.5,r.humFilter=b("lowpass",240);let M=m(.75);r.trem=n.createOscillator(),r.trem.frequency.value=.25;let C=m(.25);r.trem.connect(C),C.connect(M.gain),r.trem.start(),r.hum=m(),r.humA.connect(r.humFilter),r.humB.connect(r.humFilter),d(r.humFilter,M,r.hum,e),r.humA.start(),r.humB.start(),r.rumble=m(),d(_(s,.7),b("lowpass",120),r.rumble,e);let y=b("bandpass",500,.8),x=n.createOscillator();x.frequency.value=.11;let w=m(180);x.connect(w),w.connect(y.frequency),x.start(),r.wind=m(),d(_(i,.95),y,r.wind,e)}return l}var Fy="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Mu(n){n=(n||"").trim().toLowerCase().replace(/ /g,"");let e=n.indexOf("@");return e>=0?n.slice(0,e):n}function Oy(n){let e=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),t=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=n.length,s=i+9+63>>6<<6,r=new Uint8Array(s);r.set(n),r[i]=128;let a=i*8,o=new DataView(r.buffer);o.setUint32(s-4,a>>>0),o.setUint32(s-8,Math.floor(a/4294967296));let l=new Uint32Array(64),c=(p,u)=>p>>>u|p<<32-u;for(let p=0;p<s;p+=64){for(let y=0;y<16;y++)l[y]=o.getUint32(p+y*4);for(let y=16;y<64;y++){let x=c(l[y-15],7)^c(l[y-15],18)^l[y-15]>>>3,w=c(l[y-2],17)^c(l[y-2],19)^l[y-2]>>>10;l[y]=l[y-16]+x+l[y-7]+w>>>0}let[u,f,_,b,m,d,M,C]=t;for(let y=0;y<64;y++){let x=C+(c(m,6)^c(m,11)^c(m,25))+(m&d^~m&M)+e[y]+l[y]>>>0,w=(c(u,2)^c(u,13)^c(u,22))+(u&f^u&_^f&_)>>>0;C=M,M=d,d=m,m=b+x>>>0,b=_,_=f,f=u,u=x+w>>>0}t[0]=t[0]+u>>>0,t[1]=t[1]+f>>>0,t[2]=t[2]+_>>>0,t[3]=t[3]+b>>>0,t[4]=t[4]+m>>>0,t[5]=t[5]+d>>>0,t[6]=t[6]+M>>>0,t[7]=t[7]+C>>>0}let h=new Uint8Array(32);for(let p=0;p<8;p++)new DataView(h.buffer).setUint32(p*4,t[p]);return h}function ky(n,e,t,i){let s=i&&i.length?"|"+i.join("|"):"",r=Oy(new TextEncoder().encode(e+"|"+Mu(t)+s)),a=0n;for(let l=0;l<5;l++)a=a<<8n|BigInt(r[l]);let o="";for(let l=0;l<8;l++)o+=Fy[Number(a>>BigInt(35-5*l)&31n)];return`${n}-${o.slice(0,4)}-${o.slice(4)}`}var Mp=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function Sp(n,e,t,i,s){return ky(n,e,t,[n,Math.round(i*2),s])}var Mn=n=>document.getElementById(n);function wp({progress:n}){let e=!!bn.features.completion_code,t=Mn("codedlg"),i=null;function s(r){if(!e)return;i=r;let a=bn.modes[r],o=a.extra_credit_points;t.innerHTML=`<div class="dlg">
      <div class="eyebrow accent">${ae(a.label)}</div>
      <h2 id="code-title">Completion code</h2>
      <p>You finished all ${Xt.length} stars in this mode: ${o} ${o===1?"point":"points"} of extra credit.</p>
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
    </div>`;let l=Mn("code-user"),c=()=>{let h=l.value.trim(),p=Mu(h);if(p.length<2){Mn("code-err").textContent="Type your course username first.",Mn("code-out").hidden=!0;return}Mn("code-err").textContent="";let u=Mp(new Date);Mn("code-val").textContent=Sp(a.code_prefix,a.code_secret,p,o,u),Mn("code-name").textContent=p,Mn("code-meta").textContent=`${o} ${o===1?"point":"points"} \xB7 ${u}`,Mn("code-out").hidden=!1};Mn("code-go").addEventListener("click",c),l.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),c())}),Mn("code-close").addEventListener("click",()=>t.close()),t.addEventListener("close",()=>{t.innerHTML=""},{once:!0}),t.showModal?t.showModal():t.setAttribute("open",""),l.focus()}return{enabled:e,open:s,allDone:r=>Xt.every(a=>n[r].includes(a.id)),note(r,a,o){let l=Mn("finish-note");if(!l)return;if(!a){l.innerHTML="";return}let c=Xt.filter(u=>n[o].includes(u.id)).length,h=c===Xt.length;l.innerHTML=`<p><b class="ok">This star is finished in this mode.</b> Stars finished in this mode: ${c} of ${Xt.length}.</p>
        ${h&&e?'<button type="button" class="btn primary" id="btn-code">Get your completion code</button>':""}
        ${h?"":'<p class="small muted">Pick another star in the top bar to go on.</p>'}`;let p=Mn("btn-code");p&&p.addEventListener("click",()=>s(o))}}}var By="http://www.w3.org/2000/svg",sn=(n,e={},t)=>{let i=document.createElementNS(By,n);for(let s in e)i.setAttribute(s,e[s]);return t&&t.appendChild(i),i},hs=(n,e,t,i,s={})=>{let r=sn("text",{x:e,y:t,...s},n);return r.textContent=i,r},zy=n=>"#"+n.map(e=>Math.round(255*Math.min(1,Math.max(0,e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)))).map(e=>e.toString(16).padStart(2,"0")).join("");function Tp({host:n,light:e}){let t=null,i=-1,s=null;function r(){let h=cn.ppnet,p=h.lhs[0].n,u=me.hydrogen_fusion_energy.value,f=u*me.MeV_to_J.value*me.avogadro.value/1e3,_=p*me.hydrogen_molar_mass.value,b=f/_,m=me.h2_combustion_molar.value/me.h2_molar_mass.value,d=b/m,M=K.energy;n.innerHTML=`<p>${ae(M.intro)}</p>
      <div class="card"><h3 class="card-label">${ae(M.fusion_title)}</h3>
        <p class="small muted">${ae(M.equation_line)}:</p>${pa(h,null)}
        <p>${Ue(M.fusion_step1,{},{html:!0})}</p>
        <p>${ae(M.fusion_step2)}</p>
        <div class="formula">${Rn("molar")}</div>
        <p class="live">${We(u,4)} MeV \xD7 ${Lt(me.MeV_to_J.value,10)} J/MeV \xD7 ${Lt(me.avogadro.value,9)} /mol \xF7 1000 J/kJ<br>= ${Lt(f,4)} kJ per mole of helium-4</p>
        <p class="small">${ae(M.data_says)} ${mt(me.hydrogen_fusion_per_mol_he)}.</p>
        <p>${Ue(M.fusion_step3,{n:p})}</p>
        <p class="live">${p} \xD7 ${mt(me.hydrogen_molar_mass)} = ${We(_,6)} g of hydrogen per mole of helium-4<br>
          ${Lt(f,4)} kJ \xF7 ${We(_,6)} g = ${Lt(b,4)} kJ/g</p>
        <p class="small">${ae(M.data_says)} ${mt(me.hydrogen_fusion_per_g_h)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${ae(M.burn_title)}</h3>
        <p>${Ue(M.burn_step1,{},{html:!0})}</p>
        <p>${Ue(M.burn_step2,{},{html:!0})}</p>
        <p class="live">${We(me.h2_combustion_molar.value,4)} kJ/mol \xF7 ${We(me.h2_molar_mass.value,6)} g/mol = ${We(m,4)} kJ/g</p>
        <p class="small">${ae(M.data_says)} ${mt(me.h2_combustion_per_g)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${ae(M.ratio_title)}</h3>
        <p>${ae(M.ratio)}</p>
        <p class="live">${Lt(b,4)} kJ/g \xF7 ${We(m,4)} kJ/g = ${Lt(d,3)}: fusion releases about ${Lt(d,2)} times more energy per gram</p>
        <p class="small">${ae(M.data_says)} ${mt(me.fusion_to_combustion_ratio)}.</p>
        <p class="note">${ae(M.note)}</p>
      </div>`}function a(){e.innerHTML=`<p>${ae(K.light.intro)}</p>
      <div class="card" id="lt-wien"></div>
      <div class="card" id="lt-spec"></div>`,c(e.querySelector("#lt-spec"))}function o(h){let p=e.querySelector("#lt-wien"),u=h.surface_temperature,f=u.value,_=me.wien_constant.value,b=_/f,m=b*1e9,[d,M]=me.visible_range.value,C=ca(f).map(y=>Math.pow(y,2.1));p.innerHTML=`<h3 class="card-label">${ae(K.stages[h.id].name)}: color and temperature</h3>
      <div class="swatch-row"><span class="swatch" style="background:${zy(C)}" aria-hidden="true"></span>
      <p>Surface temperature: ${mt(u)}</p></div>
      <p>${ae(K.light.wien)}</p>
      <div class="formula">${Rn("wien")}</div>
      <p class="live">\u03BB<sub>max</sub> = ${Lt(_,10)} m K \xF7 ${We(f,5)} K = ${Lt(b,3)} m = ${We(m,3)} nm</p>
      ${m<d||m>M?`<p class="note">${Ue(K.light.outside_visible,{},{html:!0})}</p>`:""}
      <div class="chart" id="lt-planck"></div>`,l(p.querySelector("#lt-planck"),f,m)}function l(h,p,u){let[x,w]=me.visible_range.value,T=B=>14+(B-100)/2400*352,g=0,A=[];for(let B=0;B<=240;B++){let J=100+2400*B/240,X=fu(J,p);A.push([J,X]),X>g&&(g=X)}let R=B=>14+(1-B/g)*136,L=Ue(K.light.planck_description,{temp:`${We(p,5)} K`,from:"100 nm",to:`${We(2500)} nm`,peak:`${We(u,3)} nm`}),P=sn("svg",{viewBox:"0 0 380 190",role:"img","aria-label":L},h),F=sn("linearGradient",{id:"vis-grad",x1:0,x2:1,y1:0,y2:0},sn("defs",{},P));for(let[B,J]of K.light.spectrum_colors)sn("stop",{offset:(B-x)/(w-x),"stop-color":J},F);sn("rect",{x:T(x),y:14,width:T(w)-T(x),height:136,fill:"url(#vis-grad)",opacity:.35},P),sn("line",{x1:14,x2:366,y1:150,y2:150,stroke:"#8B949C"},P);for(let B of[500,1e3,1500,2e3,2500])sn("line",{x1:T(B),x2:T(B),y1:150,y2:154,stroke:"#8B949C"},P),hs(P,T(B),167,`${We(B)}`,{"text-anchor":"middle","font-size":11.5,fill:"#8B949C"});hs(P,380/2,185,"Wavelength (nm)",{"text-anchor":"middle","font-size":12,fill:"#A7AFB6"}),sn("path",{d:A.map(([B,J],X)=>`${X?"L":"M"}${T(B).toFixed(1)} ${R(J).toFixed(1)}`).join(""),fill:"none",stroke:"#E3A535","stroke-width":2},P),u>=100&&u<=2500?(sn("line",{x1:T(u),x2:T(u),y1:14,y2:150,stroke:"#ECE8DF","stroke-dasharray":"3 3"},P),hs(P,Math.min(276,T(u)+4),26,`peak ${We(u,3)} nm`,{"font-size":11.5,fill:"#ECE8DF"})):hs(P,18,26,`peak ${We(u,3)} nm, left of this plot`,{"font-size":11.5,fill:"#ECE8DF"});let I=document.createElement("p");I.className="muted small",I.textContent=`${K.light.planck_title}. ${L}`,h.appendChild(I)}function c(h){let p=[...oa.lines].sort((g,A)=>g.nm-A.nm),u=[...new Set(p.map(g=>g.element))],[f,_]=me.visible_range.value,b=380,m=92,d=10,M=10,C=g=>d+(g-f)/(_-f)*(b-d-M);h.innerHTML=`<h3 class="card-label">${ae(K.light.match_title)}</h3><p>${ae(K.light.spectrum)}</p><div class="chart" id="lt-spec-svg"></div>
      <p class="small muted">${ae(K.light.spectrum_note)} Source of the wavelengths: ${ae(oa._about.source)}${qi()?` <span class="rv">${ae(oa._about.status)}</span>`:""}</p>
      <ol class="linelist" id="lt-lines"></ol>
      <h4 class="card-label">${ae(K.light.table_title)}</h4>
      <table class="ltable"><thead><tr><th>Element</th><th>Lines (nm)</th></tr></thead><tbody>${u.slice().sort().map(g=>`<tr><td>${ae(qt[g].name)} (${g})</td><td>${oa.lines.filter(A=>A.element===g).map(A=>`${A.nm.toFixed(1)} nm`).join(", ")}</td></tr>`).join("")}</tbody></table>`;let y=`An absorption spectrum from ${f} nm to ${_} nm with ${p.length} dark lines, numbered from short to long wavelength: ${p.map((g,A)=>`line ${A+1} at ${g.nm.toFixed(1)} nm`).join(", ")}.`,x=sn("svg",{viewBox:`0 0 ${b} ${m}`,role:"img","aria-label":y},h.querySelector("#lt-spec-svg")),w=sn("linearGradient",{id:"spec-grad",x1:0,x2:1,y1:0,y2:0},sn("defs",{},x));for(let[g,A]of K.light.spectrum_colors)sn("stop",{offset:(g-f)/(_-f),"stop-color":A},w);sn("rect",{x:d,y:20,width:b-d-M,height:38,fill:"url(#spec-grad)"},x),p.forEach((g,A)=>{let R=C(g.nm);sn("line",{x1:R,x2:R,y1:20,y2:58,stroke:"#000","stroke-width":1.6},x),hs(x,R,A%2?7:16,String(A+1),{"text-anchor":"middle","font-size":10.5,fill:"#ECE8DF"})});for(let g of[400,500,600,700])hs(x,C(g),74,`${g}`,{"text-anchor":"middle","font-size":11,fill:"#8B949C"});hs(x,b/2,89,"Wavelength (nm)",{"text-anchor":"middle","font-size":11.5,fill:"#A7AFB6"});let T=h.querySelector("#lt-lines");p.forEach((g,A)=>{let R=document.createElement("li"),L=`line-${A}`;R.innerHTML=`<label for="${L}">${Ue(K.light.line_prompt,{n:A+1,nm:`${g.nm.toFixed(1)} nm`})}</label>
        <select id="${L}"><option value="">Choose</option>${u.map(B=>`<option value="${B}">${ae(qt[B].name)}</option>`).join("")}</select>
        <span class="feedback" aria-live="polite"></span>`;let P=R.querySelector("select"),F=R.querySelector(".feedback"),I=0;P.addEventListener("change",()=>{if(P.value){if(P.value===g.element){F.innerHTML=`<b class="ok">${ae(Ue(K.light.right,{element:qt[g.element].name,nm:`${g.nm.toFixed(1)} nm`}))}</b>`,P.disabled=!0;return}if(I++,I>=da){P.value=g.element,P.disabled=!0,F.innerHTML=`<b class="no">${ae(K.tries.revealed)}</b> ${ae(Ue(K.light.right,{element:qt[g.element].name,nm:`${g.nm.toFixed(1)} nm`}))}`;return}F.textContent=`${Ue(K.light.wrong,{element:qt[P.value].name})} ${Ue(K.tries.tries_left,{n:I})}`}}),T.appendChild(R)})}return{setRun(h){t=h,i=-1,s=null,r(),a()},update(h){if(h.beat===i)return;i=h.beat;let p=h.current,u=p.kind==="stage"?p.stage:t.lastStage.stage;u.id!==s&&(s=u.id,o(u))}}}var Vy=[["m25",5,.6],["m15","supernova",.3],["m1","nebula",.5],["m25","blackhole",.6]],sr=["low","medium","high"],Ap=n=>{let e=[...n].sort((t,i)=>t-i);return e.length?e[Math.floor(e.length/2)]:NaN},Ep=(n,e)=>{let t=[...n].sort((i,s)=>i-s);return t.length?t[Math.min(t.length-1,Math.floor(t.length*e))]:NaN},fa=n=>Number.isFinite(n)?n.toFixed(1):"\u2013",Ll=n=>Number.isFinite(n)&&n>0?Math.round(1e3/n):"\u2013",Hy=n=>new Promise(e=>setTimeout(e,n)),Nl=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Cp(n){let{renderer:e}=n,t=e.getContext(),i="",s="";try{let T=t.getExtension("WEBGL_debug_renderer_info");i=String(t.getParameter(T?T.UNMASKED_RENDERER_WEBGL:t.RENDERER)),s=String(t.getParameter(T?T.UNMASKED_VENDOR_WEBGL:t.VENDOR))}catch{i="not reported"}let r=e.capabilities,a=[],o=0,l=null,c=T=>{if(requestAnimationFrame(c),o&&!document.hidden){let g=T-o;g<500&&(a.push(g),a.length>120&&a.shift(),l&&l(g))}o=T};requestAnimationFrame(c);let h=document.createElement("section");h.className="perf",h.setAttribute("aria-labelledby","perf-title"),h.innerHTML=`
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
    </div>`,document.body.appendChild(h);let p=T=>h.querySelector("#"+T),u=p("perf-fold"),f=p("perf-body");u.addEventListener("click",()=>{let T=f.hidden;f.hidden=!T,u.textContent=T?"Hide":"Show",u.setAttribute("aria-expanded",String(T))});let _=null,b=[];function m(){let T=n.state(),g=e.domElement,A=e.info.render,R=Ap(a),L=Ep(a,.95);return[["Frame rate",`${Ll(a.length?a.reduce((P,F)=>P+F,0)/a.length:NaN)} frames per second`],["Frame time",`median ${fa(R)} ms \xB7 slowest 5 %: ${fa(L)} ms`],["Graphics",`${n.tiers[T.tier].label}${T.auto?" (Auto)":""} \xB7 render scale ${T.scale.toFixed(2)}`],["Drawn",`${g.width} \xD7 ${g.height} pixels for a ${g.clientWidth} \xD7 ${g.clientHeight} view \xB7 device pixel ratio ${window.devicePixelRatio||1}`],["Per frame",`${A.calls} draw calls \xB7 ${A.triangles.toLocaleString("en-US")} triangles \xB7 ${A.points.toLocaleString("en-US")} points`],["Start check",T.benchMs?`${fa(T.benchMs)} ms per frame (${Ll(T.benchMs)} frames per second)`:"not run (setting chosen by hand or in the address)"],["Graphics chip",`${i}${s&&!i.includes(s)?` (${s})`:""}`],["WebGL",`${r.isWebGL2?"2":"1"} \xB7 largest texture ${r.maxTextureSize} pixels \xB7 shader precision ${r.precision}`],["Device",`${navigator.hardwareConcurrency||"?"} processor threads \xB7 ${navigator.deviceMemory?navigator.deviceMemory+" GB memory":"memory not reported"} \xB7 screen ${screen.width} \xD7 ${screen.height}`]]}function d(){f.hidden||(p("perf-live").innerHTML=m().map(([T,g])=>`<dt>${Nl(T)}</dt><dd>${Nl(g)}</dd>`).join(""))}setInterval(d,500),d();function M(){if(!_)return"";let T=`<tr><th scope="col">View</th>${sr.map(A=>`<th scope="col">${Nl(n.tiers[A].label)}</th>`).join("")}</tr>`,g=b.map(A=>`<tr><th scope="row">${Nl(A)}</th>${sr.map(R=>{let L=_[R]&&_[R][A];return`<td>${L?`${fa(L.med)} ms <span class="muted">(${Ll(L.med)} per second)</span>`:"\u2013"}</td>`}).join("")}</tr>`).join("");return`<table class="perf-table"><caption class="small">Median time per frame in each view</caption><thead>${T}</thead><tbody>${g}</tbody></table>
      <p class="small muted">A display that refreshes 60 times a second never shows a frame faster than 16.7 ms, so a setting at that figure has time to spare. The tool lowers its setting by itself in Auto when it stays below 30 frames per second.</p>`}function C(){let T=n.state(),g=[`${n.title}: device check, ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC`,location.href,navigator.userAgent,""];for(let[A,R]of m())g.push(`${A}: ${R}`);if(_){g.push("","Median time per frame (frames per second)"),g.push(["View".padEnd(34),...sr.map(A=>n.tiers[A].label.padEnd(16))].join(""));for(let A of b)g.push([A.padEnd(34),...sr.map(R=>{let L=_[R]&&_[R][A];return(L?`${fa(L.med)} ms (${Ll(L.med)})`:"\u2013").padEnd(16)})].join(""));g.push(`Afterwards: ${n.tiers[T.tier].label}${T.auto?" (Auto)":""}`)}return g.join(`
`)}function y(T,g){return new Promise(A=>{let R=[],L=performance.now(),P=()=>{l=null,clearTimeout(F),A(R)},F=setTimeout(P,g);l=I=>{performance.now()-L>0&&R.push(I),R.length>=T&&P()}})}let x=!1;async function w(T={}){if(x||n.busy())return null;let g=T.frames||60,A=T.settle||500,R=T.limit||6e3;x=!0;let L=p("perf-test"),P=p("perf-status");L.disabled=!0,_={};let F=n.begin(),I=Vy.map(([J,X,N])=>n.makePose(J,X,N));b=I.map(J=>J.label);let B=0;try{for(let J of sr){n.setTier(J),_[J]={};for(let X=0;X<I.length;X++){B++,P.textContent=`Timing ${n.tiers[J].label}: ${b[X]} (${B} of ${sr.length*I.length})\u2026`,n.pose(I[X]),await Hy(X===0?A*2:A);let N=await y(g,R);_[J][b[X]]={med:Ap(N),p95:Ep(N,.95),n:N.length}}}}finally{n.pose(null),F(),x=!1,L.disabled=!1}return p("perf-results").innerHTML=M(),p("perf-text").value=C(),P.textContent="Done. The table is below; the setting is back to what it was.",_}return p("perf-test").addEventListener("click",()=>w()),p("perf-copy").addEventListener("click",async()=>{let T=C(),g=p("perf-text");g.value=T;let A=p("perf-status");try{await navigator.clipboard.writeText(T),A.textContent="Copied. Paste it into an email or a document."}catch{g.closest("details").open=!0,g.focus(),g.select(),A.textContent="This browser would not copy it. The text below is selected: copy it with the keyboard or the menu."}}),{runTest:w,reportText:C,get results(){return _}}}var Be=n=>document.getElementById(n),ms=new URLSearchParams(location.search),Fp=Object.keys(bn.modes),Ft=Fp.includes(ms.get("mode"))?ms.get("mode"):null,$n=Xt.some(n=>n.id===ms.get("star"))?ms.get("star"):Xt[0].id;Jd(ms.get("review")==="1");var ps=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};ps.addEventListener&&ps.addEventListener("change",()=>{he&&(he.reduceMotion=ps.matches)});var Gy=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`,Ma={get(n,e){try{let t=localStorage.getItem(n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}},Op="s2bh.prefs",kp="s2bh.progress",Et=Object.assign({pause:!0,sound:!1,tier:"auto"},Ma.get(Op,{})),hr=Object.assign({elements:[],nuclear:[],genchem:[]},Ma.get(kp,{})),Du=()=>Ma.set(Op,Et),Wy=()=>Ma.set(kp,hr);if(document.fonts&&document.fonts.load)for(let n of['400 16px "Barlow Semi Condensed"','500 16px "Barlow Semi Condensed"','600 16px "Barlow Semi Condensed"','400 16px "IBM Plex Mono"','500 16px "IBM Plex Mono"',"16px KaTeX_Main","italic 16px KaTeX_Math","16px KaTeX_Size1","16px KaTeX_Size2"])document.fonts.load(n).catch(()=>{});document.title=bn.title;for(let n of document.querySelectorAll("[data-title]"))n.textContent=bn.title;if(!Dd())throw document.body.classList.add("no-webgl"),Be("nowebgl").hidden=!1,new Error("WebGL is not available");var $y=Be("gl"),dn=Be("viewport"),Xi=Ud($y),Uu=ms.get("perf")==="1";Xi.info.autoReset=!Uu;var Pn=Vd(Xi),yi=Pn.camera,In="medium",Ln=!0,fs=1;function Nn(n){In=n,fs=tn[n].scale,Pn.setTier(tn[n]),dr(),Yi()}function dr(){let n=Math.max(1,dn.clientWidth),e=Math.max(1,dn.clientHeight),t=tn[In];Xi.setPixelRatio(Math.min(window.devicePixelRatio||1,t.maxDpr)*fs),Xi.setSize(n,e,!1),Pn.resize(n,e,Xi.getPixelRatio()),yi.aspect=n/e,yi.fov=Math.max(40,Wn.radToDeg(2*Math.atan(Math.tan(Wn.degToRad(26))/yi.aspect))),yi.updateProjectionMatrix()}new ResizeObserver(()=>dr()).observe(dn);var bi="";function Yi(){for(let n of document.querySelectorAll(".tierbar")){if(!n.childElementCount)for(let e of["auto","high","medium","low"]){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.tier=e,t.textContent=e==="auto"?"Auto":tn[e].label,t.addEventListener("click",()=>qy(e)),n.appendChild(t)}n.querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.tier===(Ln?"auto":In))))}for(let n of document.querySelectorAll(".tier-status"))n.textContent=bi}function qy(n){if(Et.tier=n,Du(),n==="auto"){Ln=!0,Nn("medium"),zp(!1);return}Ln=!1,Nn(n),bi=`Graphics: ${tn[n].label} (chosen by hand)`,Yi()}var _a=[],lr=!1,Bp=0,Fl=n=>new Promise(e=>setTimeout(e,n));async function Su(n){_a.length=0,lr=!0;let e=performance.now();for(;_a.length<n;){if(performance.now()-e>Gi.timeout){if(lr=!1,_a.length<15)return null;break}await Fl(50)}lr=!1;let t=[..._a].sort((i,s)=>i-s);return t[Math.floor(t.length*.5)]*.5+t.reduce((i,s)=>i+s,0)/t.length*.5}async function zp(n){Ru(!1),bi="Checking graphics\u2026",Yi(),await Fl(n?700:300);let e=await Su(Gi.frames);if(e!==null&&Ln){if(e<Gi.fast){Nn("high"),await Fl(600);let t=await Su(Gi.frames);t===null||t>Gi.keepHigh?Nn("medium"):e=t}else if(e>Gi.slow){Nn("low"),await Fl(600);let t=await Su(Gi.frames);t!==null&&(e=t)}}Bp=e||0,bi=e===null?`Graphics: ${tn[In].label} (could not measure the frame rate)`:`Graphics: ${tn[In].label} (${Math.round(1e3/e)} frames per second measured)`,Yi(),Ru(!0)}var Fu=Be("start");function Zy(){let n=Be("start-modes");n.innerHTML=Fp.map(t=>{let i=bn.modes[t],s=hr[t].length,r=bn.features.completion_code?` \xB7 ${i.extra_credit_points} ${i.extra_credit_points===1?"point":"points"} of extra credit`:"";return`<div class="mode-card${Ft===t?" chosen":""}">
      <button type="button" class="btn mode-btn${!Ft||Ft===t?" primary":""}" data-mode="${t}" disabled><span class="mode-name">${ae(i.label)}</span><span class="mode-for">${ae(i.for)}</span></button>
      <p class="small muted">${s} of ${Xt.length} stars finished${r} \xB7 <a href="prelab/?mode=${t}">Pre-lab for this mode</a></p>
      ${ya.enabled&&ya.allDone(t)?`<button type="button" class="btn small-btn" data-code="${t}">Get your completion code</button>`:""}
    </div>`}).join(""),n.querySelectorAll(".mode-btn").forEach(t=>t.addEventListener("click",()=>Ou(t.dataset.mode,$n))),n.querySelectorAll("[data-code]").forEach(t=>t.addEventListener("click",()=>ya.open(t.dataset.code)));let e=Be("start-stars");e.innerHTML=Xt.map(t=>`<button type="button" class="chip" data-star="${t.id}" aria-pressed="${t.id===$n}">${ae(t.label)} <small>${ae(t.like)}</small></button>`).join(""),e.querySelectorAll("button").forEach(t=>t.addEventListener("click",()=>{$n=t.dataset.star,e.querySelectorAll("button").forEach(i=>i.setAttribute("aria-pressed",String(i===t)))})),Be("start-prelab").href=Ft?`prelab/?mode=${Ft}`:"prelab/"}var Xy=!1;function Ru(n){if(Xy=n,document.querySelectorAll(".mode-btn").forEach(e=>{e.disabled=!n;let t=e.querySelector(".mode-name");t.textContent=n?bn.modes[e.dataset.mode].label:"Checking graphics\u2026"}),n&&Ft){let e=document.querySelector(`.mode-btn[data-mode="${Ft}"]`);e&&Fu.contains(document.activeElement)===!1&&e.focus({preventScroll:!0})}}var St=null,he=null,rn=null,va=null,Vp=yp(Be("timeline"),{onPick:n=>{he.goto(n,0),he.playing=!0,Sn()}}),pn=bp(),ya=wp({progress:hr,store:Ma});function Ou(n,e){Ft=n,$n=e;let t=new URL(location.href);t.searchParams.set("mode",Ft),t.searchParams.set("star",$n),history.replaceState(null,"",t),St=_u($n,Ft),he=new ha(St),he.pauseAtEquations=Et.pause,he.reduceMotion=ps.matches,he.onHold=Yy,he.onBeatChange=()=>{rn&&rn.beatChanged(),pn.beat(he.current.kind)},rn||(rn=vp({mode:Ft,onGoto:Ky,onChange:Jy,reachedEnd:()=>!!St&&cr>=St.beats.length-1}),Ft==="genchem"&&(va=Tp({host:Be("panel-energy"),light:Be("panel-light")}))),rn.setRun(St,he),va&&va.setRun(St),Vp.build(St),document.body.classList.remove("starting"),Fu.hidden=!0,Be("mode-label").textContent=bn.modes[Ft].label,Be("prelab-link").href=`prelab/?mode=${Ft}`,document.querySelectorAll("#star-pick button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.star===$n))),cr=0,rr="",Iu="",Lu="",he.playing=!0,Sn(),dr(),Be("btn-play").focus({preventScroll:!0})}var cr=0,Rp=-1,Vl="pointer";window.addEventListener("keydown",()=>{Vl="key"},!0);window.addEventListener("pointerdown",()=>{Vl="pointer"},!0);function Yy(n){Sn(),pn.hold(),Vl==="key"&&n.needs&&(document.activeElement===Be("btn-play")||document.activeElement===document.body)&&setTimeout(()=>rn.focusAnswer(),30)}function Jy(n,e){e.done&&n.needs?(pn[e.revealed?"reveal":"right"](),he.held&&he.item===n&&Vl==="key"&&setTimeout(()=>(document.querySelector("#eq-now .after-actions button")||Be("btn-play")).focus({preventScroll:!0}),60)):n.needs&&e.tries&&pn.wrong(),Hp(),Sn()}function Ky(n){he.gotoItem(n),rn.showItem(n),Sn()}function Hp(){if(!St)return;let n=St.beats.length-1;if(cr<n||!rn.allDone()){ya.note(St,!1);return}let e=hr[Ft];e.includes($n)||(e.push($n),Wy()),ya.note(St,!0,Ft)}var xa=Be("btn-play"),Gp=' <button type="button" class="linkbtn narrow-only" data-goto-now>Go to the card</button>',jy="Paused on a new item. Work it in the panel card marked <b>Now</b>, then press <b>Continue</b>."+Gp,Qy="Answer the card marked <b>Now</b> to go on. After three tries the worked answer is shown."+Gp;document.addEventListener("click",n=>{if(!n.target.closest("[data-goto-now]"))return;rn.showTab("eq");let e=document.querySelector("#eq-now .card");if(e){e.scrollIntoView({block:"start",behavior:ps.matches?"auto":"smooth"});let t=e.querySelector("input:not([readonly]), .opt:not([disabled])");t&&t.focus({preventScroll:!0})}});var Bl=!1;function Wp(){if(he){if(he.playing){he.playing=!1,Sn();return}if(he.held&&!rn.currentDone()){Bl=!0,rn.focusAnswer(),Sn();return}Bl=!1,!(he.p>=1&&he.beat===St.beats.length-1)&&(he.held=!1,he.playing=!0,Sn())}}function ur(n){he&&(n>0?he.next():he.prev(),he.playing=!0,Bl=!1,Sn())}xa.addEventListener("click",Wp);Be("btn-back").addEventListener("click",()=>ur(-1));Be("btn-fwd").addEventListener("click",()=>ur(1));Be("btn-prev-stage").addEventListener("click",()=>ur(-1));Be("btn-next-stage").addEventListener("click",()=>ur(1));Be("btn-cut").addEventListener("click",()=>{he&&(he.cutaway=!he.cutaway,Sn())});function Sn(){if(!he)return;let n=he.held&&!he.playing;Be("ico-play").toggleAttribute("hidden",he.playing),Be("ico-pause").toggleAttribute("hidden",!he.playing),xa.classList.toggle("held",n),xa.setAttribute("aria-label",he.playing?"Pause":n?"Continue":"Play"),xa.querySelector(".label").textContent=he.playing?"Pause":n?"Continue":"Play",Be("btn-cut").setAttribute("aria-pressed",String(he.cutaway));let e=he.current;Be("beat-count").textContent=e.kind==="stage"?`Stage ${e.stageIndex+1} of ${St.beats.filter(t=>t.kind==="stage").length}`:"The ending",Be("beat-name").textContent=e.name,Be("btn-holds").setAttribute("aria-pressed",String(he.pauseAtEquations))}var $p=Be("btn-holds");function qp(){$p.setAttribute("aria-pressed",String(Et.pause)),Be("ico-hold-on").toggleAttribute("hidden",!Et.pause),Be("ico-hold-off").toggleAttribute("hidden",Et.pause)}$p.addEventListener("click",()=>{Et.pause=!Et.pause,Du(),qp(),he&&(he.pauseAtEquations=Et.pause)});qp();Be("star-pick").innerHTML=Xt.map(n=>`<button type="button" class="chip" data-star="${n.id}" aria-pressed="false" title="${ae(vi(n.like))}">${ae(n.label)}</button>`).join("");for(let n of document.querySelectorAll("#star-pick button"))n.addEventListener("click",()=>{!Ft||St&&n.dataset.star===$n||St&&St.beats.flatMap(t=>t.items).some(t=>{let i=St.state.get(t.key)||{};return t.needs&&(i.done||i.tries)})&&!hr[Ft].includes($n)&&!window.confirm("Start this star? Your answers for the current star are not kept.")||Ou(Ft,n.dataset.star)});var Pu=Be("btn-sound"),Zp=0;function Xp(){Pu.setAttribute("aria-pressed",String(Et.sound)),Pu.querySelector("span").textContent=Et.sound?"Sound on":"Sound off"}Pu.addEventListener("click",async()=>{Et.sound=!Et.sound,Du(),Xp(),Et.sound&&(await pn.enable(),Zp=performance.now()+7e3),pn.on=Et.sound});pn.on=!1;Xp();window.addEventListener("pointerdown",()=>{Et.sound&&!pn.ready&&pn.enable().then(()=>{pn.on=Et.sound})},{once:!0});window.addEventListener("keydown",()=>{Et.sound&&!pn.ready&&pn.enable().then(()=>{pn.on=Et.sound})},{once:!0});var ku=n=>{n.showModal?n.showModal():n.setAttribute("open","");let e=n.querySelector("h2");e&&(e.tabIndex=-1,e.focus({preventScroll:!0})),n.scrollTop=0;let t=n.querySelector("form");t&&(t.scrollTop=0)};Be("btn-about").addEventListener("click",()=>ku(Be("about")));Be("btn-graphics").addEventListener("click",()=>ku(Be("graphics")));Be("start-about").addEventListener("click",()=>ku(Be("about")));ux();document.addEventListener("keydown",n=>{if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey||!he||!Fu.hidden)return;let e=n.target;e.closest&&e.closest("input, textarea, select, button, dialog, [role=tab], a, svg, .pt-grid")||(n.key===" "||n.key==="k"?(Wp(),n.preventDefault()):n.key==="n"?ur(1):n.key==="p"?ur(-1):n.key==="c"&&Be("btn-cut").click())});var hn=Be("val-pop"),Ol=null;document.addEventListener("click",n=>{let e=n.target.closest(".val");if(e){ex(e),n.preventDefault();return}!hn.hidden&&!hn.contains(n.target)&&Hl(!1)});function ex(n){let e=tp(Number(n.dataset.vref));if(!e)return;Ol=n;let t={sourced:"sourced: taken from the source named",calculated:"calculated from other values in the data","to-verify":"to verify: a typical figure waiting for a check against its source",draft:"draft: a placeholder or a first version, not yet checked"}[e.status]||e.status;hn.innerHTML=`<div class="pop-head"><b>About this value</b><button type="button" class="pop-close" aria-label="Close">\xD7</button></div>
    <p class="pop-val">${n.innerHTML.replace(/<span class="rv-mark".*?<\/span>/,"")}</p>
    <p><span class="muted">Source:</span> ${ae(e.source||"not given")}</p>
    <p><span class="muted">Status:</span> ${ae(t)}</p>${e.note?`<p class="muted small">${ae(e.note)}</p>`:""}`,hn.hidden=!1;let i=n.getBoundingClientRect(),s=Math.min(340,window.innerWidth-24);hn.style.width=`${s}px`,hn.style.left=`${Math.max(12,Math.min(window.innerWidth-s-12,i.left))}px`;let r=i.bottom+8+hn.offsetHeight<window.innerHeight;hn.style.top=`${r?i.bottom+8:Math.max(8,i.top-hn.offsetHeight-8)}px`,hn.querySelector(".pop-close").addEventListener("click",()=>Hl(!0)),hn.querySelector(".pop-close").focus()}function Hl(n){hn.hidden=!0,n&&Ol&&Ol.focus(),Ol=null}hn.addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),Hl(!0))});window.addEventListener("scroll",()=>{hn.hidden||Hl(!1)},!0);var Yp={yaw:0,pitch:0,zoom:1},xi=new Map,ba=0,kl=(n,e,t)=>Math.min(t,Math.max(e,n)),Bu=()=>he?he.look:Yp;dn.addEventListener("pointerdown",n=>{if(!n.target.closest("button, a, .hud-controls")&&(xi.set(n.pointerId,{x:n.clientX,y:n.clientY}),dn.setPointerCapture(n.pointerId),dn.classList.add("dragging"),xi.size===2)){let[e,t]=[...xi.values()];ba=Math.hypot(e.x-t.x,e.y-t.y)}});dn.addEventListener("pointermove",n=>{let e=xi.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;e.x=n.clientX,e.y=n.clientY;let s=Bu();if(xi.size===1)s.yaw=kl(s.yaw-t*.006,-3,3),s.pitch=kl(s.pitch+i*.004,-.8,.8);else if(xi.size===2){let[r,a]=[...xi.values()],o=Math.hypot(r.x-a.x,r.y-a.y);ba>0&&(s.zoom=kl(s.zoom*(ba/Math.max(o,1)),.6,1.8)),ba=o}});var Jp=n=>{xi.delete(n.pointerId),ba=0,xi.size||dn.classList.remove("dragging")};dn.addEventListener("pointerup",Jp);dn.addEventListener("pointercancel",Jp);dn.addEventListener("wheel",n=>{if(!he)return;n.preventDefault();let e=Bu();e.zoom=kl(e.zoom*Math.exp(n.deltaY*.0012),.6,1.8)},{passive:!1});dn.addEventListener("dblclick",()=>{let n=Bu();n.yaw=0,n.pitch=0,n.zoom=1});function wu(n,e){let t=ps.matches?0:Math.sin(e*.05)*.12,i=Math.PI/4+n.yaw+t,s=.32+n.pitch,r=5.2*n.zoom;yi.position.set(Math.sin(i)*Math.cos(s)*r,Math.sin(s)*r,Math.cos(i)*Math.cos(s)*r),yi.lookAt(0,0,0)}var tx=Be("labels"),Tu=Be("badges"),Pp=Be("scalebar"),Au=Be("flash"),or=new Map,Gl=document.createElementNS("http://www.w3.org/2000/svg","svg");Gl.setAttribute("class","leaders");Gl.setAttribute("aria-hidden","true");Be("labels").appendChild(Gl);var Ip="";function nx(n){let e=n.map(t=>t.map(i=>i.toFixed(0)).join(",")).join(";");e!==Ip&&(Ip=e,Gl.innerHTML=n.map(([t,i,s,r])=>`<circle cx="${t.toFixed(1)}" cy="${i.toFixed(1)}" r="2.6"/><polyline points="${t.toFixed(1)},${i.toFixed(1)} ${(s-10).toFixed(1)},${r.toFixed(1)} ${s.toFixed(1)},${r.toFixed(1)}"/>`).join(""))}function Dl(n,e){let t=or.get(n);return t||(t=document.createElement("div"),t.className="tag",tx.appendChild(t),or.set(n,t),t._text=""),t._text!==e&&(t._text=e,t.textContent=e,t._w=0),t._used=!0,t}var ds=new H;function Lp(n){let e=Math.floor(Math.log10(n)),t=n/10**e;return(t>=5?5:t>=2?2:1)*10**e}var zl="";function ix(n,e,t){let i=Pn.pixelsPerUnit(t),s=n.kmPerUnit/i,r=me.solar_radius.value,a=s*120,o,l="";if(a>=r){let d=Lp(a/r);a=d*r,o=`${We(d)} ${d===1?"solar radius":"solar radii"}`,l=` (${$i(a)} km)`}else a=Lp(a),o=`${$i(a)} km`;let c=a/s;Pp.querySelector(".bar").style.width=`${c.toFixed(1)}px`;let h=o+l;h!==zl&&(zl=h,Pp.querySelector(".lbl").textContent=h,rn&&rn.setScale(`bar = ${h}`));let p=[];if(n.zoom){let d=n.zoom.factor,M=d>1,C=M?d:1/d,y=C>=1e6?$i(Number(C.toPrecision(2))):We(Number(C.toPrecision(2)));p.push(`<span class="badge zoom">${ae(Ue(M?K.view.zoom_in:K.view.zoom_out,{factor:"\xD7"+y}))}</span>`)}n.notToScale&&p.push(`<span class="badge">${ae(K.view.not_to_scale)}</span>`),n.illustration&&p.push(`<span class="badge">${ae(K.view.illustration)}</span>`),performance.now()<Zp&&p.push(`<span class="badge">${ae(K.view.sound_note)}</span>`);let u=p.join("");Tu._html!==u&&(Tu._html=u,Tu.innerHTML=u);let f=Math.round(n.flash*100)/100;Au._f!==f&&(Au._f=f,Au.style.opacity=String(f));for(let d of or.values())d._used=!1,d._fixed=null;let _=[];if(St&&n.cut>.5&&n.layers&&n.layers.length&&n.starVisible){let d=[];n.layers.forEach((y,x)=>{if(y.outer<.02)return;let w=y.role==="envelope"?K.view.layer_envelope:y.role==="iron"?K.view.layer_iron:Ue(y.role==="core"?K.view.layer_core:K.view.layer_shell,{fuel:vi(Cn(y.fuel))}),T=Pn.project(Pn.layerAnchor(x,y.inner,y.outer,ds),e,t);T&&d.push({key:"layer"+x,name:w,anchor:T,order:y.role==="iron"?1e3:x})}),d.sort((y,x)=>y.order-x.order);let M=Pn.project(ds.set(0,0,0),e,t),C=n.starRadius/n.kmPerUnit*i;if(M&&e>=520){let y=d.map(A=>{let R=Dl(A.key,A.name);return R._w||(R._w=R.offsetWidth,R._h=R.offsetHeight),R}),x=Math.max(...y.map(A=>A._w)),w=(y[0]?y[0]._h:24)+5,T=M.x+C*.98+26;T+x>e-8&&(T=Math.max(8,e-x-8));let g=M.y-(d.length-1)*w/2;g=Math.max(52,Math.min(t-70-d.length*w,g)),d.forEach((A,R)=>{let L=y[R];L._fixed={x:T,y:g+R*w},_.push([A.anchor.x,A.anchor.y,T,g+R*w+L._h/2])})}else d.forEach(y=>{let x=Dl(y.key,y.name);x._x=y.anchor.x,x._y=y.anchor.y})}if(nx(_),n.earthLabel){ds.set(1,0,0).applyQuaternion(yi.quaternion).multiplyScalar(n.earthOffset/n.kmPerUnit),ds.addScaledVector(new H(0,1,0).applyQuaternion(yi.quaternion),n.earthRadius/n.kmPerUnit*1.25);let d=Pn.project(ds,e,t);if(d){let M=Dl("earth",K.view.earth_label);M._x=d.x,M._y=d.y-6}}if(n.remnant&&n.remnantAlpha>.5&&St){let d=n.remnant==="wd"?K.endings.whitedwarf.name:K.endings.neutronstar.name;ds.set(0,1,0).applyQuaternion(yi.quaternion).multiplyScalar(n.remnantRadius/n.kmPerUnit*1.6+.12);let M=Pn.project(ds,e,t);if(M){let C=Dl("remnant",d);C._x=M.x,C._y=M.y-6}}let b=[];for(let d of or.values())!d._used||!d._fixed||(b.push({x:d._fixed.x,y:d._fixed.y,w:d._w,h:d._h}),d.style.transform=`translate(${d._fixed.x.toFixed(1)}px, ${d._fixed.y.toFixed(1)}px)`,d.style.opacity="1");let m=[...or.values()].filter(d=>d._used&&!d._fixed).sort((d,M)=>d._y-M._y);for(let d of m){d._w||(d._w=d.offsetWidth,d._h=d.offsetHeight);let M=d._x+10,C=d._y-d._h/2;M=Math.min(e-d._w-6,Math.max(6,M));for(let y=0;y<6;y++){let x=b.find(w=>M<w.x+w.w+4&&M+d._w+4>w.x&&C<w.y+w.h+2&&C+d._h+2>w.y);if(!x)break;C=x.y+x.h+3}b.push({x:M,y:C,w:d._w,h:d._h}),d.style.transform=`translate(${M.toFixed(1)}px, ${C.toFixed(1)}px)`,d.style.opacity="1"}for(let d of or.values())d._used||(d.style.opacity="0")}var Iu="",rr="",Lu="",Np=0,sx=Be("caption"),Dp=Be("view-desc"),rx=Be("view-desc-visible");function Kp(){let n=St.star;return{remnant_mass:n.ending.remnant_mass,horizon_radius:{value:Number(Zi(n).toPrecision(3)),unit:"km",status:"calculated"}}}function ax(){let n=he.current;if(n.kind==="stage"){let e=n.stage;return he.captionPhase===0?Ue(K.stage_caption,{stage:n.name,core_temperature:e.core_temperature,fuel:Cn(e.fuel),products:Gy(e.products.map(Cn))}):`${Ue(K.stage_duration,{duration:e.duration})} ${K.stages[e.id].remark}${e.note?" "+e.note:""}`}return Ue(he.caption,Kp())}function ox(n){let e=he.current,t=St.star,i=n.zoom?" "+Ue(n.zoom.factor>1?K.view.zoom_in:K.view.zoom_out,{factor:"\xD7"+We(Number((n.zoom.factor>1?n.zoom.factor:1/n.zoom.factor).toPrecision(2)))})+".":"",s;if(e.kind==="stage"||e.kind==="collapse"){let r=e.kind==="stage"?e.stage:St.lastStage.stage;s=Ue(K.view.star,{mass:t.label,stage:e.kind==="stage"?e.name:K.endings.collapse.name,color:np(r.surface_temperature.value),radius:r.radius}),n.cut>.5&&(s+=" "+Ue(K.view.cutaway,{layers:n.layers.map(a=>a.role==="envelope"?K.view.layer_envelope:a.role==="iron"?K.view.layer_iron:Ue(a.role==="core"?K.view.layer_core:K.view.layer_shell,{fuel:Cn(a.fuel)})).join("; ")})),e.kind==="collapse"&&(s+=" "+K.view.collapse)}else s=Ue(K.view[n.view]||K.view.summary,{...Kp(),remnant:t.ending.remnant});return`${s}${i} Scale bar: ${zl}.`}var Nu=performance.now(),ma=0,Ul=0,Eu=0,Up=60,ga=0;function lx(n){if(Ul+=n,Eu++,Ul>.5&&(Up=Eu/Ul,Ul=0,Eu=0),!Ln||!he||!he.playing||lr){ga=0;return}if(Up<ta.fps?ga+=n:ga=0,ga>ta.seconds){ga=0;let e=tn[In];fs-ta.step>=e.minScale-1e-6?(fs-=ta.step,dr()):xl.indexOf(In)>0&&(Nn(xl[xl.indexOf(In)-1]),bi=`Graphics: ${tn[In].label} (lowered automatically)`,Yi())}}var zu={freeze:!1},ar=null;function jp(n){requestAnimationFrame(jp);let e=Math.max(0,(n-Nu)/1e3),t=Math.min(.1,e);if(Nu=n,zu.freeze)return;lr&&!document.hidden&&e<.5&&_a.push(e*1e3),ma+=t*(ps.matches?.35:1),!document.hidden&&e<.5&&lx(e);let i;ar?(i=ar.frame(0),wu(ar.look,ma)):he?(i=he.frame(t),he.beat>cr&&(cr=he.beat,cr===St.beats.length-1&&Hp()),he.beat!==Rp&&(Rp=he.beat,Sn()),wu(he.look,ma)):(i=ap(),wu(Yp,ma)),Pn.update(t,ma,i),Uu&&Xi.info.reset(),Pn.render();let s=dn.clientWidth,r=dn.clientHeight;if(ix(i,s,r),he){rn.update(),Vp.update(he.beat,he.p);let a=he.held&&!he.playing,o=a?Bl&&!rn.currentDone()?Qy:jy:ax();o!==Iu&&(Iu=o,sx.innerHTML=a?o:ae(o));let l=ar?rr:ox(i);l!==rr&&(rr=l,rx.textContent=l,Np=n);let c=`${he.beat}|${he.cutaway}|${i.view||""}`;c!==Lu&&!i.zoom&&!ar&&n-Np>700&&(Lu=c,Dp.textContent!==l&&(Dp.textContent=l)),!he.playing&&xa.getAttribute("aria-label")==="Pause"&&Sn(),pn.update(he.current.kind,he.p,he.playing,he.current.kind==="stage"?he.current.stage.id:null),va&&va.update(he)}else{let a=`${K.view.start} Scale bar: ${zl}.`;a!==rr&&(rr=a,Be("start-desc").textContent=a)}}Zy();document.body.classList.add("starting");dr();var Cu=ms.get("tier");tn[Cu]?(Ln=!1,Nn(Cu),bi=`Graphics: ${tn[Cu].label} (chosen in the address)`):tn[Et.tier]?(Ln=!1,Nn(Et.tier),bi=`Graphics: ${tn[Et.tier].label} (chosen by hand)`):Nn("medium");Yi();requestAnimationFrame(n=>{Nu=n,jp(n)});Ln?zp(!0):Ru(!0);Yi();if("serviceWorker"in navigator&&(location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname))){let n=()=>navigator.serviceWorker.register("sw.js").catch(()=>{});document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}var cx=Uu?Cp({renderer:Xi,title:bn.title,tiers:tn,state:()=>({tier:In,auto:Ln,scale:fs,status:bi,benchMs:Bp}),busy:()=>lr,begin(){let n={tier:In,auto:Ln,scale:fs,playing:!!he&&he.playing};return Ln=!1,he&&(he.playing=!1),()=>{Nn(n.tier),fs=n.scale,dr(),Ln=n.auto,he&&(he.playing=n.playing,Sn()),Yi()}},setTier:Nn,pose(n){ar=n},makePose(n,e,t){let i=new ha(_u(n,"nuclear"));return i.goto(typeof e=="number"?e:i.beats.findIndex(s=>s.kind===e),t),i.playing=!1,i.label=`${Xt.find(s=>s.id===n).label}: ${i.current.name}`,i}}):null;function ux(){let n=new Set,e=t=>{if(Array.isArray(t))t.forEach(e);else if(t&&typeof t=="object"){typeof t.source=="string"&&t.status&&n.add(t.source);for(let i in t)i!=="source"&&e(t[i])}};e(Xt),e(me),Be("about-list").innerHTML=K.about.map(t=>`<li>${ae(t)}</li>`).join(""),Be("about-sources").innerHTML=[...n].sort().map(t=>`<li>${ae(t)}</li>`).join("")+`<li>Atomic masses: ${ae(aa._about.source)}</li><li>Origin of the elements: ${ae(It._about.source)} ${ae(It._about.license)}</li>`}function hx(n){let e=cn[n.id];if(!e||!e.blank)return null;let t=e[e.blank.side][e.blank.index];return Ft==="elements"?t.s==="n"?0:e.blank.hide==="A"?t.A-t.Z:t.Z:e.blank.hide==="A"?t.A:e.blank.hide==="Z"?t.Z:t.s}Object.defineProperties(zu,Object.getOwnPropertyDescriptors({get director(){return he},get run(){return St},get panel(){return rn},setTier:Nn,TIERS:tn,renderer:Xi,view:Pn,startRun:Ou,get tier(){return In},get status(){return bi},progress:hr,answer:hx,perf:cx}));window.__sim=zu;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
