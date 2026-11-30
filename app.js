var Eh=0,wc=1,Ah=2;var Hr=1,Ch=2,qs=3,Vi=0,Zt=1,vn=2,En=0,Zs=1,zn=2,Tc=3,Ec=4,Rh=5;var os=100,Ph=101,Ih=102,Lh=103,Nh=104,Dh=200,Uh=201,Fh=202,Oh=203,Ac=204,Cc=205,kh=206,Bh=207,zh=208,Vh=209,Hh=210,Gh=211,Wh=212,$h=213,qh=214,Qa=0,eo=1,to=2,Os=3,no=4,io=5,so=6,ro=7,Rc=0,Zh=1,Xh=2,Vn=0,Gr=1,Wr=2,$r=3,ls=4,qr=5,Zr=6,Xr=7;var Pc=300,Hi=301,cs=302,Io=303,Lo=304,Yr=306,ao=1e3,Jn=1001,oo=1002,Wt=1003,Yh=1004;var Jr=1005;var qt=1006,No=1007;var Gi=1008;var yn=1009,Ic=1010,Lc=1011,Xs=1012,Do=1013,Hn=1014,Gn=1015,kt=1016,Uo=1017,Fo=1018,Ys=1020,Nc=35902,Dc=35899,Uc=1021,Fc=1022,An=1023,jn=1026,Wi=1027,Oc=1028,Oo=1029,$i=1030,ko=1031;var Bo=1033,Kr=33776,jr=33777,Qr=33778,ea=33779,zo=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,$o=37492,qo=37496,Zo=37488,Xo=37489,ta=37490,Yo=37491,Jo=37808,Ko=37809,jo=37810,Qo=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,ul=36492,hl=36494,dl=36495,pl=36283,fl=36284,na=36285,ml=36286;var wr=2300,lo=2301,Ka=2302,_c=2303,vc=2400,yc=2401,xc=2402;var Jh=3200;var kc=0,Kh=1,gi="",un="srgb",Tr="srgb-linear",Er="linear",ot="srgb";var ja=7680;var jh=519,Qh=512,ed=513,td=514,gl=515,nd=516,id=517,_l=518,sd=519,rd=35044;var Bc="300 es",kn=2e3,Ar=2001;function _f(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ad(){let n=Cr("canvas");return n.style.display="block",n}var sh={},ks=null;function zc(...n){let e="THREE."+n.shift();ks?ks("log",e,...n):console.log(e,...n)}function od(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=od(n);let e="THREE."+n.shift();if(ks)ks("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=od(n);let e="THREE."+n.shift();if(ks)ks("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function rs(...n){let e=n.join(" ");e in sh||(sh[e]=!0,He(...n))}function ld(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var cd={[Qa]:eo,[to]:so,[no]:ro,[Os]:io,[eo]:Qa,[so]:to,[ro]:no,[io]:Os},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,Mr=Math.PI/180,Bs=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Vc(n,e){return(n%e+e)%e}function yf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xf(n,e,t){return n!==e?(t-n)/(e-n):0}function Sr(n,e,t){return(1-t)*n+t*e}function bf(n,e,t,i){return Sr(n,e,1-Math.exp(-t*i))}function Mf(n,e=1){return e-Math.abs(Vc(n,e*2)-e)}function Sf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Tf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ef(n,e){return n+Math.random()*(e-n)}function Af(n){return n*(.5-Math.random())}function Cf(n){n!==void 0&&(rh=n);let e=rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rf(n){return n*Mr}function Pf(n){return n*Bs}function If(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Lf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Df(n,e,t,i,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(l*h,o*d,o*u,l*c);break;case"YZY":n.set(o*u,l*h,o*d,l*c);break;case"ZXZ":n.set(o*d,o*u,l*h,l*c);break;case"XZX":n.set(l*h,o*_,o*p,l*c);break;case"YXY":n.set(o*p,l*h,o*_,l*c);break;case"ZYZ":n.set(o*_,o*p,l*h,l*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Us(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Wn={DEG2RAD:Mr,RAD2DEG:Bs,generateUUID:Js,clamp:et,euclideanModulo:Vc,mapLinear:yf,inverseLerp:xf,lerp:Sr,damp:bf,pingpong:Mf,smoothstep:Sf,smootherstep:wf,randInt:Tf,randFloat:Ef,randFloatSpread:Af,seededRandom:Cf,degToRad:Rf,radToDeg:Pf,isPowerOfTwo:If,ceilPowerOfTwo:Lf,floorPowerOfTwo:Nf,setQuaternionFromProperEuler:Df,normalize:cn,denormalize:Us},qc=class qc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qc.prototype.isVector2=!0;var Be=qc,ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],_=r[a+2],b=r[a+3];if(d!==b||o!==u||c!==p||h!==_){let m=o*u+c*p+h*_+d*b;m<0&&(u=-u,p=-p,_=-_,b=-b,m=-m);let f=1-l;if(m<.9995){let E=Math.acos(m),C=Math.sin(E);f=Math.sin(f*E)/C,l=Math.sin(l*E)/C,o=o*f+u*l,c=c*f+p*l,h=h*f+_*l,d=d*f+b*l}else{o=o*f+u*l,c=c*f+p*l,h=h*f+_*l,d=d*f+b*l;let E=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=E,c*=E,h*=E,d*=E}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return e[t]=l*_+h*d+o*p-c*u,e[t+1]=o*_+h*u+c*d-l*p,e[t+2]=c*_+h*p+l*u-o*d,e[t+3]=h*_-l*d-o*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),d=l(r/2),u=o(i/2),p=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"YXZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"ZXY":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"ZYX":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"YZX":this._x=u*h*d+c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d-u*p*_;break;case"XZY":this._x=u*h*d-c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d+u*p*_;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],d=t[10],u=i+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>l&&i>d){let p=2*Math.sqrt(1+i-l-d);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>d){let p=2*Math.sqrt(1+l-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+d-i-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zc=class Zc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),h=2*(l*t-r*s),d=2*(r*i-a*t);return this.x=t+o*c+a*d-l*h,this.y=i+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zc.prototype.isVector3=!0;var z=Zc,Kl=new z,ah=new ei,Xc=class Xc{constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],_=i[8],b=s[0],m=s[3],f=s[6],E=s[1],C=s[4],v=s[7],x=s[2],M=s[5],S=s[8];return r[0]=a*b+l*E+o*x,r[3]=a*m+l*C+o*M,r[6]=a*f+l*v+o*S,r[1]=c*b+h*E+d*x,r[4]=c*m+h*C+d*M,r[7]=c*f+h*v+d*S,r[2]=u*b+p*E+_*x,r[5]=u*m+p*C+_*M,r[8]=u*f+p*v+_*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=h*a-l*c,u=l*o-h*r,p=c*r-a*o,_=t*d+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=d*b,e[1]=(s*c-h*i)*b,e[2]=(l*i-s*a)*b,e[3]=u*b,e[4]=(h*t-s*o)*b,e[5]=(s*r-l*t)*b,e[6]=p*b,e[7]=(i*o-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xc.prototype.isMatrix3=!0;var Ze=Xc,jl=new Ze,oh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let n={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tr]:{primaries:e,whitePoint:i,transfer:Er,toXYZ:oh,fromXYZ:lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:oh,fromXYZ:lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var Ke=Uf();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Cr("canvas")),Ms.width=e.width,Ms.height=e.height;let s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(di(t[i]/255)*255):t[i]=di(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ff=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ql(s[a].image)):r.push(Ql(s[a]))}else r=Ql(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Of=0,ec=new z,hn=class n extends Qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Jn,s=Jn,r=qt,a=Gi,l=An,o=yn,c=n.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Js(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ao:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ao:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Pc;hn.DEFAULT_ANISOTROPY=1;var Yc=class Yc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],h=o[4],d=o[8],u=o[1],p=o[5],_=o[9],b=o[2],m=o[6],f=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,v=(p+1)/2,x=(f+1)/2,M=(h+u)/4,S=(d+b)/4,g=(_+m)/4;return C>v&&C>x?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=M/i,r=S/i):v>x?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=g/s):x<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),i=S/r,s=g/r),this.set(i,s,r,t),this}let E=Math.sqrt((m-_)*(m-_)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(d-b)/E,this.z=(u-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yc.prototype.isVector4=!0;var Mt=Yc,uo=class extends Qn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new hn(s),a=i.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wt=class extends uo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rr=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Po=class Po{constructor(e,t,i,s,r,a,l,o,c,h,d,u,p,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,h,d,u,p,_,b,m)}set(e,t,i,s,r,a,l,o,c,h,d,u,p,_,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=_,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Po().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,_=l*h,b=l*d;t[0]=o*h,t[4]=-o*d,t[8]=c,t[1]=p+_*c,t[5]=u-b*c,t[9]=-l*o,t[2]=b-u*c,t[6]=_+p*c,t[10]=a*o}else if(e.order==="YXZ"){let u=o*h,p=o*d,_=c*h,b=c*d;t[0]=u+b*l,t[4]=_*l-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-l,t[2]=p*l-_,t[6]=b+u*l,t[10]=a*o}else if(e.order==="ZXY"){let u=o*h,p=o*d,_=c*h,b=c*d;t[0]=u-b*l,t[4]=-a*d,t[8]=_+p*l,t[1]=p+_*l,t[5]=a*h,t[9]=b-u*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let u=a*h,p=a*d,_=l*h,b=l*d;t[0]=o*h,t[4]=_*c-p,t[8]=u*c+b,t[1]=o*d,t[5]=b*c+u,t[9]=p*c-_,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let u=a*o,p=a*c,_=l*o,b=l*c;t[0]=o*h,t[4]=b-u*d,t[8]=_*d+p,t[1]=d,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*d+_,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*o,p=a*c,_=l*o,b=l*c;t[0]=o*h,t[4]=-d,t[8]=c*h,t[1]=u*d+b,t[5]=a*h,t[9]=p*d-_,t[2]=_*d-p,t[6]=l*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kf,e,Bf)}lookAt(e,t,i){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ci.crossVectors(i,fn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ci.crossVectors(i,fn)),Ci.normalize(),Pa.crossVectors(fn,Ci),s[0]=Ci.x,s[4]=Pa.x,s[8]=fn.x,s[1]=Ci.y,s[5]=Pa.y,s[9]=fn.y,s[2]=Ci.z,s[6]=Pa.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],_=i[2],b=i[6],m=i[10],f=i[14],E=i[3],C=i[7],v=i[11],x=i[15],M=s[0],S=s[4],g=s[8],w=s[12],R=s[1],P=s[5],I=s[9],k=s[13],L=s[2],B=s[6],j=s[10],K=s[14],N=s[3],F=s[7],W=s[11],H=s[15];return r[0]=a*M+l*R+o*L+c*N,r[4]=a*S+l*P+o*B+c*F,r[8]=a*g+l*I+o*j+c*W,r[12]=a*w+l*k+o*K+c*H,r[1]=h*M+d*R+u*L+p*N,r[5]=h*S+d*P+u*B+p*F,r[9]=h*g+d*I+u*j+p*W,r[13]=h*w+d*k+u*K+p*H,r[2]=_*M+b*R+m*L+f*N,r[6]=_*S+b*P+m*B+f*F,r[10]=_*g+b*I+m*j+f*W,r[14]=_*w+b*k+m*K+f*H,r[3]=E*M+C*R+v*L+x*N,r[7]=E*S+C*P+v*B+x*F,r[11]=E*g+C*I+v*j+x*W,r[15]=E*w+C*k+v*K+x*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],_=e[3],b=e[7],m=e[11],f=e[15],E=o*p-c*u,C=l*p-c*d,v=l*u-o*d,x=a*p-c*h,M=a*u-o*h,S=a*d-l*h;return t*(b*E-m*C+f*v)-i*(_*E-m*x+f*M)+s*(_*C-b*x+f*S)-r*(_*v-b*M+m*S)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],_=e[12],b=e[13],m=e[14],f=e[15],E=t*l-i*a,C=t*o-s*a,v=t*c-r*a,x=i*o-s*l,M=i*c-r*l,S=s*c-r*o,g=h*b-d*_,w=h*m-u*_,R=h*f-p*_,P=d*m-u*b,I=d*f-p*b,k=u*f-p*m,L=E*k-C*I+v*P+x*R-M*w+S*g;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=(l*k-o*I+c*P)*B,e[1]=(s*I-i*k-r*P)*B,e[2]=(b*S-m*M+f*x)*B,e[3]=(u*M-d*S-p*x)*B,e[4]=(o*R-a*k-c*w)*B,e[5]=(t*k-s*R+r*w)*B,e[6]=(m*v-_*S-f*C)*B,e[7]=(h*S-u*v+p*C)*B,e[8]=(a*I-l*R+c*g)*B,e[9]=(i*R-t*I-r*g)*B,e[10]=(_*M-b*v+f*E)*B,e[11]=(d*v-h*M-p*E)*B,e[12]=(l*w-a*P-o*g)*B,e[13]=(t*P-i*w+s*g)*B,e[14]=(b*C-_*x-m*E)*B,e[15]=(h*x-d*C+u*E)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,d=l+l,u=r*c,p=r*h,_=r*d,b=a*h,m=a*d,f=l*d,E=o*c,C=o*h,v=o*d,x=i.x,M=i.y,S=i.z;return s[0]=(1-(b+f))*x,s[1]=(p+v)*x,s[2]=(_-C)*x,s[3]=0,s[4]=(p-v)*M,s[5]=(1-(u+f))*M,s[6]=(m+E)*M,s[7]=0,s[8]=(_+C)*S,s[9]=(m-E)*S,s[10]=(1-(u+b))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),l=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let c=1/a,h=1/l,d=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=kn,o=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),_,b;if(o)_=r/(a-r),b=a*r/(a-r);else if(l===kn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===Ar)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=kn,o=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),_,b;if(o)_=1/(a-r),b=a/(a-r);else if(l===kn)_=-2/(a-r),b=-(a+r)/(a-r);else if(l===Ar)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Po.prototype.isMatrix4=!0;var St=Po,Ss=new z,Dn=new St,kf=new z(0,0,0),Bf=new z(1,1,1),Ci=new z,Pa=new z,fn=new z,ch=new St,uh=new ei,Di=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zf=0,hh=new z,ws=new ei,oi=new St,Ia=new z,vr=new z,Vf=new z,Hf=new ei,dh=new z(1,0,0),ph=new z(0,1,0),fh=new z(0,0,1),mh={type:"added"},Gf={type:"removed"},Ts={type:"childadded",child:null},tc={type:"childremoved",child:null},gn=class n extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Di,i=new ei,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ze}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ia.copy(e):Ia.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(vr,Ia,this.up):oi.lookAt(Ia,vr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(oi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gf),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),_=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new z(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wf={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Wf)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},La={h:0,s:0,l:0};function nc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=Vc(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=nc(a,r,e+1/3),this.g=nc(a,r,e),this.b=nc(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=ud[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ke.workingToColorSpace(Qt.copy(this),e),Math.round(et(Qt.r*255,0,255))*65536+Math.round(et(Qt.g*255,0,255))*256+Math.round(et(Qt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case i:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-i)/d+2;break;case r:o=(i-s)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=un){Ke.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(La);let i=Sr(Ri.h,La.h,t),s=Sr(Ri.s,La.s,t),r=Sr(Ri.l,La.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Fe;Fe.NAMES=ud;var Hs=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new z,li=new z,ic=new z,ci=new z,Es=new z,As=new z,gh=new z,sc=new z,rc=new z,ac=new z,oc=new Mt,lc=new Mt,cc=new Mt,Ni=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),li.subVectors(i,t),ic.subVectors(e,t);let a=Un.dot(Un),l=Un.dot(li),o=Un.dot(ic),c=li.dot(li),h=li.dot(ic),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*o-l*h)*u,_=(a*h-l*o)*u;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,ci)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ci.x),o.addScaledVector(a,ci.y),o.addScaledVector(l,ci.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,i),cc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(oc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(cc,r.z),a}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),li.subVectors(e,t),Un.cross(li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Un.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;Es.subVectors(s,i),As.subVectors(r,i),sc.subVectors(e,i);let o=Es.dot(sc),c=As.dot(sc);if(o<=0&&c<=0)return t.copy(i);rc.subVectors(e,s);let h=Es.dot(rc),d=As.dot(rc);if(h>=0&&d<=h)return t.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0)return a=o/(o-h),t.copy(i).addScaledVector(Es,a);ac.subVectors(e,r);let p=Es.dot(ac),_=As.dot(ac);if(_>=0&&p<=_)return t.copy(r);let b=p*c-o*_;if(b<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(i).addScaledVector(As,l);let m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return gh.subVectors(r,s),l=(d-h)/(d-h+(p-_)),t.copy(s).addScaledVector(gh,l);let f=1/(m+b+u);return a=b*f,l=u*f,t.copy(i).addScaledVector(Es,a).addScaledVector(As,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Na.copy(i.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),Da.subVectors(this.max,yr),Cs.subVectors(e.a,yr),Rs.subVectors(e.b,yr),Ps.subVectors(e.c,yr),Pi.subVectors(Rs,Cs),Ii.subVectors(Ps,Rs),ts.subVectors(Cs,Ps);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-ts.z,ts.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,ts.z,0,-ts.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-ts.y,ts.x,0];return!uc(t,Cs,Rs,Ps,Da)||(t=[1,0,0,0,1,0,0,0,1],!uc(t,Cs,Rs,Ps,Da))?!1:(Ua.crossVectors(Pi,Ii),t=[Ua.x,Ua.y,Ua.z],uc(t,Cs,Rs,Ps,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new z,new z,new z,new z,new z,new z,new z,new z],Fn=new z,Na=new Ui,Cs=new z,Rs=new z,Ps=new z,Pi=new z,Ii=new z,ts=new z,yr=new z,Da=new z,Ua=new z,ns=new z;function uc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ns.fromArray(n,r);let l=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),o=e.dot(ns),c=t.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ut=new z,Fa=new Be,$f=0,Pt=class extends Qn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$f++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Us(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Us(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Us(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Us(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Us(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ir=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},qf=new Ui,xr=new z,hc=new z,as=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(hc)),this.expandByPoint(xr.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zf=0,Tn=new St,dc=new gn,Is=new z,mn=new Ui,br=new Ui,Gt=new z,Ot=class n extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_f(e)?Lr:Ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];br.setFromBufferAttribute(l),this.morphTargetsRelative?(Gt.addVectors(mn.min,br.min),mn.expandByPoint(Gt),Gt.addVectors(mn.max,br.max),mn.expandByPoint(Gt)):(mn.expandByPoint(br.min),mn.expandByPoint(br.max))}mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Gt.fromBufferAttribute(l,c),o&&(Is.fromBufferAttribute(e,c),Gt.add(Is)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[];for(let g=0;g<i.count;g++)l[g]=new z,o[g]=new z;let c=new z,h=new z,d=new z,u=new Be,p=new Be,_=new Be,b=new z,m=new z;function f(g,w,R){c.fromBufferAttribute(i,g),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,R),u.fromBufferAttribute(r,g),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,R),h.sub(c),d.sub(c),p.sub(u),_.sub(u);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(b.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),l[g].add(b),l[w].add(b),l[R].add(b),o[g].add(m),o[w].add(m),o[R].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let g=0,w=E.length;g<w;++g){let R=E[g],P=R.start,I=R.count;for(let k=P,L=P+I;k<L;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let C=new z,v=new z,x=new z,M=new z;function S(g){x.fromBufferAttribute(s,g),M.copy(x);let w=l[g];C.copy(w),C.sub(x.multiplyScalar(x.dot(w))).normalize(),v.crossVectors(M,w);let P=v.dot(o[g])<0?-1:1;a.setXYZW(g,C.x,C.y,C.z,P)}for(let g=0,w=E.length;g<w;++g){let R=E[g],P=R.start,I=R.count;for(let k=P,L=P+I;k<L;k+=3)S(e.getX(k+0)),S(e.getX(k+1)),S(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,l=new z,o=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let _=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(i,_),o.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),l.add(h),o.add(h),c.add(h),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),p=0,_=0;for(let b=0,m=o.length;b<m;b++){l.isInterleavedBufferAttribute?p=o[b]*l.data.stride+l.offset:p=o[b]*h;for(let f=0;f<h;f++)u[_++]=c[p++]}return new Pt(u,h,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new z,Xf=new z,Yf=new Ze,On=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pc.subVectors(i,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jf=0,Fi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Zs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new On().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new z,fc=new z,Oa=new z,ka=new z,Nr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fc.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),ka.copy(this.origin).sub(fc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),l=ka.dot(this.direction),o=-ka.dot(Oa),c=ka.lengthSq(),h=Math.abs(1-a*a),d,u,p,_;if(h>0)if(d=a*o-l,u=a*l-o,_=r*h,d>=0)if(u>=-_)if(u<=_){let b=1/h;d*=b,u*=b,p=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;else u<=-_?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),p=-d*d+u*(u+2*o)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),p=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fc).addScaledVector(Oa,u),p}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-u.z)*d,o=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,o=(e.min.z-u.z)*d),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,_=t.x-a.x,b=t.y-a.y,m=t.z-a.z,f=i.x-a.x,E=i.y-a.y,C=i.z-a.z,v=Math.abs(o),x=Math.abs(c),M=Math.abs(h),S,g,w,R,P,I,k,L,B,j,K,N;if(v>=x&&v>=M?(w=o,I=d,B=_,N=f,o>=0?(S=c,g=h,R=u,P=p,k=b,L=m,j=E,K=C):(S=h,g=c,R=p,P=u,k=m,L=b,j=C,K=E)):x>=M?(w=c,I=u,B=b,N=E,c>=0?(S=h,g=o,R=p,P=d,k=m,L=_,j=C,K=f):(S=o,g=h,R=d,P=p,k=_,L=m,j=f,K=C)):(w=h,I=p,B=m,N=C,h>=0?(S=o,g=c,R=d,P=u,k=_,L=b,j=f,K=E):(S=c,g=o,R=u,P=d,k=b,L=_,j=E,K=f)),w===0)return null;let F=S/w,W=g/w,H=1/w,ie=R-F*I,le=P-W*I,Ae=k-F*B,Ee=L-W*B,Ge=j-F*N,G=K-W*N,te=Ge*Ee-G*Ae,me=ie*G-le*Ge,Oe=Ae*le-Ee*ie;if(s){if(te<0||me<0||Oe<0)return null}else if((te<0||me<0||Oe<0)&&(te>0||me>0||Oe>0))return null;let Se=te+me+Oe;if(Se===0)return null;let Xe=H*(te*I+me*B+Oe*N);return(Se>0?Xe<0:Xe>0)?null:this.at(Xe/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_h=new St,is=new Nr,Ba=new as,vh=new z,za=new z,Va=new z,Ha=new z,mc=new z,Ga=new z,yh=new z,Wa=new z,ht=class extends gn{constructor(e=new Ot,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Ga.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],d=r[o];h!==0&&(mc.fromBufferAttribute(d,e),a?Ga.addScaledVector(mc,h):Ga.addScaledVector(mc.sub(t),h))}t.add(Ga)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Ba.containsPoint(is.origin)===!1&&(is.intersectSphere(Ba,vh)===null||is.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(_h.copy(r).invert(),is.copy(e.ray).applyMatrix4(_h),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],f=a[m.materialIndex],E=Math.max(m.start,p.start),C=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,x=C;v<x;v+=3){let M=l.getX(v),S=l.getX(v+1),g=l.getX(v+2);s=$a(this,f,e,i,c,h,d,M,S,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=_,f=b;m<f;m+=3){let E=l.getX(m),C=l.getX(m+1),v=l.getX(m+2);s=$a(this,a,e,i,c,h,d,E,C,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],f=a[m.materialIndex],E=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,x=C;v<x;v+=3){let M=v,S=v+1,g=v+2;s=$a(this,f,e,i,c,h,d,M,S,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=_,f=b;m<f;m+=3){let E=m,C=m+1,v=m+2;s=$a(this,a,e,i,c,h,d,E,C,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Kf(n,e,t,i,s,r,a,l){let o;if(e.side===Zt?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===Vi,l),o===null)return null;Wa.copy(l),Wa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:n}}function $a(n,e,t,i,s,r,a,l,o,c){n.getVertexPosition(l,za),n.getVertexPosition(o,Va),n.getVertexPosition(c,Ha);let h=Kf(n,e,t,i,za,Va,Ha,yh);if(h){let d=new z;Ni.getBarycoord(yh,za,Va,Ha,d),s&&(h.uv=Ni.getInterpolatedAttribute(s,l,o,c,d,new Be)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,l,o,c,d,new Be)),a&&(h.normal=Ni.getInterpolatedAttribute(a,l,o,c,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new z,materialIndex:0};Ni.getNormal(za,Va,Ha,u.normal),h.face=u,h.barycoord=d}return h}var po=class extends hn{constructor(e=null,t=1,i=1,s,r,a,l,o,c=Wt,h=Wt,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=new as,jf=new Be(.5,.5),qa=new z,Dr=class{constructor(e=new On,t=new On,i=new On,s=new On,r=new On,a=new On){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=kn,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],_=r[8],b=r[9],m=r[10],f=r[11],E=r[12],C=r[13],v=r[14],x=r[15];if(s[0].setComponents(c-a,p-h,f-_,x-E).normalize(),s[1].setComponents(c+a,p+h,f+_,x+E).normalize(),s[2].setComponents(c+l,p+d,f+b,x+C).normalize(),s[3].setComponents(c-l,p-d,f-b,x-C).normalize(),i)s[4].setComponents(o,u,m,v).normalize(),s[5].setComponents(c-o,p-u,f-m,x-v).normalize();else if(s[4].setComponents(c-o,p-u,f-m,x-v).normalize(),t===kn)s[5].setComponents(c+o,p+u,f+m,x+v).normalize();else if(t===Ar)s[5].setComponents(o,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=jf.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fo=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xh=new St,bc=new Nr,Za=new as,Xa=new z,Gs=class extends gn{constructor(e=new Ot,t=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;xh.copy(s).invert(),bc.copy(e.ray).applyMatrix4(xh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=u,b=p;_<b;_++){let m=c.getX(_);Xa.fromBufferAttribute(d,m),bh(Xa,m,o,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=u,b=p;_<b;_++)Xa.fromBufferAttribute(d,_),bh(Xa,_,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function bh(n,e,t,i,s,r,a){let l=bc.distanceSqToPoint(n);if(l<t){let o=new z;bc.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ur=class extends hn{constructor(e=[],t=Hi,i,s,r,a,l,o,c,h){super(e,t,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Oi=class extends hn{constructor(e,t,i=Hn,s,r,a,l=Wt,o=Wt,c,h=jn,d=1){if(h!==jn&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends Oi{constructor(e,t=Hn,i=Hi,s,r,a=Wt,l=Wt,o,c=jn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ws=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,p=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function _(b,m,f,E,C,v,x,M,S,g,w){let R=v/S,P=x/g,I=v/2,k=x/2,L=M/2,B=S+1,j=g+1,K=0,N=0,F=new z;for(let W=0;W<j;W++){let H=W*P-k;for(let ie=0;ie<B;ie++){let le=ie*R-I;F[b]=le*E,F[m]=H*C,F[f]=L,c.push(F.x,F.y,F.z),F[b]=0,F[m]=0,F[f]=M>0?1:-1,h.push(F.x,F.y,F.z),d.push(ie/S),d.push(1-W/g),K+=1}}for(let W=0;W<g;W++)for(let H=0;H<S;H++){let ie=u+H+B*W,le=u+H+B*(W+1),Ae=u+(H+1)+B*(W+1),Ee=u+(H+1)+B*W;o.push(ie,le,Ee),o.push(le,Ae,Ee),N+=6}l.addGroup(p,N,w),p+=N,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Or=class n extends Ot{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new z,h=new Be;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,o.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var fi=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,d=e/l,u=t/o,p=[],_=[],b=[],m=[];for(let f=0;f<h;f++){let E=f*u-a;for(let C=0;C<c;C++){let v=C*d-r;_.push(v,-E,0),b.push(0,0,1),m.push(C/l),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let E=0;E<l;E++){let C=E+c*f,v=E+c*(f+1),x=E+1+c*(f+1),M=E+1+c*f;p.push(C,v,M),p.push(v,x,M)}this.setIndex(p),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(b,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},kr=class n extends Ot{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let l=[],o=[],c=[],h=[],d=e,u=(t-e)/s,p=new z,_=new Be;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let f=r+m/i*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),o.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,h.push(_.x,_.y)}d+=u}for(let b=0;b<s;b++){let m=b*(i+1);for(let f=0;f<i;f++){let E=f+m,C=E,v=E+i+1,x=E+i+2,M=E+1;l.push(C,v,M),l.push(v,x,M)}}this.setIndex(l),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bn=class n extends Ot{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],d=new z,u=new z,p=[],_=[],b=[],m=[];for(let f=0;f<=i;f++){let E=[],C=f/i,v=a+C*l,x=e*Math.cos(v),M=Math.sqrt(e*e-x*x),S=0;f===0&&a===0?S=.5/t:f===i&&o===Math.PI&&(S=-.5/t);for(let g=0;g<=t;g++){let w=g/t,R=s+w*r;d.x=-M*Math.cos(R),d.y=x,d.z=M*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),m.push(w+S,1-C),E.push(c++)}h.push(E)}for(let f=0;f<i;f++)for(let E=0;E<t;E++){let C=h[f][E+1],v=h[f][E],x=h[f+1][E],M=h[f+1][E+1];(f!==0||a>0)&&p.push(C,v,M),(f!==i-1||o<Math.PI)&&p.push(v,x,M)}this.setIndex(p),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(b,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Mh(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Mh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let i=us(n[t]);for(let s in i)e[s]=i[s]}return e}function Mh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var _i={clone:us,merge:tn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$s=class extends st{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var go=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ki=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vo=class extends ki{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case yc:r=e,l=2*t-i;break;case xc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case yc:a=e,o=2*i-t;break;case xc:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(i-t)/(s-t),b=_*_,m=b*_,f=-u*m+2*u*b-u*_,E=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*_+1,C=(-1-p)*m+(1.5+p)*b+.5*_,v=p*m-p*b;for(let x=0;x!==l;++x)r[x]=f*a[h+x]+E*a[c+x]+C*a[o+x]+v*a[d+x];return r}},yo=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},xo=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends ki{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(i-t)/(s-t),b=1-_;for(let m=0;m!==l;++m)r[m]=a[c+m]*b+a[o+m]*_;return r}let u=l*2,p=e-1;for(let _=0;_!==l;++_){let b=a[c+_],m=a[o+_],f=p*u+_*2,E=d[f],C=d[f+1],v=e*u+_*2,x=h[v],M=h[v+1],S=im(i,t,E,x,s);r[_]=hd(S,b,C,M,m)}return r}};function hd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function nm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function im(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=hd(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=nm(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var _n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),gc(e.settings)&&(i.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break;case _c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;gc(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){We("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){We("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&vf(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ka,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let d=l*i,u=d-i,p=d+i;for(let _=0;_!==i;++_){let b=t[d+_];if(b!==t[u+_]||b!==t[p+_]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let d=l*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,gc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=lo;var Bi=class extends _n{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=wr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};Mo.prototype.ValueTypeName="color";var So=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};So.prototype.ValueTypeName="number";var wo=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)ei.slerpFlat(r,0,a,c-l,a,c,o);return r}},Br=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends _n{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=wr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};To.prototype.ValueTypeName="vector";var Eo=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new Eo,Ao=class{constructor(e){this.manager=e!==void 0?e:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=new z,Ja=new ei,Yn=new z,zr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ya,Ja,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Ja,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ya,Ja,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Ja,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new z,wh=new Be,Th=new Be,en=class extends zr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Th),t.subVectors(Th,wh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mi=class extends zr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ns=-90,Ds=1,Co=class extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ns,Ds,e,t);s.layers=this.layers,this.add(s);let r=new en(Ns,Ds,e,t);r.layers=this.layers,this.add(r);let a=new en(Ns,Ds,e,t);a.layers=this.layers,this.add(a);let l=new en(Ns,Ds,e,t);l.layers=this.layers,this.add(l);let o=new en(Ns,Ds,e,t);o.layers=this.layers,this.add(o);let c=new en(Ns,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Ro=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Vr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function sm(){this._document.hidden===!1&&this.reset()}var Gc="\\[\\]\\.:\\/",rm=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",am="[^"+Gc.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Wc),lm=/(WCOD+)?/.source.replace("WCOD",am),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),hm=new RegExp("^"+om+lm+cm+um+"$"),dm=["material","materials","bones","map"],Mc=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(e){let t=hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Mc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var Jc=class Jc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Jc.prototype.isMatrix2=!0;var Sc=Jc;function $c(n,e,t,i){let s=pm(i);switch(t){case Uc:return n*e;case Oc:return n*e/s.components*s.byteLength;case Oo:return n*e/s.components*s.byteLength;case $i:return n*e*2/s.components*s.byteLength;case ko:return n*e*2/s.components*s.byteLength;case Fc:return n*e*3/s.components*s.byteLength;case An:return n*e*4/s.components*s.byteLength;case Bo:return n*e*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Go:return Math.max(n,16)*Math.max(e,8)/4;case zo:case Ho:return Math.max(n,8)*Math.max(e,8)/2;case Wo:case $o:case Zo:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case ta:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ul:case hl:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pl:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case na:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(n){switch(n){case yn:case Ic:return{byteLength:1,components:1};case Xs:case Lc:case kt:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Hn:case Do:case Gn:return{byteLength:4,components:1};case Nc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Dd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function mm(n){let e=new WeakMap;function t(l,o){let c=l.array,h=l.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(o,u),n.bufferData(o,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,o,c){let h=o.array,d=o.updateRanges;if(n.bindBuffer(c,l),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){let _=d[u],b=d[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++u,d[u]=b)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let b=d[p];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=e.get(l);o&&(n.deleteBuffer(o.buffer),e.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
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
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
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
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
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
}`,_0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,O0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,Je={alphahash_fragment:gm,alphahash_pars_fragment:_m,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:xm,alphatest_pars_fragment:bm,aomap_fragment:Mm,aomap_pars_fragment:Sm,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Em,beginnormal_vertex:Am,bsdfs:Cm,iridescence_fragment:Rm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Dm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:km,common:Bm,cube_uv_reflection_fragment:zm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:$m,colorspace_fragment:qm,colorspace_pars_fragment:Zm,envmap_fragment:Xm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:lg,envmap_vertex:jm,fog_vertex:Qm,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:ag,lights_pars_begin:og,lights_toon_fragment:cg,lights_toon_pars_fragment:ug,lights_phong_fragment:hg,lights_phong_pars_fragment:dg,lights_physical_fragment:pg,lights_physical_pars_fragment:fg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:_g,lightprobes_pars_fragment:vg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:Mg,map_fragment:Sg,map_pars_fragment:wg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Rg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ng,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Og,normal_vertex:kg,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Gg,opaque_fragment:Wg,packing:$g,premultiplied_alpha_fragment:qg,project_vertex:Zg,dithering_fragment:Xg,dithering_pars_fragment:Yg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:u0,transmission_pars_fragment:h0,uv_pars_fragment:d0,uv_pars_vertex:p0,uv_vertex:f0,worldpos_vertex:m0,background_vert:g0,background_frag:_0,backgroundCube_vert:v0,backgroundCube_frag:y0,cube_vert:x0,cube_frag:b0,depth_vert:M0,depth_frag:S0,distance_vert:w0,distance_frag:T0,equirect_vert:E0,equirect_frag:A0,linedashed_vert:C0,linedashed_frag:R0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:N0,meshmatcap_vert:D0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:k0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:V0,meshtoon_vert:H0,meshtoon_frag:G0,points_vert:W0,points_frag:$0,shadow_vert:q0,shadow_frag:Z0,sprite_vert:X0,sprite_frag:Y0},ye={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ni={basic:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:tn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:tn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:tn([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:tn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:tn([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:tn([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:tn([ye.common,ye.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:tn([ye.lights,ye.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ni.physical={uniforms:tn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var vl={r:0,b:0,g:0},J0=new St,Ud=new Ze;Ud.set(-1,0,0,0,1,0,0,0,1);function K0(n,e,t,i,s,r){let a=new Fe(0),l=s===!0?0:1,o,c,h=null,d=0,u=null;function p(E){let C=E.isScene===!0?E.background:null;if(C&&C.isTexture){let v=E.backgroundBlurriness>0;C=e.get(C,v)}return C}function _(E){let C=!1,v=p(E);v===null?m(a,l):v&&v.isColor&&(m(v,1),C=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(E,C){let v=p(C);v&&(v.isCubeTexture||v.mapping===Yr)?(c===void 0&&(c=new ht(new Ws(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:us(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(C.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ud),c.material.toneMapped=Ke.getTransfer(v.colorSpace)!==ot,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new ht(new fi(2,2),new st({name:"BackgroundMaterial",uniforms:us(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.toneMapped=Ke.getTransfer(v.colorSpace)!==ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function m(E,C){E.getRGB(vl,Hc(n)),t.buffers.color.setClear(vl.r,vl.g,vl.b,C,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,C=1){a.set(E),l=C,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(a,l)},render:_,addToRenderList:b,dispose:f}}function j0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(P,I,k,L,B){let j=!1,K=d(P,L,k,I);r!==K&&(r=K,c(r.object)),j=p(P,L,k,B),j&&_(P,L,k,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(P,I,k,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function o(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,I,k,L){let B=L.wireframe===!0,j=i[I.id];j===void 0&&(j={},i[I.id]=j);let K=P.isInstancedMesh===!0?P.id:0,N=j[K];N===void 0&&(N={},j[K]=N);let F=N[k.id];F===void 0&&(F={},N[k.id]=F);let W=F[B];return W===void 0&&(W=u(o()),F[B]=W),W}function u(P){let I=[],k=[],L=[];for(let B=0;B<t;B++)I[B]=0,k[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:L,object:P,attributes:{},index:null}}function p(P,I,k,L){let B=r.attributes,j=I.attributes,K=0,N=k.getAttributes();for(let F in N)if(N[F].location>=0){let H=B[F],ie=j[F];if(ie===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor)),H===void 0||H.attribute!==ie||ie&&H.data!==ie.data)return!0;K++}return r.attributesNum!==K||r.index!==L}function _(P,I,k,L){let B={},j=I.attributes,K=0,N=k.getAttributes();for(let F in N)if(N[F].location>=0){let H=j[F];H===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(H=P.instanceColor));let ie={};ie.attribute=H,H&&H.data&&(ie.data=H.data),B[F]=ie,K++}r.attributes=B,r.attributesNum=K,r.index=L}function b(){let P=r.newAttributes;for(let I=0,k=P.length;I<k;I++)P[I]=0}function m(P){f(P,0)}function f(P,I){let k=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;k[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),B[P]!==I&&(n.vertexAttribDivisor(P,I),B[P]=I)}function E(){let P=r.newAttributes,I=r.enabledAttributes;for(let k=0,L=I.length;k<L;k++)I[k]!==P[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function C(P,I,k,L,B,j,K){K===!0?n.vertexAttribIPointer(P,I,k,B,j):n.vertexAttribPointer(P,I,k,L,B,j)}function v(P,I,k,L){b();let B=L.attributes,j=k.getAttributes(),K=I.defaultAttributeValues;for(let N in j){let F=j[N];if(F.location>=0){let W=B[N];if(W===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){let H=W.normalized,ie=W.itemSize,le=e.get(W);if(le===void 0)continue;let Ae=le.buffer,Ee=le.type,Ge=le.bytesPerElement,G=Ee===n.INT||Ee===n.UNSIGNED_INT||W.gpuType===Do;if(W.isInterleavedBufferAttribute){let te=W.data,me=te.stride,Oe=W.offset;if(te.isInstancedInterleavedBuffer){for(let Se=0;Se<F.locationSize;Se++)f(F.location+Se,te.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Se=0;Se<F.locationSize;Se++)m(F.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let Se=0;Se<F.locationSize;Se++)C(F.location+Se,ie/F.locationSize,Ee,H,me*Ge,(Oe+ie/F.locationSize*Se)*Ge,G)}else{if(W.isInstancedBufferAttribute){for(let te=0;te<F.locationSize;te++)f(F.location+te,W.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let te=0;te<F.locationSize;te++)m(F.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let te=0;te<F.locationSize;te++)C(F.location+te,ie/F.locationSize,Ee,H,ie*Ge,ie/F.locationSize*te*Ge,G)}}else if(K!==void 0){let H=K[N];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(F.location,H);break;case 3:n.vertexAttrib3fv(F.location,H);break;case 4:n.vertexAttrib4fv(F.location,H);break;default:n.vertexAttrib1fv(F.location,H)}}}}E()}function x(){w();for(let P in i){let I=i[P];for(let k in I){let L=I[k];for(let B in L){let j=L[B];for(let K in j)h(j[K].object),delete j[K];delete L[B]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let I=i[P.id];for(let k in I){let L=I[k];for(let B in L){let j=L[B];for(let K in j)h(j[K].object),delete j[K];delete L[B]}}delete i[P.id]}function S(P){for(let I in i){let k=i[I];for(let L in k){let B=k[L];if(B[P.id]===void 0)continue;let j=B[P.id];for(let K in j)h(j[K].object),delete j[K];delete B[P.id]}}}function g(P){for(let I in i){let k=i[I],L=P.isInstancedMesh===!0?P.id:0,B=k[L];if(B!==void 0){for(let j in B){let K=B[j];for(let N in K)h(K[N].object),delete K[N];delete B[j]}delete k[L],Object.keys(k).length===0&&delete i[I]}}}function w(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:R,dispose:x,releaseStatesOfGeometry:M,releaseStatesOfObject:g,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:m,disableUnusedAttributes:E}}function Q0(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),t.update(c,i,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function e_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==An&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let g=S===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==yn&&S!==Gn&&!g&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:v,maxSamples:x,samples:M}}function t_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new On,l=new Ze,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let _=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let E=r?0:i,C=E*4,v=f.clippingState||null;o.value=v,v=h(_,u,C,p);for(let x=0;x!==C;++x)v[x]=t[x];f.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,_){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=o.value,_!==!0||m===null){let f=p+b*4,E=u.matrixWorldInverse;l.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let C=0,v=p;C!==b;++C,v+=4)a.copy(d[C]).applyMatrix4(E,l),a.normal.toArray(m,v),m[v+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var js=4,n_=6,i_=20,s_=256,ia=new mi,pd=new Fe,Kc=null,jc=0,Qc=0,eu=!1,r_=new z,hs=new z,xl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=r_}=r;Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o,l),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,jc,Qc),this._renderer.xr.enabled=eu,e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:kt,format:An,colorSpace:Tr,depthBuffer:!1},s=fd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=a_(r)),this._blurMaterial=l_(r,e,t),this._ggxMaterial=o_(r,e,t)}return s}_compileMaterial(e){let t=new ht(new Ot,e);this._renderer.compile(t,ia)}_sceneToCubeUV(e,t,i,s,r){let o=new en(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(pd),d.toneMapping=Vn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new Ws,new pi({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,f=!1,E=e.background;E?E.isColor&&(m.color.copy(E),e.background=null,f=!0):(m.color.copy(pd),f=!0);for(let C=0;C<6;C++){let v=C%3;v===0?(o.up.set(0,c[C],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x+h[C],r.y,r.z)):v===1?(o.up.set(0,0,c[C]),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y+h[C],r.z)):(o.up.set(0,c[C],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y,r.z+h[C]));let x=this._cubeSize;Ks(s,v*x,C>2?x:0,x,x),d.setRenderTarget(s),f&&d.render(b,o),d.render(e,o)}d.toneMapping=p,d.autoClear=u,e.background=E}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Hi||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let l=r.uniforms;l.envMap.value=e;let o=this._cubeSize;Ks(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,ia)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[i];l.material=a;let o=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:_}=this,b=this._sizeLods[i],m=3*b*(i>_-js?i-_+js:0),f=4*(this._cubeSize-b);o.envMap.value=e.texture,o.roughness.value=p,o.mipInt.value=_-t,Ks(r,m,f,3*b,2*b),s.setRenderTarget(r),s.render(l,ia),o.envMap.value=r.texture,o.roughness.value=0,o.mipInt.value=_-i,Ks(e,m,f,3*b,2*b),s.setRenderTarget(e),s.render(l,ia)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,l=this._blurMaterial,o=this._lodMeshes[s];o.material=l;let c=l.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-js?s-this._lodMax+js:0),u=4*(this._cubeSize-h);Ks(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(o,ia)}};function a_(n){let e=[],t=[],i=n,s=n-js+1+n_;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let l=1/(a-2),o=-l,c=1+l,h=[o,o,c,o,c,c,o,o,c,c,o,c],d=6,u=6,p=3,_=new Float32Array(p*u*d),b=new Float32Array(p*u*d);for(let f=0;f<d;f++){let E=f%3*2/3-1,C=f>2?0:-1,v=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(v,p*u*f);for(let x=0;x<u;x++){let M=h[x*2]*2-1,S=h[x*2+1]*2-1;f===0?hs.set(1,S,M):f===1?hs.set(-M,1,-S):f===2?hs.set(-M,S,1):f===3?hs.set(-1,S,-M):f===4?hs.set(-M,-1,S):hs.set(M,S,-1),hs.toArray(b,(f*u+x)*p)}}let m=new Ot;m.setAttribute("position",new Pt(_,p)),m.setAttribute("outputDirection",new Pt(b,p)),t.push(new ht(m,null)),i>js&&i--}return{lodMeshes:t,sizeLods:e}}function fd(n,e,t){let i=new wt(n,e,t);return i.texture.mapping=Yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ks(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function o_(n,e,t){return new st({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:s_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function l_(n,e,t){return new st({name:"SphericalGaussianBlur",defines:{SAMPLES:i_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function md(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function gd(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Sl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var bl=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:En});r.uniforms.tEquirect.value=t;let a=new ht(s,r),l=t.minFilter;return t.minFilter===Gi&&(t.minFilter=qt),new Co(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function c_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Io||p===Lo)if(e.has(u)){let _=e.get(u).texture;return l(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new bl(_.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),l(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,_=p===Io||p===Lo,b=p===Hi||p===cs;if(_||b){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new xl(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let E=u.image;return _&&E&&E.height>0||b&&E&&o(E)?(i===null&&(i=new xl(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,p){return p===Io?u.mapping=Hi:p===Lo&&(u.mapping=cs),u}function o(u){let p=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function u_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rs("WebGLRenderer: "+i+" extension not supported."),s}}}function h_(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function o(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,_=d.attributes.position,b=0;if(_===void 0)return;if(p!==null){let E=p.array;b=p.version;for(let C=0,v=E.length;C<v;C+=3){let x=E[C+0],M=E[C+1],S=E[C+2];u.push(x,M,M,S,S,x)}}else{let E=_.array;b=_.version;for(let C=0,v=E.length/3-1;C<v;C+=3){let x=C+0,M=C+1,S=C+2;u.push(x,M,M,S,S,x)}}let m=new(_.count>=65535?Lr:Ir)(u,1);m.version=b;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:l,update:o,getWireframeAttribute:h}}function d_(n,e,t){let i;function s(d){i=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let b=0;for(let m=0;m<p;m++)b+=u[m];t.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function p_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function f_(n,e,t){let i=new WeakMap,s=new Mt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==d){let w=function(){S.dispose(),i.delete(l),l.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],C=0;p===!0&&(C=1),_===!0&&(C=2),b===!0&&(C=3);let v=l.attributes.position.count*C,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*x*4*d),S=new Rr(M,v,x,d);S.type=Gn,S.needsUpdate=!0;let g=C*4;for(let R=0;R<d;R++){let P=m[R],I=f[R],k=E[R],L=v*x*4*R;for(let B=0;B<P.count;B++){let j=B*g;p===!0&&(s.fromBufferAttribute(P,B),M[L+j+0]=s.x,M[L+j+1]=s.y,M[L+j+2]=s.z,M[L+j+3]=0),_===!0&&(s.fromBufferAttribute(I,B),M[L+j+4]=s.x,M[L+j+5]=s.y,M[L+j+6]=s.z,M[L+j+7]=0),b===!0&&(s.fromBufferAttribute(k,B),M[L+j+8]=s.x,M[L+j+9]=s.y,M[L+j+10]=s.z,M[L+j+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new Be(v,x)},i.set(l,u),l.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let _=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",_),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function m_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var g_={[Gr]:"LINEAR_TONE_MAPPING",[Wr]:"REINHARD_TONE_MAPPING",[$r]:"CINEON_TONE_MAPPING",[ls]:"ACES_FILMIC_TONE_MAPPING",[Zr]:"AGX_TONE_MAPPING",[Xr]:"NEUTRAL_TONE_MAPPING",[qr]:"CUSTOM_TONE_MAPPING"};function __(n,e,t,i,s,r){let a=new wt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=new Ot;c.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new yt([0,2,0,0,2,0],2));let h=new $s({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(c,h),u=new mi(-1,1,1,-1,0,1),p=null,_=null,b=!1,m,f=null,E=[],C=!1;this.setSize=function(v,x){a.setSize(v,x),l!==null&&l.setSize(v,x),o!==null&&o.setSize(v,x);for(let M=0;M<E.length;M++){let S=E[M];S.setSize&&S.setSize(v,x)}},this.setEffects=function(v){E=v,C=E.length>0&&E[0].isRenderPass===!0;let x=a.width,M=a.height;E.length>0&&l===null&&(l=new wt(x,M,{type:kt,depthBuffer:!1,stencilBuffer:!1}),o=new wt(x,M,{type:kt,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<E.length;S++){let g=E[S];g.setSize&&g.setSize(x,M)}},this.begin=function(v,x){if(b||v.toneMapping===Vn&&E.length===0)return!1;if(f=x,x!==null){let M=x.width,S=x.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return C===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Vn,!0},this.hasRenderPass=function(){return C},this.end=function(v,x){v.toneMapping=m,b=!0;let M=a,S=l;for(let g=0;g<E.length;g++){let w=E[g];w.enabled!==!1&&(w.render(v,S,M,x),w.needsSwap!==!1&&(M=S,S=S===l?o:l))}if(p!==v.outputColorSpace||_!==v.toneMapping){p=v.outputColorSpace,_=v.toneMapping,h.defines={},Ke.getTransfer(p)===ot&&(h.defines.SRGB_TRANSFER="");let g=g_[_];g&&(h.defines[g]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(f),v.render(d,u),f=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c.dispose(),h.dispose()}}var Fd=new hn,iu=new Oi(1,1),Od=new Rr,kd=new ho,Bd=new Ur,_d=[],vd=[],yd=new Float32Array(16),xd=new Float32Array(9),bd=new Float32Array(4);function er(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wl(n,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function v_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),zt(t,i)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;xd.set(i),n.uniformMatrix3fv(this.addr,!1,xd),zt(t,i)}}function w_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;yd.set(i),n.uniformMatrix4fv(this.addr,!1,yd),zt(t,i)}}function T_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function R_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function N_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(iu.compareFunction=t.isReversedDepthBuffer()?_l:gl,r=iu):r=Fd,t.setTexture2D(e||r,s)}function D_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||kd,s)}function U_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Bd,s)}function F_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Od,s)}function O_(n){switch(n){case 5126:return v_;case 35664:return y_;case 35665:return x_;case 35666:return b_;case 35674:return M_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return A_;case 35669:case 35673:return C_;case 5125:return R_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}function k_(n,e){n.uniform1fv(this.addr,e)}function B_(n,e){let t=er(e,this.size,2);n.uniform2fv(this.addr,t)}function z_(n,e){let t=er(e,this.size,3);n.uniform3fv(this.addr,t)}function V_(n,e){let t=er(e,this.size,4);n.uniform4fv(this.addr,t)}function H_(n,e){let t=er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function G_(n,e){let t=er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W_(n,e){let t=er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $_(n,e){n.uniform1iv(this.addr,e)}function q_(n,e){n.uniform2iv(this.addr,e)}function Z_(n,e){n.uniform3iv(this.addr,e)}function X_(n,e){n.uniform4iv(this.addr,e)}function Y_(n,e){n.uniform1uiv(this.addr,e)}function J_(n,e){n.uniform2uiv(this.addr,e)}function K_(n,e){n.uniform3uiv(this.addr,e)}function j_(n,e){n.uniform4uiv(this.addr,e)}function Q_(n,e,t){let i=this.cache,s=e.length,r=wl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=iu:a=Fd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function ev(n,e,t){let i=this.cache,s=e.length,r=wl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kd,r[a])}function tv(n,e,t){let i=this.cache,s=e.length,r=wl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Bd,r[a])}function nv(n,e,t){let i=this.cache,s=e.length,r=wl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Od,r[a])}function iv(n){switch(n){case 5126:return k_;case 35664:return B_;case 35665:return z_;case 35666:return V_;case 35674:return H_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return $_;case 35667:case 35671:return q_;case 35668:case 35672:return Z_;case 35669:case 35673:return X_;case 5125:return Y_;case 36294:return J_;case 36295:return K_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}var su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=O_(t.type)}},ru=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Md(n,e){n.seq.push(e),n.map[e.id]=e}function sv(n,e,t){let i=n.name,s=i.length;for(tu.lastIndex=0;;){let r=tu.exec(i),a=tu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Md(t,c===void 0?new su(l,n,e):new ru(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new au(l),Md(t,d)),t=d}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);sv(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Sd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var rv=37297,av=0;function ov(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var wd=new Ze;function lv(n){Ke._getMatrix(wd,Ke.workingColorSpace,n);let e=`mat3( ${wd.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case Er:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Td(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ov(n.getShaderSource(e),l)}else return r}function cv(n,e){let t=lv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var uv={[Gr]:"Linear",[Wr]:"Reinhard",[$r]:"Cineon",[ls]:"ACESFilmic",[Zr]:"AgX",[Xr]:"Neutral",[qr]:"Custom"};function hv(n,e){let t=uv[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yl=new z;function dv(){Ke.getLuminanceCoefficients(yl);let n=yl.x.toFixed(4),e=yl.y.toFixed(4),t=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function fv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function ra(n){return n!==""}function Ed(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(n){return n.replace(gv,vv)}var _v=new Map;function vv(n,e){let t=Je[e];if(t===void 0){let i=_v.get(e);if(i!==void 0)t=Je[i],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ou(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(n){return n.replace(yv,xv)}function xv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var bv={[Hr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Mv(n){return bv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[Hi]:"ENVMAP_TYPE_CUBE",[cs]:"ENVMAP_TYPE_CUBE",[Yr]:"ENVMAP_TYPE_CUBE_UV"};function wv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Sv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Tv={[cs]:"ENVMAP_MODE_REFRACTION"};function Ev(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[Xh]:"ENVMAP_BLENDING_ADD"};function Cv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Av[n.combine]||"ENVMAP_BLENDING_NONE"}function Rv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Pv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Mv(t),c=wv(t),h=Ev(t),d=Cv(t),u=Rv(t),p=pv(t),_=fv(r),b=s.createProgram(),m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ra).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ra).join(`
`),f.length>0&&(f+=`
`)):(m=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),f=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Vn?hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=ou(a),a=Ed(a,t),a=Ad(a,t),l=ou(l),l=Ed(l,t),l=Ad(l,t),a=Cd(a),l=Cd(l),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let C=E+m+a,v=E+f+l,x=Sd(s,s.VERTEX_SHADER,C),M=Sd(s,s.FRAGMENT_SHADER,v);s.attachShader(b,x),s.attachShader(b,M),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function S(P){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(b)||"",k=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(M)||"",B=I.trim(),j=k.trim(),K=L.trim(),N=!0,F=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,x,M);else{let W=Td(s,x,"vertex"),H=Td(s,M,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+W+`
`+H)}else B!==""?He("WebGLProgram: Program Info Log:",B):(j===""||K==="")&&(F=!1);F&&(P.diagnostics={runnable:N,programLog:B,vertexShader:{log:j,prefix:m},fragmentShader:{log:K,prefix:f}})}s.deleteShader(x),s.deleteShader(M),g=new Qs(s,b),w=mv(s,b)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(b,rv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=av++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=M,this}var Iv=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cu(e),t.set(e,i)),i}},cu=class{constructor(e){this.id=Iv++,this.code=e,this.usedTimes=0}};function Lv(n){return n===$i||n===ta||n===na}function Nv(n,e,t,i,s,r){let a=new Pr,l=new lu,o=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return o.add(g),g===0?"uv":`uv${g}`}function b(g,w,R,P,I,k){let L=P.fog,B=I.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||j,K),F=N&&N.mapping===Yr?N.image.height:null,W=p[g.type];g.precision!==null&&(u=i.getMaxPrecision(g.precision),u!==g.precision&&He("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let H=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=H!==void 0?H.length:0,le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let Ae,Ee,Ge,G;if(W){let nt=ni[W];Ae=nt.vertexShader,Ee=nt.fragmentShader}else{Ae=g.vertexShader,Ee=g.fragmentShader;let nt=l.getVertexShaderStage(g),it=l.getFragmentShaderStage(g);l.update(g,nt,it),Ge=nt.id,G=it.id}let te=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Oe=I.isInstancedMesh===!0,Se=I.isBatchedMesh===!0,Xe=!!g.map,At=!!g.matcap,ze=!!N,Qe=!!g.aoMap,at=!!g.lightMap,qe=!!g.bumpMap&&g.wireframe===!1,ft=!!g.normalMap,Ct=!!g.displacementMap,Pe=!!g.emissiveMap,tt=!!g.metalnessMap,bt=!!g.roughnessMap,O=g.anisotropy>0,Nt=g.clearcoat>0,lt=g.dispersion>0,A=g.retroreflectivity>0,y=g.iridescence>0,V=g.sheen>0,J=g.transmission>0,ee=O&&!!g.anisotropyMap,he=Nt&&!!g.clearcoatMap,ge=Nt&&!!g.clearcoatNormalMap,$=Nt&&!!g.clearcoatRoughnessMap,Y=y&&!!g.iridescenceMap,re=y&&!!g.iridescenceThicknessMap,xe=V&&!!g.sheenColorMap,ue=V&&!!g.sheenRoughnessMap,ae=!!g.specularMap,Te=!!g.specularColorMap,Ie=!!g.specularIntensityMap,ke=J&&!!g.transmissionMap,D=J&&!!g.thicknessMap,de=!!g.gradientMap,ne=!!g.alphaMap,pe=g.alphaTest>0,_e=!!g.alphaHash,se=!!g.extensions,ce=Vn;g.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ce=n.toneMapping);let ve={shaderID:W,shaderType:g.type,shaderName:g.name,vertexShader:Ae,fragmentShader:Ee,defines:g.defines,customVertexShaderID:Ge,customFragmentShaderID:G,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:Se,batchingColor:Se&&I._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&I.instanceColor!==null,instancingMorph:Oe&&I.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Xe,matcap:At,envMap:ze,envMapMode:ze&&N.mapping,envMapCubeUVHeight:F,aoMap:Qe,lightMap:at,bumpMap:qe,normalMap:ft,displacementMap:Ct,emissiveMap:Pe,normalMapObjectSpace:ft&&g.normalMapType===Kh,normalMapTangentSpace:ft&&g.normalMapType===kc,packedNormalMap:ft&&g.normalMapType===kc&&Lv(g.normalMap.format),metalnessMap:tt,roughnessMap:bt,anisotropy:O,anisotropyMap:ee,clearcoat:Nt,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:$,dispersion:lt,retroreflection:A,iridescence:y,iridescenceMap:Y,iridescenceThicknessMap:re,sheen:V,sheenColorMap:xe,sheenRoughnessMap:ue,specularMap:ae,specularColorMap:Te,specularIntensityMap:Ie,transmission:J,transmissionMap:ke,thicknessMap:D,gradientMap:de,opaque:g.transparent===!1&&g.blending===Zs&&g.alphaToCoverage===!1,alphaMap:ne,alphaTest:pe,alphaHash:_e,combine:g.combine,mapUv:Xe&&_(g.map.channel),aoMapUv:Qe&&_(g.aoMap.channel),lightMapUv:at&&_(g.lightMap.channel),bumpMapUv:qe&&_(g.bumpMap.channel),normalMapUv:ft&&_(g.normalMap.channel),displacementMapUv:Ct&&_(g.displacementMap.channel),emissiveMapUv:Pe&&_(g.emissiveMap.channel),metalnessMapUv:tt&&_(g.metalnessMap.channel),roughnessMapUv:bt&&_(g.roughnessMap.channel),anisotropyMapUv:ee&&_(g.anisotropyMap.channel),clearcoatMapUv:he&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:ue&&_(g.sheenRoughnessMap.channel),specularMapUv:ae&&_(g.specularMap.channel),specularColorMapUv:Te&&_(g.specularColorMap.channel),specularIntensityMapUv:Ie&&_(g.specularIntensityMap.channel),transmissionMapUv:ke&&_(g.transmissionMap.channel),thicknessMapUv:D&&_(g.thicknessMap.channel),alphaMapUv:ne&&_(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ft||O),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Xe||ne),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&g.map.isVideoTexture===!0&&Ke.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===vn,flipSided:g.side===Zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:se&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&g.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ve.vertexUv1s=o.has(1),ve.vertexUv2s=o.has(2),ve.vertexUv3s=o.has(3),o.clear(),ve}function m(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)w.push(R),w.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(f(w,g),E(w,g),w.push(n.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function f(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapCubeUVHeight),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.morphAttributeCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function E(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function C(g){let w=p[g.type],R;if(w){let P=ni[w];R=_i.clone(P.uniforms)}else R=g.uniforms;return R}function v(g,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Pv(n,w,g,s),c.push(R),h.set(w,R)),R}function x(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){l.remove(g)}function S(){l.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:C,acquireProgram:v,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:S}}function Dv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Uv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Pd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Id(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,_,b,m,f){let E=n[e];return E===void 0?(E={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:f},n[e]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=_,E.materialVariant=a(u),E.groupOrder=b,E.renderOrder=u.renderOrder,E.z=m,E.group=f),e++,E}function o(u,p,_,b,m,f,E){E.reversedDepth===!0&&(m=-m);let C=l(u,p,_,b,m,f);_.transmission>0?i.push(C):_.transparent===!0?s.push(C):t.push(C)}function c(u,p,_,b,m,f){let E=l(u,p,_,b,m,f);_.transmission>0?i.unshift(E):_.transparent===!0?s.unshift(E):t.unshift(E)}function h(u,p){t.length>1&&t.sort(u||Uv),i.length>1&&i.sort(p||Pd),s.length>1&&s.sort(p||Pd)}function d(){for(let u=e,p=n.length;u<p;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function Fv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Id,n.set(i,[a])):s>=r.length?(a=new Id,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ov(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function kv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Bv=0;function zv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vv(n){let e=new Ov,t=kv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new St,a=new St;function l(c){let h=0,d=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,_=0,b=0,m=0,f=0,E=0,C=0,v=0,x=0,M=0,S=0,g=0,w=0,R=0;c.sort(zv);for(let I=0,k=c.length;I<k;I++){let L=c[I],B=L.color,j=L.intensity,K=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$i?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*j,d+=B.g*j,u+=B.b*j;else if(L.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(L.sh.coefficients[F],j);R++}else if(L.isSunLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,H=t.get(L);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=H,i.sunShadowMap[_]=N;let ie=W.getViewportCount();for(let le=0;le<ie;le++)i.sunShadowMatrix[b+le]=W.getMatrix(le),i.sunShadowCascade[b+le]=W._cascadeData[le];b+=ie,_++}i.sun[p]=F,p++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,H=t.get(L);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=L.shadow.matrix,x++}i.directional[m]=F,m++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(B).multiplyScalar(j),F.distance=K,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[E]=F;let W=L.shadow;if(L.map&&(i.spotLightMap[g]=L.map,g++,W.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[E]=W.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.spotShadow[E]=H,i.spotShadowMap[E]=N,S++}E++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(B).multiplyScalar(j),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[C]=F,C++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let W=L.shadow,H=t.get(L);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,i.pointShadow[f]=H,i.pointShadowMap[f]=N,i.pointShadowMatrix[f]=L.shadow.matrix,M++}i.point[f]=F,f++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(j),F.groundColor.copy(L.groundColor).multiplyScalar(j),i.hemi[v]=F,v++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==f||P.spotLength!==E||P.rectAreaLength!==C||P.hemiLength!==v||P.numSunShadows!==_||P.numDirectionalShadows!==x||P.numPointShadows!==M||P.numSpotShadows!==S||P.numSpotMaps!==g||P.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=E,i.rectArea.length=C,i.point.length=f,i.hemi.length=v,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+g-w,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,P.sunLength=p,P.directionalLength=m,P.pointLength=f,P.spotLength=E,P.rectAreaLength=C,P.hemiLength=v,P.numSunShadows=_,P.numDirectionalShadows=x,P.numPointShadows=M,P.numSpotShadows=S,P.numSpotMaps=g,P.numLightProbes=R,i.version=Bv++)}function o(c,h){let d=0,u=0,p=0,_=0,b=0,m=0,f=h.matrixWorldInverse;for(let E=0,C=c.length;E<C;E++){let v=c[E];if(v.isSunLight){let x=i.sun[d];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),d++}else if(v.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),u++}else if(v.isSpotLight){let x=i.spot[_];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),_++}else if(v.isRectAreaLight){let x=i.rectArea[b];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){let x=i.hemi[m];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),m++}}}return{setup:l,setupView:o,state:i}}function Ld(n){let e=new Vv(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function l(u){i.push(u)}function o(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l,pushLightProbeGrid:o}}function Hv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Ld(n),e.set(s,[l])):r>=a.length?(l=new Ld(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`,$v=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],qv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Nd=new St,sa=new z,nu=new z;function Zv(n,e,t){let i=new Dr,s=new Be,r=new Be,a=new Mt,l=new go,o=new _o,c={},h=t.maxTextureSize,d={[Vi]:Zt,[Zt]:Vi,[vn]:vn},u=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Gv,fragmentShader:Wv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ot;_.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ht(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let f=this.type;this.render=function(M,S,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Ch&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let w=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(En),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let k=f!==this.type;k&&S.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=M.length;L<B;L++){let j=M[L],K=j.shadow;if(K===void 0){He("WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let N=K.getFrameExtents();s.multiply(N),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,K.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=F,K.map===null||k===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===qs){if(j.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new wt(s.x,s.y,{format:$i,type:kt,minFilter:qt,magFilter:qt,generateMipmaps:!1}),K.map.texture.name=j.name+".shadowMap",K.map.depthTexture=new Oi(s.x,s.y,Gn),K.map.depthTexture.name=j.name+".shadowMapDepth",K.map.depthTexture.format=jn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Wt,K.map.depthTexture.magFilter=Wt}else j.isPointLight?(K.map=new bl(s.x),K.map.depthTexture=new mo(s.x,Hn)):(K.map=new wt(s.x,s.y),K.map.depthTexture=new Oi(s.x,s.y,Hn)),K.map.depthTexture.name=j.name+".shadowMap",K.map.depthTexture.format=jn,this.type===Hr?(K.map.depthTexture.compareFunction=F?_l:gl,K.map.depthTexture.minFilter=qt,K.map.depthTexture.magFilter=qt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Wt,K.map.depthTexture.magFilter=Wt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let W=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();j.isPointLight!==!0&&K.updateMatrices(j,g);for(let H=0;H<W;H++){let ie=K.getCamera(H);if(j.isPointLight){let le=K.camera,Ae=K.matrix,Ee=j.distance||le.far;Ee!==le.far&&(le.far=Ee,le.updateProjectionMatrix()),sa.setFromMatrixPosition(j.matrixWorld),le.position.copy(sa),nu.copy(le.position),nu.add($v[H]),le.up.copy(qv[H]),le.lookAt(nu),le.updateMatrixWorld(),Ae.makeTranslation(-sa.x,-sa.y,-sa.z),Nd.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Nd,le.coordinateSystem,le.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,H),n.clear();else{H===0&&(n.setRenderTarget(K.map),n.clear());let le=K.getViewport(H);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),I.viewport(a)}i=K.getFrustum(H),v(S,g,ie,j,this.type)}K.isPointLightShadow!==!0&&this.type===qs&&E(K,g),K.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(w,R,P)};function E(M,S){let g=e.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new wt(s.x,s.y,{format:$i,type:kt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,g,u,b,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,g,p,b,null)}function C(M,S,g,w){let R=null,P=g.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=g.isPointLight===!0?o:l,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=R.uuid,k=S.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let B=L[k];B===void 0&&(B=R.clone(),L[k]=B,S.addEventListener("dispose",x)),R=B}if(R.visible=S.visible,R.wireframe=S.wireframe,w===qs?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:d[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,g.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=n.properties.get(R);I.light=g}return R}function v(M,S,g,w,R){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===qs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld);let k=e.update(M),L=M.material;if(Array.isArray(L)){let B=k.groups;for(let j=0,K=B.length;j<K;j++){let N=B[j],F=L[N.materialIndex];if(F&&F.visible){let W=C(M,F,w,R);M.onBeforeShadow(n,M,S,g,k,W,N),n.renderBufferDirect(g,null,k,W,M,N),M.onAfterShadow(n,M,S,g,k,W,N)}}}else if(L.visible){let B=C(M,L,w,R);M.onBeforeShadow(n,M,S,g,k,B,null),n.renderBufferDirect(g,null,k,B,M,null),M.onAfterShadow(n,M,S,g,k,B,null)}}let I=M.children;for(let k=0,L=I.length;k<L;k++)v(I[k],S,g,w,R)}function x(M){M.target.removeEventListener("dispose",x);for(let g in c){let w=c[g],R=M.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function Xv(n,e){function t(){let D=!1,de=new Mt,ne=null,pe=new Mt(0,0,0,0);return{setMask:function(_e){ne!==_e&&!D&&(n.colorMask(_e,_e,_e,_e),ne=_e)},setLocked:function(_e){D=_e},setClear:function(_e,se,ce,ve,nt){nt===!0&&(_e*=ve,se*=ve,ce*=ve),de.set(_e,se,ce,ve),pe.equals(de)===!1&&(n.clearColor(_e,se,ce,ve),pe.copy(de))},reset:function(){D=!1,ne=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,de=!1,ne=null,pe=null,_e=null;return{setReversed:function(se){if(de!==se){let ce=e.get("EXT_clip_control");se?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),de=se;let ve=_e;_e=null,this.setClear(ve)}},getReversed:function(){return de},setTest:function(se){se?te(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(se){ne!==se&&!D&&(n.depthMask(se),ne=se)},setFunc:function(se){if(de&&(se=cd[se]),pe!==se){switch(se){case Qa:n.depthFunc(n.NEVER);break;case eo:n.depthFunc(n.ALWAYS);break;case to:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case no:n.depthFunc(n.EQUAL);break;case io:n.depthFunc(n.GEQUAL);break;case so:n.depthFunc(n.GREATER);break;case ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=se}},setLocked:function(se){D=se},setClear:function(se){_e!==se&&(_e=se,de&&(se=1-se),n.clearDepth(se))},reset:function(){D=!1,ne=null,pe=null,_e=null,de=!1}}}function s(){let D=!1,de=null,ne=null,pe=null,_e=null,se=null,ce=null,ve=null,nt=null;return{setTest:function(it){D||(it?te(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(it){de!==it&&!D&&(n.stencilMask(it),de=it)},setFunc:function(it,Nn,Zn){(ne!==it||pe!==Nn||_e!==Zn)&&(n.stencilFunc(it,Nn,Zn),ne=it,pe=Nn,_e=Zn)},setOp:function(it,Nn,Zn){(se!==it||ce!==Nn||ve!==Zn)&&(n.stencilOp(it,Nn,Zn),se=it,ce=Nn,ve=Zn)},setLocked:function(it){D=it},setClear:function(it){nt!==it&&(n.clearStencil(it),nt=it)},reset:function(){D=!1,de=null,ne=null,pe=null,_e=null,se=null,ce=null,ve=null,nt=null}}}let r=new t,a=new i,l=new s,o=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,_=[],b=null,m=!1,f=null,E=null,C=null,v=null,x=null,M=null,S=null,g=new Fe(0,0,0),w=0,R=!1,P=null,I=null,k=null,L=null,B=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,N=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),K=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),K=N>=2);let W=null,H={},ie=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),Ae=new Mt().fromArray(ie),Ee=new Mt().fromArray(le);function Ge(D,de,ne,pe){let _e=new Uint8Array(4),se=n.createTexture();n.bindTexture(D,se),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<ne;ce++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(de+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return se}let G={};G[n.TEXTURE_2D]=Ge(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=Ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=Ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=Ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),te(n.DEPTH_TEST),a.setFunc(Os),qe(!1),ft(wc),te(n.CULL_FACE),Qe(En);function te(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function me(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Oe(D,de){return u[D]!==de?(n.bindFramebuffer(D,de),u[D]=de,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=de),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Se(D,de){let ne=_,pe=!1;if(D){ne=p.get(de),ne===void 0&&(ne=[],p.set(de,ne));let _e=D.textures;if(ne.length!==_e.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let se=0,ce=_e.length;se<ce;se++)ne[se]=n.COLOR_ATTACHMENT0+se;ne.length=_e.length,pe=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ne)}function Xe(D){return b!==D?(n.useProgram(D),b=D,!0):!1}let At={[os]:n.FUNC_ADD,[Ph]:n.FUNC_SUBTRACT,[Ih]:n.FUNC_REVERSE_SUBTRACT};At[Lh]=n.MIN,At[Nh]=n.MAX;let ze={[Dh]:n.ZERO,[Uh]:n.ONE,[Fh]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[Hh]:n.SRC_ALPHA_SATURATE,[zh]:n.DST_COLOR,[kh]:n.DST_ALPHA,[Oh]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[Vh]:n.ONE_MINUS_DST_COLOR,[Bh]:n.ONE_MINUS_DST_ALPHA,[Gh]:n.CONSTANT_COLOR,[Wh]:n.ONE_MINUS_CONSTANT_COLOR,[$h]:n.CONSTANT_ALPHA,[qh]:n.ONE_MINUS_CONSTANT_ALPHA};function Qe(D,de,ne,pe,_e,se,ce,ve,nt,it){if(D===En){m===!0&&(me(n.BLEND),m=!1);return}if(m===!1&&(te(n.BLEND),m=!0),D!==Rh){if(D!==f||it!==R){if((E!==os||x!==os)&&(n.blendEquation(n.FUNC_ADD),E=os,x=os),it)switch(D){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zn:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",D);break}else switch(D){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",D);break}C=null,v=null,M=null,S=null,g.set(0,0,0),w=0,f=D,R=it}return}_e=_e||de,se=se||ne,ce=ce||pe,(de!==E||_e!==x)&&(n.blendEquationSeparate(At[de],At[_e]),E=de,x=_e),(ne!==C||pe!==v||se!==M||ce!==S)&&(n.blendFuncSeparate(ze[ne],ze[pe],ze[se],ze[ce]),C=ne,v=pe,M=se,S=ce),(ve.equals(g)===!1||nt!==w)&&(n.blendColor(ve.r,ve.g,ve.b,nt),g.copy(ve),w=nt),f=D,R=!1}function at(D,de){D.side===vn?me(n.CULL_FACE):te(n.CULL_FACE);let ne=D.side===Zt;de&&(ne=!ne),qe(ne),D.blending===Zs&&D.transparent===!1?Qe(En):Qe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;l.setTest(pe),pe&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Pe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(D){P!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),P=D)}function ft(D){D!==Eh?(te(n.CULL_FACE),D!==I&&(D===wc?n.cullFace(n.BACK):D===Ah?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),I=D}function Ct(D){D!==k&&(K&&n.lineWidth(D),k=D)}function Pe(D,de,ne){D?(te(n.POLYGON_OFFSET_FILL),(L!==de||B!==ne)&&(L=de,B=ne,a.getReversed()&&(de=-de),n.polygonOffset(de,ne))):me(n.POLYGON_OFFSET_FILL)}function tt(D){D?te(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function bt(D){D===void 0&&(D=n.TEXTURE0+j-1),W!==D&&(n.activeTexture(D),W=D)}function O(D,de,ne){ne===void 0&&(W===null?ne=n.TEXTURE0+j-1:ne=W);let pe=H[ne];pe===void 0&&(pe={type:void 0,texture:void 0},H[ne]=pe),(pe.type!==D||pe.texture!==de)&&(W!==ne&&(n.activeTexture(ne),W=ne),n.bindTexture(D,de||G[D]),pe.type=D,pe.texture=de)}function Nt(){let D=H[W];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function A(){try{n.compressedTexImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function y(){try{n.texSubImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function V(){try{n.texSubImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function he(){try{n.texStorage2D(...arguments)}catch(D){We("WebGLState:",D)}}function ge(){try{n.texStorage3D(...arguments)}catch(D){We("WebGLState:",D)}}function $(){try{n.texImage2D(...arguments)}catch(D){We("WebGLState:",D)}}function Y(){try{n.texImage3D(...arguments)}catch(D){We("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function xe(D,de){d[D]!==de&&(n.pixelStorei(D,de),d[D]=de)}function ue(D){Ae.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ae.copy(D))}function ae(D){Ee.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ee.copy(D))}function Te(D,de){let ne=c.get(de);ne===void 0&&(ne=new WeakMap,c.set(de,ne));let pe=ne.get(D);pe===void 0&&(pe=n.getUniformBlockIndex(de,D.name),ne.set(D,pe))}function Ie(D,de){let pe=c.get(de).get(D);o.get(de)!==pe&&(n.uniformBlockBinding(de,pe,D.__bindingPointIndex),o.set(de,pe))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,H={},u={},p=new WeakMap,_=[],b=null,m=!1,f=null,E=null,C=null,v=null,x=null,M=null,S=null,g=new Fe(0,0,0),w=0,R=!1,P=null,I=null,k=null,L=null,B=null,Ae.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:te,disable:me,bindFramebuffer:Oe,drawBuffers:Se,useProgram:Xe,setBlending:Qe,setMaterial:at,setFlipSided:qe,setCullFace:ft,setLineWidth:Ct,setPolygonOffset:Pe,setScissorTest:tt,activeTexture:bt,bindTexture:O,unbindTexture:Nt,compressedTexImage2D:lt,compressedTexImage3D:A,texImage2D:$,texImage3D:Y,pixelStorei:xe,getParameter:re,updateUBOMapping:Te,uniformBlockBinding:Ie,texStorage2D:he,texStorage3D:ge,texSubImage2D:y,texSubImage3D:V,compressedTexSubImage2D:J,compressedTexSubImage3D:ee,scissor:ue,viewport:ae,reset:ke}}function Yv(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,d=new Set,u,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(A,y){return _?new OffscreenCanvas(A,y):Cr("canvas")}function m(A,y,V){let J=1,ee=lt(A);if((ee.width>V||ee.height>V)&&(J=V/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(J*ee.width),ge=Math.floor(J*ee.height);u===void 0&&(u=b(he,ge));let $=y?b(he,ge):u;return $.width=he,$.height=ge,$.getContext("2d").drawImage(A,0,0,he,ge),He("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+ge+")."),$}else return"data"in A&&He("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function f(A){return A.generateMipmaps}function E(A){n.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,y,V,J,ee,he=!1){if(A!==null){if(n[A]!==void 0)return n[A];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ge;J&&(ge=e.get("EXT_texture_norm16"),ge||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===n.RED&&(V===n.FLOAT&&($=n.R32F),V===n.HALF_FLOAT&&($=n.R16F),V===n.UNSIGNED_BYTE&&($=n.R8),V===n.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),V===n.SHORT&&ge&&($=ge.R16_SNORM_EXT)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.R8UI),V===n.UNSIGNED_SHORT&&($=n.R16UI),V===n.UNSIGNED_INT&&($=n.R32UI),V===n.BYTE&&($=n.R8I),V===n.SHORT&&($=n.R16I),V===n.INT&&($=n.R32I)),y===n.RG&&(V===n.FLOAT&&($=n.RG32F),V===n.HALF_FLOAT&&($=n.RG16F),V===n.UNSIGNED_BYTE&&($=n.RG8),V===n.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),V===n.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RG8UI),V===n.UNSIGNED_SHORT&&($=n.RG16UI),V===n.UNSIGNED_INT&&($=n.RG32UI),V===n.BYTE&&($=n.RG8I),V===n.SHORT&&($=n.RG16I),V===n.INT&&($=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGB8UI),V===n.UNSIGNED_SHORT&&($=n.RGB16UI),V===n.UNSIGNED_INT&&($=n.RGB32UI),V===n.BYTE&&($=n.RGB8I),V===n.SHORT&&($=n.RGB16I),V===n.INT&&($=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGBA8UI),V===n.UNSIGNED_SHORT&&($=n.RGBA16UI),V===n.UNSIGNED_INT&&($=n.RGBA32UI),V===n.BYTE&&($=n.RGBA8I),V===n.SHORT&&($=n.RGBA16I),V===n.INT&&($=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),V===n.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),y===n.RGBA){let Y=he?Er:Ke.getTransfer(ee);V===n.FLOAT&&($=n.RGBA32F),V===n.HALF_FLOAT&&($=n.RGBA16F),V===n.UNSIGNED_BYTE&&($=Y===ot?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),V===n.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(A,y){let V;return A?y===null||y===Hn||y===Ys?V=n.DEPTH24_STENCIL8:y===Gn?V=n.DEPTH32F_STENCIL8:y===Xs&&(V=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Hn||y===Ys?V=n.DEPTH_COMPONENT24:y===Gn?V=n.DEPTH_COMPONENT32F:y===Xs&&(V=n.DEPTH_COMPONENT16),V}function M(A,y){return f(A)===!0||A.isFramebufferTexture&&A.minFilter!==Wt&&A.minFilter!==qt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function S(A){let y=A.target;y.removeEventListener("dispose",S),w(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&d.delete(y)}function g(A){let y=A.target;y.removeEventListener("dispose",g),P(y)}function w(A){let y=i.get(A);if(y.__webglInit===void 0)return;let V=A.source,J=p.get(V);if(J){let ee=J[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(A),Object.keys(J).length===0&&p.delete(V)}i.remove(A)}function R(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let V=A.source,J=p.get(V);delete J[y.__cacheKey],a.memory.textures--}function P(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let ee=0;ee<y.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=A.textures;for(let J=0,ee=V.length;J<ee;J++){let he=i.get(V[J]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(A)}let I=0;function k(){I=0}function L(){return I}function B(A){I=A}function j(){let A=I;return A>=s.maxTextures&&He("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function K(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function N(A,y){let V=i.get(A);if(A.isVideoTexture&&O(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let J=A.image;if(J===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{me(V,A,y);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function F(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){me(V,A,y);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function W(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){me(V,A,y);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function H(A,y){let V=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&V.__version!==A.version){Oe(V,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}let ie={[ao]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[oo]:n.MIRRORED_REPEAT},le={[Wt]:n.NEAREST,[Yh]:n.NEAREST_MIPMAP_NEAREST,[Jr]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},Ae={[Qh]:n.NEVER,[sd]:n.ALWAYS,[ed]:n.LESS,[gl]:n.LEQUAL,[td]:n.EQUAL,[_l]:n.GEQUAL,[nd]:n.GREATER,[id]:n.NOTEQUAL};function Ee(A,y){if(y.type===Gn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===qt||y.magFilter===No||y.magFilter===Jr||y.magFilter===Gi||y.minFilter===qt||y.minFilter===No||y.minFilter===Jr||y.minFilter===Gi)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ie[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ie[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ie[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,le[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,le[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ae[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Wt||y.minFilter!==Jr&&y.minFilter!==Gi||y.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ge(A,y){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",S));let J=y.source,ee=p.get(J);ee===void 0&&(ee={},p.set(J,ee));let he=K(y);if(he!==A.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[he].usedTimes++;let ge=ee[A.__cacheKey];ge!==void 0&&(ee[A.__cacheKey].usedTimes--,ge.usedTimes===0&&R(y)),A.__cacheKey=he,A.__webglTexture=ee[he].texture}return V}function G(A,y,V){return Math.floor(Math.floor(A/V)/y)}function te(A,y,V,J){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,J,y.data);else{he.sort((xe,ue)=>xe.start-ue.start);let ge=0;for(let xe=1;xe<he.length;xe++){let ue=he[ge],ae=he[xe],Te=ue.start+ue.count,Ie=G(ae.start,y.width,4),ke=G(ue.start,y.width,4);ae.start<=Te+1&&Ie===ke&&G(ae.start+ae.count-1,y.width,4)===Ie?ue.count=Math.max(ue.count,ae.start+ae.count-ue.start):(++ge,he[ge]=ae)}he.length=ge+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let xe=0,ue=he.length;xe<ue;xe++){let ae=he[xe],Te=Math.floor(ae.start/4),Ie=Math.ceil(ae.count/4),ke=Te%y.width,D=Math.floor(Te/y.width),de=Ie,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,ke,D,de,ne,V,J,y.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function me(A,y,V){let J=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=n.TEXTURE_3D);let ee=Ge(A,y),he=y.source;t.bindTexture(J,A.__webglTexture,n.TEXTURE0+V);let ge=i.get(he);if(he.version!==ge.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=Ke.getPrimaries(Ke.workingColorSpace),pe=y.colorSpace===gi?null:Ke.getPrimaries(y.colorSpace),_e=y.colorSpace===gi||ne===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=m(y.image,!1,s.maxTextureSize);Y=Nt(y,Y);let re=r.convert(y.format,y.colorSpace),xe=r.convert(y.type),ue=v(y.internalFormat,re,xe,y.normalized,y.colorSpace,y.isVideoTexture);Ee(J,y);let ae,Te=y.mipmaps,Ie=y.isVideoTexture!==!0,ke=ge.__version===void 0||ee===!0,D=he.dataReady,de=M(y,Y);if(y.isDepthTexture)ue=x(y.format===Wi,y.type),ke&&(Ie?t.texStorage2D(n.TEXTURE_2D,1,ue,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,ue,Y.width,Y.height,0,re,xe,null));else if(y.isDataTexture)if(Te.length>0){Ie&&ke&&t.texStorage2D(n.TEXTURE_2D,de,ue,Te[0].width,Te[0].height);for(let ne=0,pe=Te.length;ne<pe;ne++)ae=Te[ne],Ie?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ae.width,ae.height,re,xe,ae.data):t.texImage2D(n.TEXTURE_2D,ne,ue,ae.width,ae.height,0,re,xe,ae.data);y.generateMipmaps=!1}else Ie?(ke&&t.texStorage2D(n.TEXTURE_2D,de,ue,Y.width,Y.height),D&&te(y,Y,re,xe)):t.texImage2D(n.TEXTURE_2D,0,ue,Y.width,Y.height,0,re,xe,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ie&&ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ue,Te[0].width,Te[0].height,Y.depth);for(let ne=0,pe=Te.length;ne<pe;ne++)if(ae=Te[ne],y.format!==An)if(re!==null)if(Ie){if(D)if(y.layerUpdates.size>0){let _e=$c(ae.width,ae.height,y.format,y.type);for(let se of y.layerUpdates){let ce=ae.data.subarray(se*_e/ae.data.BYTES_PER_ELEMENT,(se+1)*_e/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,se,ae.width,ae.height,1,re,ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,ae.width,ae.height,Y.depth,re,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,ue,ae.width,ae.height,Y.depth,0,ae.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,ae.width,ae.height,Y.depth,re,xe,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,ue,ae.width,ae.height,Y.depth,0,re,xe,ae.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ie&&ke&&t.texStorage2D(n.TEXTURE_2D,de,ue,Te[0].width,Te[0].height);for(let ne=0,pe=Te.length;ne<pe;ne++)ae=Te[ne],y.format!==An?re!==null?Ie?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,ae.width,ae.height,re,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,ue,ae.width,ae.height,0,ae.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ae.width,ae.height,re,xe,ae.data):t.texImage2D(n.TEXTURE_2D,ne,ue,ae.width,ae.height,0,re,xe,ae.data)}else if(y.isDataArrayTexture)if(Ie){if(ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ue,Y.width,Y.height,Y.depth),D)if(y.layerUpdates.size>0){let ne=$c(Y.width,Y.height,y.format,y.type);for(let pe of y.layerUpdates){let _e=Y.data.subarray(pe*ne/Y.data.BYTES_PER_ELEMENT,(pe+1)*ne/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,Y.width,Y.height,1,re,xe,_e)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,re,xe,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,Y.width,Y.height,Y.depth,0,re,xe,Y.data);else if(y.isData3DTexture)Ie?(ke&&t.texStorage3D(n.TEXTURE_3D,de,ue,Y.width,Y.height,Y.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,re,xe,Y.data)):t.texImage3D(n.TEXTURE_3D,0,ue,Y.width,Y.height,Y.depth,0,re,xe,Y.data);else if(y.isFramebufferTexture){if(ke)if(Ie)t.texStorage2D(n.TEXTURE_2D,de,ue,Y.width,Y.height);else{let ne=Y.width,pe=Y.height;for(let _e=0;_e<de;_e++)t.texImage2D(n.TEXTURE_2D,_e,ue,ne,pe,0,re,xe,null),ne>>=1,pe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let ne=n.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),Y.parentNode!==ne){ne.appendChild(Y),d.add(y),ne.onpaint=pe=>{let _e=pe.changedElements;for(let se of d)_e.includes(se.image)&&(se.needsUpdate=!0)},ne.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{let _e=n.RGBA,se=n.RGBA,ce=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,_e,se,ce,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Ie&&ke){let ne=lt(Te[0]);t.texStorage2D(n.TEXTURE_2D,de,ue,ne.width,ne.height)}for(let ne=0,pe=Te.length;ne<pe;ne++)ae=Te[ne],Ie?D&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,re,xe,ae):t.texImage2D(n.TEXTURE_2D,ne,ue,re,xe,ae);y.generateMipmaps=!1}else if(Ie){if(ke){let ne=lt(Y);t.texStorage2D(n.TEXTURE_2D,de,ue,ne.width,ne.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,xe,Y)}else t.texImage2D(n.TEXTURE_2D,0,ue,re,xe,Y);f(y)&&E(J),ge.__version=he.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Oe(A,y,V){if(y.image.length!==6)return;let J=Ge(A,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let he=i.get(ee);if(ee.version!==he.__version||J===!0){t.activeTexture(n.TEXTURE0+V);let ge=Ke.getPrimaries(Ke.workingColorSpace),$=y.colorSpace===gi?null:Ke.getPrimaries(y.colorSpace),Y=y.colorSpace===gi||ge===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let re=y.isCompressedTexture||y.image[0].isCompressedTexture,xe=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let se=0;se<6;se++)!re&&!xe?ue[se]=m(y.image[se],!0,s.maxCubemapSize):ue[se]=xe?y.image[se].image:y.image[se],ue[se]=Nt(y,ue[se]);let ae=ue[0],Te=r.convert(y.format,y.colorSpace),Ie=r.convert(y.type),ke=v(y.internalFormat,Te,Ie,y.normalized,y.colorSpace),D=y.isVideoTexture!==!0,de=he.__version===void 0||J===!0,ne=ee.dataReady,pe=M(y,ae);Ee(n.TEXTURE_CUBE_MAP,y);let _e;if(re){D&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,ke,ae.width,ae.height);for(let se=0;se<6;se++){_e=ue[se].mipmaps;for(let ce=0;ce<_e.length;ce++){let ve=_e[ce];y.format!==An?Te!==null?D?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce,0,0,ve.width,ve.height,Te,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce,ke,ve.width,ve.height,0,ve.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce,0,0,ve.width,ve.height,Te,Ie,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce,ke,ve.width,ve.height,0,Te,Ie,ve.data)}}}else{if(_e=y.mipmaps,D&&de){_e.length>0&&pe++;let se=lt(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,ke,se.width,se.height)}for(let se=0;se<6;se++)if(xe){D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ue[se].width,ue[se].height,Te,Ie,ue[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ke,ue[se].width,ue[se].height,0,Te,Ie,ue[se].data);for(let ce=0;ce<_e.length;ce++){let nt=_e[ce].image[se].image;D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce+1,0,0,nt.width,nt.height,Te,Ie,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce+1,ke,nt.width,nt.height,0,Te,Ie,nt.data)}}else{D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Te,Ie,ue[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ke,Te,Ie,ue[se]);for(let ce=0;ce<_e.length;ce++){let ve=_e[ce];D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce+1,0,0,Te,Ie,ve.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce+1,ke,Te,Ie,ve.image[se])}}}f(y)&&E(n.TEXTURE_CUBE_MAP),he.__version=ee.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Se(A,y,V,J,ee,he){let ge=r.convert(V.format,V.colorSpace),$=r.convert(V.type),Y=v(V.internalFormat,ge,$,V.normalized,V.colorSpace),re=i.get(y),xe=i.get(V);if(xe.__renderTarget=y,!re.__hasExternalTextures){let ue=Math.max(1,y.width>>he),ae=Math.max(1,y.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,Y,ue,ae,y.depth,0,ge,$,null):t.texImage2D(ee,he,Y,ue,ae,0,ge,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),bt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ee,xe.__webglTexture,0,tt(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ee,xe.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(A,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let J=y.depthTexture,ee=J&&J.isDepthTexture?J.type:null,he=x(y.stencilBuffer,ee),ge=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(y),he,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(y),he,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,he,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,A)}else{let J=y.textures;for(let ee=0;ee<J.length;ee++){let he=J[ee],ge=r.convert(he.format,he.colorSpace),$=r.convert(he.type),Y=v(he.internalFormat,ge,$,he.normalized,he.colorSpace);bt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(y),Y,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(y),Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(A,y,V){let J=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(y.depthTexture);if(ee.__renderTarget=y,(!ee.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,y.depthTexture.addEventListener("dispose",S)),ee.__webglTexture===void 0){ee.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,y.depthTexture);let re=r.convert(y.depthTexture.format),xe=r.convert(y.depthTexture.type),ue;y.depthTexture.format===jn?ue=n.DEPTH_COMPONENT24:y.depthTexture.format===Wi&&(ue=n.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ue,y.width,y.height,0,re,xe,null)}}else N(y.depthTexture,0);let he=ee.__webglTexture,ge=tt(y),$=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,Y=y.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===jn)bt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,he,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,he,0);else if(y.depthTexture.format===Wi)bt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,he,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(A){let y=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=J}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let J=0;J<6;J++)At(y.__webglFramebuffer[J],A,J);else{let J=A.texture.mipmaps;J&&J.length>0?At(y.__webglFramebuffer[0],A,0):At(y.__webglFramebuffer,A,0)}else if(V){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=n.createRenderbuffer(),Xe(y.__webglDepthbuffer[J],A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else{let J=A.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Xe(y.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(A,y,V){let J=i.get(A);y!==void 0&&Se(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ze(A)}function at(A){let y=A.texture,V=i.get(A),J=i.get(y);A.addEventListener("dispose",g);let ee=A.textures,he=A.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=y.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let Y=0;Y<y.mipmaps.length;Y++)V.__webglFramebuffer[$][Y]=n.createFramebuffer()}else V.__webglFramebuffer[$]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)V.__webglFramebuffer[$]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ge)for(let $=0,Y=ee.length;$<Y;$++){let re=i.get(ee[$]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&bt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){let Y=ee[$];V.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let re=r.convert(Y.format,Y.colorSpace),xe=r.convert(Y.type),ue=v(Y.internalFormat,re,xe,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),ae=tt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,ue,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,V.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)Se(V.__webglFramebuffer[$][Y],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else Se(V.__webglFramebuffer[$],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);f(y)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let $=0,Y=ee.length;$<Y;$++){let re=ee[$],xe=i.get(re),ue=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,xe.__webglTexture),Ee(ue,re),Se(V.__webglFramebuffer,A,re,n.COLOR_ATTACHMENT0+$,ue,0),f(re)&&E(ue)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,J.__webglTexture),Ee($,y),y.mipmaps&&y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)Se(V.__webglFramebuffer[Y],A,y,n.COLOR_ATTACHMENT0,$,Y);else Se(V.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,$,0);f(y)&&E($),t.unbindTexture()}A.depthBuffer&&ze(A)}function qe(A){let y=A.textures;for(let V=0,J=y.length;V<J;V++){let ee=y[V];if(f(ee)){let he=C(A),ge=i.get(ee).__webglTexture;t.bindTexture(he,ge),E(he),t.unbindTexture()}}}let ft=[],Ct=[];function Pe(A){if(A.samples>0){if(bt(A)===!1){let y=A.textures,V=A.width,J=A.height,ee=n.COLOR_BUFFER_BIT,he=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(A),$=y.length>1;if($)for(let re=0;re<y.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let Y=A.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let re=0;re<y.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[re]);let xe=i.get(y[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,ee,n.NEAREST),o===!0&&(ft.length=0,Ct.length=0,ft.push(n.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&(ft.push(he),Ct.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ct)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let re=0;re<y.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ge.__webglColorRenderbuffer[re]);let xe=i.get(y[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&o){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function tt(A){return Math.min(s.maxSamples,A.samples)}function bt(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function O(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Nt(A,y){let V=A.colorSpace,J=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Tr&&V!==gi&&(Ke.getTransfer(V)===ot?(J!==An||ee!==yn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",V)),y}function lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=k,this.getTextureUnits=L,this.setTextureUnits=B,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Qe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=bt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Jv(n,e){function t(i,s=gi){let r,a=Ke.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ic)return n.BYTE;if(i===Lc)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===Do)return n.INT;if(i===Hn)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===kt)return n.HALF_FLOAT;if(i===Uc)return n.ALPHA;if(i===Fc)return n.RGB;if(i===An)return n.RGBA;if(i===jn)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===Oc)return n.RED;if(i===Oo)return n.RED_INTEGER;if(i===$i)return n.RG;if(i===ko)return n.RG_INTEGER;if(i===Bo)return n.RGBA_INTEGER;if(i===Kr||i===jr||i===Qr||i===ea)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zo||i===Vo||i===Ho||i===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wo||i===$o||i===qo||i===Zo||i===Xo||i===ta||i===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wo||i===$o)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zo)return r.COMPRESSED_R11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ta)return r.COMPRESSED_RG11_EAC;if(i===Yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jo||i===Ko||i===jo||i===Qo||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ko)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===hl||i===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pl||i===fl||i===na||i===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new st({vertexShader:Kv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Qn{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,p=null,_=null,b=typeof XRWebGLBinding<"u",m=new uu,f={},E=t.getContextAttributes(),C=null,v=null,x=[],M=[],S=new Be,g=null,w=null,R=new en;R.viewport=new Mt;let P=new en;P.viewport=new Mt;let I=[R,P],k=new Ro,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let te=x[G];return te===void 0&&(te=new Vs,x[G]=te),te.getTargetRaySpace()},this.getControllerGrip=function(G){let te=x[G];return te===void 0&&(te=new Vs,x[G]=te),te.getGripSpace()},this.getHand=function(G){let te=x[G];return te===void 0&&(te=new Vs,x[G]=te),te.getHandSpace()};function j(G){let te=M.indexOf(G.inputSource);if(te===-1)return;let me=x[te];me!==void 0&&(me.update(G.inputSource,G.frame,c||a),me.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",N);for(let G=0;G<x.length;G++){let te=M[G];te!==null&&(M[G]=null,x[G].disconnect(te))}L=null,B=null,m.reset();for(let G in f)delete f[G];if(e.setRenderTarget(C),p=null,u=null,d=null,s=null,v=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(S.width,S.height,!1),w!==null){let G=w.camera;G.fov=w.fov,G.zoom=w.zoom,G.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",K),s.addEventListener("inputsourceschange",N),E.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Oe=null,Se=null;E.depth&&(Se=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=E.stencil?Wi:jn,Oe=E.stencil?Ys:Hn);let Xe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new wt(u.textureWidth,u.textureHeight,{format:An,type:yn,depthTexture:new Oi(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new wt(p.framebufferWidth,p.framebufferHeight,{format:An,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(G){for(let te=0;te<G.removed.length;te++){let me=G.removed[te],Oe=M.indexOf(me);Oe>=0&&(M[Oe]=null,x[Oe].disconnect(me))}for(let te=0;te<G.added.length;te++){let me=G.added[te],Oe=M.indexOf(me);if(Oe===-1){for(let Xe=0;Xe<x.length;Xe++)if(Xe>=M.length){M.push(me),Oe=Xe;break}else if(M[Xe]===null){M[Xe]=me,Oe=Xe;break}if(Oe===-1)break}let Se=x[Oe];Se&&Se.connect(me)}}let F=new z,W=new z;function H(G,te,me){F.setFromMatrixPosition(te.matrixWorld),W.setFromMatrixPosition(me.matrixWorld);let Oe=F.distanceTo(W),Se=te.projectionMatrix.elements,Xe=me.projectionMatrix.elements,At=Se[14]/(Se[10]-1),ze=Se[14]/(Se[10]+1),Qe=(Se[9]+1)/Se[5],at=(Se[9]-1)/Se[5],qe=(Se[8]-1)/Se[0],ft=(Xe[8]+1)/Xe[0],Ct=At*qe,Pe=At*ft,tt=Oe/(-qe+ft),bt=tt*-qe;if(te.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(bt),G.translateZ(tt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Se[10]===-1)G.projectionMatrix.copy(te.projectionMatrix),G.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let O=At+tt,Nt=ze+tt,lt=Ct-bt,A=Pe+(Oe-bt),y=Qe*ze/Nt*O,V=at*ze/Nt*O;G.projectionMatrix.makePerspective(lt,A,y,V,O,Nt),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ie(G,te){te===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(te.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let te=G.near,me=G.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(me=m.depthFar)),k.near=P.near=R.near=te,k.far=P.far=R.far=me,(L!==k.near||B!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,B=k.far),k.layers.mask=G.layers.mask|6,R.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let Oe=G.parent,Se=k.cameras;ie(k,Oe);for(let Xe=0;Xe<Se.length;Xe++)ie(Se[Xe],Oe);Se.length===2?H(k,R,P):k.projectionMatrix.copy(R.projectionMatrix),w===null&&G.isPerspectiveCamera&&(w={camera:G,fov:G.fov,zoom:G.zoom}),le(G,k,Oe)};function le(G,te,me){me===null?G.matrix.copy(te.matrixWorld):(G.matrix.copy(me.matrixWorld),G.matrix.invert(),G.matrix.multiply(te.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(te.projectionMatrix),G.projectionMatrixInverse.copy(te.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Bs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(G){o=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(G){return f[G]};let Ae=null;function Ee(G,te){if(h=te.getViewerPose(c||a),_=te,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Oe=!1;me.length!==k.cameras.length&&(k.cameras.length=0,Oe=!0);for(let ze=0;ze<me.length;ze++){let Qe=me[ze],at=null;if(p!==null)at=p.getViewport(Qe);else{let ft=d.getViewSubImage(u,Qe);at=ft.viewport,ze===0&&(e.setRenderTargetTextures(v,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(v))}let qe=I[ze];qe===void 0&&(qe=new en,qe.layers.enable(ze),qe.viewport=new Mt,I[ze]=qe),qe.matrix.fromArray(Qe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Qe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(at.x,at.y,at.width,at.height),ze===0&&(k.matrix.copy(qe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Oe===!0&&k.cameras.push(qe)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let ze=d.getDepthInformation(me[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,s.renderState)}if(Se&&Se.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let ze=0;ze<me.length;ze++){let Qe=me[ze].camera;if(Qe){let at=f[Qe];at||(at=new Fr,f[Qe]=at);let qe=d.getCameraImage(Qe);at.sourceTexture=qe}}}}for(let me=0;me<x.length;me++){let Oe=M[me],Se=x[me];Oe!==null&&Se!==void 0&&Se.update(Oe,te,c||a)}Ae&&Ae(G,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),_=null}let Ge=new Dd;Ge.setAnimationLoop(Ee),this.setAnimationLoop=function(G){Ae=G},this.dispose=function(){}}},Qv=new St,zd=new Ze;zd.set(-1,0,0,0,1,0,0,0,1);function ey(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Hc(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,C,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?o(m,f,E,C):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=e.get(f),C=E.envMap,v=E.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(v)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,E,C){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=C*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ty(n,e,t,i){let s={},r={},a=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(v,x){let M=x.program;i.uniformBlockBinding(v,M)}function c(v,x){let M=s[v.id];M===void 0&&(m(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",E));let S=x.program;i.updateUBOMapping(v,S);let g=e.render.frame;r[v.id]!==g&&(u(v),r[v.id]=g)}function h(v){let x=d();v.__bindingPointIndex=x;let M=n.createBuffer(),S=v.__size,g=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function d(){for(let v=0;v<l;v++)if(a.indexOf(v)===-1)return a.push(v),v;return We("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let x=s[v.id],M=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let g=0,w=M.length;g<w;g++){let R=M[g];if(Array.isArray(R))for(let P=0,I=R.length;P<I;P++)p(R[P],g,P,S);else p(R,g,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,x,M,S){if(b(v,x,M,S)===!0){let g=v.__offset,w=v.value;if(Array.isArray(w)){let R=0;for(let P=0;P<w.length;P++){let I=w[P],k=f(I);_(I,v.__data,R),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(R+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(w,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,v.__data)}}function _(v,x,M){typeof v=="number"||typeof v=="boolean"?x[0]=v:v.isMatrix3?(x[0]=v.elements[0],x[1]=v.elements[1],x[2]=v.elements[2],x[3]=0,x[4]=v.elements[3],x[5]=v.elements[4],x[6]=v.elements[5],x[7]=0,x[8]=v.elements[6],x[9]=v.elements[7],x[10]=v.elements[8],x[11]=0):ArrayBuffer.isView(v)?x.set(new v.constructor(v.buffer,v.byteOffset,x.length)):v.toArray(x,M)}function b(v,x,M,S){let g=v.value,w=x+"_"+M;if(S[w]===void 0)return typeof g=="number"||typeof g=="boolean"?S[w]=g:ArrayBuffer.isView(g)?S[w]=g.slice():S[w]=g.clone(),!0;{let R=S[w];if(typeof g=="number"||typeof g=="boolean"){if(R!==g)return S[w]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(R.equals(g)===!1)return R.copy(g),!0}}return!1}function m(v){let x=v.uniforms,M=0,S=16;for(let w=0,R=x.length;w<R;w++){let P=Array.isArray(x[w])?x[w]:[x[w]];for(let I=0,k=P.length;I<k;I++){let L=P[I],B=Array.isArray(L.value)?L.value:[L.value];for(let j=0,K=B.length;j<K;j++){let N=B[j],F=f(N),W=M%S,H=W%F.boundary,ie=W+H;M+=H,ie!==0&&S-ie<F.storage&&(M+=S-ie),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=F.storage}}}let g=M%S;return g>0&&(M+=S-g),v.__size=M,v.__cache={},this}function f(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):He("WebGLRenderer: Unsupported uniform value type.",v),x}function E(v){let x=v.target;x.removeEventListener("dispose",E);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function C(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:o,update:c,dispose:C}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function iy(){return ti===null&&(ti=new po(ny,16,16,$i,kt),ti.name="DFG_LUT",ti.minFilter=qt,ti.magFilter=qt,ti.wrapS=Jn,ti.wrapT=Jn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Ml=class{constructor(e={}){let{canvas:t=ad(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=yn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let b=p,m=new Set([Bo,ko,Oo]),f=new Set([yn,Hn,Xs,Ys,Uo,Fo]),E=new Uint32Array(4),C=new Int32Array(4),v=new z,x=null,M=null,S=[],g=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,I=null,k=null,L=null,B=null;this._outputColorSpace=un;let j=0,K=0,N=null,F=-1,W=null,H=new Mt,ie=new Mt,le=null,Ae=new Fe(0),Ee=0,Ge=t.width,G=t.height,te=1,me=null,Oe=null,Se=new Mt(0,0,Ge,G),Xe=new Mt(0,0,Ge,G),At=!1,ze=new Dr,Qe=!1,at=!1,qe=new St,ft=new z,Ct=new Mt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function bt(){return N===null?te:1}let O=i;function Nt(T,U){return t.getContext(T,U)}let lt,A,y,V,J,ee,he,ge,$,Y,re,xe,ue,ae,Te,Ie,ke,D,de,ne,pe,_e,se;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Nn,!1),O===null){let U="webgl2";if(O=Nt(U,T),O===null)throw Nt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Nn,!1),We("WebGLRenderer: "+T.message),T}function ce(){lt=new u_(O),lt.init(),pe=new Jv(O,lt),A=new e_(O,lt,e,pe),y=new Xv(O,lt),A.reversedDepthBuffer&&u&&y.buffers.depth.setReversed(!0),k=O.createFramebuffer(),L=O.createFramebuffer(),B=O.createFramebuffer(),V=new p_(O),J=new Dv,ee=new Yv(O,lt,y,J,A,pe,V),he=new c_(R),ge=new mm(O),_e=new j0(O,ge),$=new h_(O,ge,V,_e),Y=new m_(O,$,ge,_e,V),D=new f_(O,A,ee),Te=new t_(J),re=new Nv(R,he,lt,A,_e,Te),xe=new ey(R,J),ue=new Fv,ae=new Hv(lt),ke=new K0(R,he,y,Y,_,o),Ie=new Zv(R,Y,A),se=new ty(O,V,A,y),de=new Q0(O,lt,V),ne=new d_(O,lt,V),V.programs=re.programs,R.capabilities=A,R.extensions=lt,R.properties=J,R.renderLists=ue,R.shadowMap=Ie,R.state=y,R.info=V}b!==yn&&(w=new __(b,t.width,t.height,l,s,r));let ve=new hu(R,O);this.xr=ve,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(T){T!==void 0&&(te=T,this.setSize(Ge,G,!1))},this.getSize=function(T){return T.set(Ge,G)},this.setSize=function(T,U,Q=!0){if(ve.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=T,G=U,t.width=Math.floor(T*te),t.height=Math.floor(U*te),Q===!0&&(t.style.width=T+"px",t.style.height=U+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Ge*te,G*te).floor()},this.setDrawingBufferSize=function(T,U,Q){Ge=T,G=U,te=Q,t.width=Math.floor(T*Q),t.height=Math.floor(U*Q),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(b===yn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(H)},this.getViewport=function(T){return T.copy(Se)},this.setViewport=function(T,U,Q,Z){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,U,Q,Z),y.viewport(H.copy(Se).multiplyScalar(te).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,U,Q,Z){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,U,Q,Z),y.scissor(ie.copy(Xe).multiplyScalar(te).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(T){y.setScissorTest(At=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){Oe=T},this.getClearColor=function(T){return T.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,Q=!0){let Z=0;if(T){let X=!1;if(N!==null){let we=N.texture.format;X=m.has(we)}if(X){let we=N.texture.type,Re=f.has(we),be=ke.getClearColor(),Le=ke.getClearAlpha(),De=be.r,Ye=be.g,je=be.b;Re?(E[0]=De,E[1]=Ye,E[2]=je,E[3]=Le,O.clearBufferuiv(O.COLOR,0,E)):(C[0]=De,C[1]=Ye,C[2]=je,C[3]=Le,O.clearBufferiv(O.COLOR,0,C))}else Z|=O.COLOR_BUFFER_BIT}U&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Nn,!1),ke.dispose(),ue.dispose(),ae.dispose(),J.dispose(),he.dispose(),Y.dispose(),_e.dispose(),se.dispose(),re.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Yu),ve.removeEventListener("sessionend",Ju),es.stop()};function nt(T){T.preventDefault(),zc("WebGLRenderer: Context Lost."),P=!0}function it(){zc("WebGLRenderer: Context Restored."),P=!1;let T=V.autoReset,U=Ie.enabled,Q=Ie.autoUpdate,Z=Ie.needsUpdate,X=Ie.type;ce(),V.autoReset=T,Ie.enabled=U,Ie.autoUpdate=Q,Ie.needsUpdate=Z,Ie.type=X}function Nn(T){We("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zn(T){let U=T.target;U.removeEventListener("dispose",Zn),uf(U)}function uf(T){hf(T),J.remove(T)}function hf(T){let U=J.get(T).programs;U!==void 0&&(U.forEach(function(Q){re.releaseProgram(Q)}),T.isShaderMaterial&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,Q,Z,X,we){U===null&&(U=Pe);let Re=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=ff(T,U,Q,Z,X);y.setMaterial(Z,Re);let Le=Q.index,De=1;if(Z.wireframe===!0){if(Le=$.getWireframeAttribute(Q),Le===void 0)return;De=2}let Ye=Q.drawRange,je=Q.attributes.position,Ne=Ye.start*De,ct=(Ye.start+Ye.count)*De;we!==null&&(Ne=Math.max(Ne,we.start*De),ct=Math.min(ct,(we.start+we.count)*De)),Le!==null?(Ne=Math.max(Ne,0),ct=Math.min(ct,Le.count)):je!=null&&(Ne=Math.max(Ne,0),ct=Math.min(ct,je.count));let Dt=ct-Ne;if(Dt<0||Dt===1/0)return;_e.setup(X,Z,be,Q,Le);let _t,dt=de;if(Le!==null&&(_t=ge.get(Le),dt=ne,dt.setIndex(_t)),X.isMesh)Z.wireframe===!0?(y.setLineWidth(Z.wireframeLinewidth*bt()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(X.isLine){let Kt=Z.linewidth;Kt===void 0&&(Kt=1),y.setLineWidth(Kt*bt()),X.isLineSegments?dt.setMode(O.LINES):X.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else X.isPoints?dt.setMode(O.POINTS):X.isSprite&&dt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Kt=X._multiDrawStarts,Ce=X._multiDrawCounts,ln=X._multiDrawCount,rt=Le?ge.get(Le).bytesPerElement:1,wn=J.get(Z).currentProgram.getUniforms();for(let Xn=0;Xn<ln;Xn++)wn.setValue(O,"_gl_DrawID",Xn),dt.render(Kt[Xn]/rt,Ce[Xn])}else if(X.isInstancedMesh)dt.renderInstances(Ne,Dt,X.count);else if(Q.isInstancedBufferGeometry){let Kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ce=Math.min(Q.instanceCount,Kt);dt.renderInstances(Ne,Dt,Ce)}else dt.render(Ne,Dt)};function Xu(T,U,Q,Z){I!==null&&T.isNodeMaterial&&I.setObject(Z,T),Qe===!0&&Te.setState(T,Q,!1),T.transparent===!0&&T.side===vn&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,Ra(T,U,Z),T.side=Vi,T.needsUpdate=!0,Ra(T,U,Z),T.side=vn):Ra(T,U,Z)}this.compile=function(T,U,Q=null){Q===null&&(Q=T),I!==null&&I.renderStart(T,U,Q),M=ae.get(Q),M.init(U),g.push(M),Q.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==Q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),at=this.localClippingEnabled,Qe=Te.init(this.clippingPlanes,at),Qe===!0&&Te.setGlobalState(this.clippingPlanes,U),I!==null&&Ie.render(M.state.shadowsArray,Q,U);let Z=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let we=X.material;if(we)if(Array.isArray(we))for(let Re=0;Re<we.length;Re++){let be=we[Re];Xu(be,Q,U,X),Z.add(be)}else Xu(we,Q,U,X),Z.add(we)}),M=g.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(T,U,Q=null){let Z=this.compile(T,U,Q);return new Promise(X=>{function we(){if(Z.forEach(function(Re){let Le=J.get(Re).currentProgram;(Le===void 0||Le.isReady())&&Z.delete(Re)}),Z.size===0){X(T);return}setTimeout(we,10)}lt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Yl=null;function df(T){Yl&&Yl(T)}function Yu(){es.stop()}function Ju(){es.start()}let es=new Dd;es.setAnimationLoop(df),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(T){Yl=T,ve.setAnimationLoop(T),T===null?es.stop():es.start()},ve.addEventListener("sessionstart",Yu),ve.addEventListener("sessionend",Ju),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(T,U);let Q=ve.enabled===!0&&ve.isPresenting===!0,Z=w!==null&&(N===null||Q)&&w.begin(R,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(U),U=ve.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,N),M=ae.get(T,g.length),M.init(U),M.state.textureUnits=ee.getTextureUnits(),g.push(M),qe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ze.setFromProjectionMatrix(qe,kn,U.reversedDepth),at=this.localClippingEnabled,Qe=Te.init(this.clippingPlanes,at),x=ue.get(T,S.length),x.init(),S.push(x),ve.enabled===!0&&ve.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&Jl(Re,U,-1/0,R.sortObjects)}Jl(T,U,0,R.sortObjects),x.finish(),I!==null&&I.updateLights(M.state.lightsArray),R.sortObjects===!0&&x.sort(me,Oe),tt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,tt&&ke.addToRenderList(x,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Qe===!0&&Te.beginShadows();let X=M.state.shadowsArray;if(Ie.render(X,T,U),Qe===!0&&Te.endShadows(),(Z&&w.hasRenderPass())===!1){let Re=x.opaque,be=x.transmissive;if(M.setupLights(),U.isArrayCamera){let Le=U.cameras;if(be.length>0)for(let De=0,Ye=Le.length;De<Ye;De++){let je=Le[De];ju(Re,be,T,je)}tt&&ke.render(T);for(let De=0,Ye=Le.length;De<Ye;De++){let je=Le[De];Ku(x,T,je,je.viewport)}}else be.length>0&&ju(Re,be,T,U),tt&&ke.render(T),Ku(x,T,U)}N!==null&&K===0&&(ee.updateMultisampleRenderTarget(N),ee.updateRenderTargetMipmap(N)),Z&&w.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),_e.resetDefaultState(),F=-1,W=null,g.pop(),g.length>0?(M=g[g.length-1],ee.setTextureUnits(M.state.textureUnits),Qe===!0&&Te.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?x=S[S.length-1]:x=null,I!==null&&I.renderEnd()};function Jl(T,U,Q,Z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLightProbeGrid)M.pushLightProbeGrid(T);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(ze)){Z&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);let Re=Y.update(T),be=T.material;be.visible&&x.push(T,Re,be,Q,Ct.z,null,U)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(ze))){let Re=Y.update(T),be=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ct.copy(Re.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(be)){let Le=Re.groups;for(let De=0,Ye=Le.length;De<Ye;De++){let je=Le[De],Ne=be[je.materialIndex];Ne&&Ne.visible&&x.push(T,Re,Ne,Q,Ct.z,je,U)}}else be.visible&&x.push(T,Re,be,Q,Ct.z,null,U)}}let we=T.children;for(let Re=0,be=we.length;Re<be;Re++)Jl(we[Re],U,Q,Z)}function Ku(T,U,Q,Z){let{opaque:X,transmissive:we,transparent:Re}=T;M.setupLightsView(Q),Qe===!0&&Te.setGlobalState(R.clippingPlanes,Q),Z&&y.viewport(H.copy(Z)),X.length>0&&Ca(X,U,Q),we.length>0&&Ca(we,U,Q),Re.length>0&&Ca(Re,U,Q),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function ju(T,U,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ne=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new wt(1,1,{generateMipmaps:!0,type:Ne?kt:yn,minFilter:Gi,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let we=M.state.transmissionRenderTarget[Z.id],Re=Z.viewport||H;we.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Le=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(Ae),Ee=R.getClearAlpha(),Ee<1&&R.setClearColor(16777215,.5),R.clear(),tt&&ke.render(Q);let Ye=R.toneMapping;R.toneMapping=Vn;let je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),Qe===!0&&Te.setGlobalState(R.clippingPlanes,Z),Ca(T,Q,Z),ee.updateMultisampleRenderTarget(we),ee.updateRenderTargetMipmap(we),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ct=0,Dt=U.length;ct<Dt;ct++){let _t=U[ct],{object:dt,geometry:Kt,material:Ce,group:ln}=_t;if(Ce.side===vn&&dt.layers.test(Z.layers)){let rt=Ce.side;Ce.side=Zt,Ce.needsUpdate=!0,Qu(dt,Q,Z,Kt,Ce,ln),Ce.side=rt,Ce.needsUpdate=!0,Ne=!0}}Ne===!0&&(ee.updateMultisampleRenderTarget(we),ee.updateRenderTargetMipmap(we))}R.setRenderTarget(be,Le,De),R.setClearColor(Ae,Ee),je!==void 0&&(Z.viewport=je),R.toneMapping=Ye}function Ca(T,U,Q){let Z=U.isScene===!0?U.overrideMaterial:null;for(let X=0,we=T.length;X<we;X++){let Re=T[X],{object:be,geometry:Le,group:De}=Re,Ye=Re.material;Ye.allowOverride===!0&&Z!==null&&(Ye=Z),be.layers.test(Q.layers)&&Qu(be,U,Q,Le,Ye,De)}}function Qu(T,U,Q,Z,X,we){I!==null&&X.isNodeMaterial&&I.setObject(T,X),T.onBeforeRender(R,U,Q,Z,X,we),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,U,Q,Z,T,we),X.transparent===!0&&X.side===vn&&X.forceSinglePass===!1?(X.side=Zt,X.needsUpdate=!0,R.renderBufferDirect(Q,U,Z,X,T,we),X.side=Vi,X.needsUpdate=!0,R.renderBufferDirect(Q,U,Z,X,T,we),X.side=vn):R.renderBufferDirect(Q,U,Z,X,T,we),T.onAfterRender(R,U,Q,Z,X,we)}function Ra(T,U,Q){U.isScene!==!0&&(U=Pe);let Z=J.get(T),X=M.state.lights,we=M.state.shadowsArray,Re=X.state.version,be=re.getParameters(T,X.state,we,U,Q,M.state.lightProbeGridArray),Le=re.getProgramCacheKey(be),De=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,Z.fog=U.fog;let Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=he.get(T.envMap||Z.environment,Ye),Z.envMapRotation=Z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",Zn),De=new Map,Z.programs=De);let je=De.get(Le);if(je!==void 0){if(Z.currentProgram===je&&Z.lightsStateVersion===Re)return th(T,be),je}else be.uniforms=re.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,Q,be),T.onBeforeCompile(be,R),je=re.acquireProgram(be,Le),De.set(Le,je),Z.uniforms=be.uniforms;let Ne=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=Te.uniform),th(T,be),Z.needsLights=gf(T),Z.lightsStateVersion=Re,Z.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.lightProbeGrid=M.state.lightProbeGridArray.length>0,Z.currentProgram=je,Z.uniformsList=null,je}function eh(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function th(T,U){let Q=J.get(T);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function pf(T,U){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;v.setFromMatrixPosition(U.matrixWorld);for(let Q=0,Z=T.length;Q<Z;Q++){let X=T[Q];if(X.texture!==null&&X.boundingBox.containsPoint(v))return X}return null}function ff(T,U,Q,Z,X){U.isScene!==!0&&(U=Pe),ee.resetTextureUnits();let we=U.fog,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?U.environment:null,be=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ke.workingColorSpace,Le=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,De=he.get(Z.envMap||Re,Le),Ye=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!Q.morphAttributes.position,ct=!!Q.morphAttributes.normal,Dt=!!Q.morphAttributes.color,_t=Vn;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(_t=R.toneMapping);let dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Kt=dt!==void 0?dt.length:0,Ce=J.get(Z),ln=M.state.lights;if(Qe===!0&&(at===!0||T!==W)){let mt=T===W&&Z.id===F;Te.setState(Z,T,mt)}let rt=!1;Z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==ln.state.version||Ce.outputColorSpace!==be||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==De||Z.fog===!0&&Ce.fog!==we||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Te.numPlanes||Ce.numIntersection!==Te.numIntersection)||Ce.vertexAlphas!==Ye||Ce.vertexTangents!==je||Ce.morphTargets!==Ne||Ce.morphNormals!==ct||Ce.morphColors!==Dt||Ce.toneMapping!==_t||Ce.morphTargetsCount!==Kt||!!Ce.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(rt=!0):(rt=!0,Ce.__version=Z.version);let wn=Ce.currentProgram;rt===!0&&(wn=Ra(Z,U,X),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,wn,Ce));let Xn=!1,Ti=!1,xs=!1,ut=wn.getUniforms(),Rt=Ce.uniforms;if(y.useProgram(wn.program)&&(Xn=!0,Ti=!0,xs=!0),Z.id!==F&&(F=Z.id,Ti=!0),Ce.needsLights){let mt=pf(M.state.lightProbeGridArray,X);Ce.lightProbeGrid!==mt&&(Ce.lightProbeGrid=mt,Ti=!0)}if(Xn||W!==T){y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ut.setValue(O,"projectionMatrix",T.projectionMatrix),ut.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ai=ut.map.cameraPosition;Ai!==void 0&&Ai.setValue(O,ft.setFromMatrixPosition(T.matrixWorld)),A.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ut.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,Ti=!0,xs=!0)}if(Ce.needsLights&&(ln.state.sunShadowMap.length>0&&ut.setValue(O,"sunShadowMap",ln.state.sunShadowMap,ee),ln.state.directionalShadowMap.length>0&&ut.setValue(O,"directionalShadowMap",ln.state.directionalShadowMap,ee),ln.state.spotShadowMap.length>0&&ut.setValue(O,"spotShadowMap",ln.state.spotShadowMap,ee),ln.state.pointShadowMap.length>0&&ut.setValue(O,"pointShadowMap",ln.state.pointShadowMap,ee)),X.isSkinnedMesh){ut.setOptional(O,X,"bindMatrix"),ut.setOptional(O,X,"bindMatrixInverse");let mt=X.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),ut.setValue(O,"boneTexture",mt.boneTexture,ee))}X.isBatchedMesh&&(ut.setOptional(O,X,"batchingTexture"),ut.setValue(O,"batchingTexture",X._matricesTexture,ee),ut.setOptional(O,X,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",X._indirectTexture,ee),ut.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",X._colorsTexture,ee));let Ei=Q.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&D.update(X,Q,wn),(Ti||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,ut.setValue(O,"receiveShadow",X.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&U.environment!==null&&(Rt.envMapIntensity.value=U.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=iy()),Ti){if(ut.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&mf(Rt,xs),we&&Z.fog===!0&&xe.refreshFogUniforms(Rt,we),xe.refreshMaterialUniforms(Rt,Z,te,G,M.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.lightProbeGrid){let mt=Ce.lightProbeGrid;Rt.probesSH.value=mt.texture,Rt.probesMin.value.copy(mt.boundingBox.min),Rt.probesMax.value.copy(mt.boundingBox.max),Rt.probesResolution.value.copy(mt.resolution)}Qs.upload(O,eh(Ce),Rt,ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qs.upload(O,eh(Ce),Rt,ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ut.setValue(O,"center",X.center),ut.setValue(O,"modelViewMatrix",X.modelViewMatrix),ut.setValue(O,"normalMatrix",X.normalMatrix),ut.setValue(O,"modelMatrix",X.matrixWorld),Z.uniformsGroups!==void 0){let mt=Z.uniformsGroups;for(let Ai=0,bs=mt.length;Ai<bs;Ai++){let ih=mt[Ai];se.update(ih,wn),se.bind(ih,wn)}}return wn}function mf(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function gf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,U,Q){let Z=J.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),J.get(T.texture).__webglTexture=U,J.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let Q=J.get(T);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Q=0){N=T,j=U,K=Q;let Z=null,X=!1,we=!1;if(T){let be=J.get(T);if(be.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(O.FRAMEBUFFER,be.__webglFramebuffer),H.copy(T.viewport),ie.copy(T.scissor),le=T.scissorTest,y.viewport(H),y.scissor(ie),y.setScissorTest(le),F=-1;return}else if(be.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(be.__hasExternalTextures)ee.rebindTextures(T,J.get(T.texture).__webglTexture,J.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(be.__boundDepthTexture!==Ye){if(Ye!==null&&J.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let De=J.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[U])?Z=De[U][Q]:Z=De[U],X=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?Z=J.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?Z=De[Q]:Z=De,H.copy(T.viewport),ie.copy(T.scissor),le=T.scissorTest}else H.copy(Se).multiplyScalar(te).floor(),ie.copy(Xe).multiplyScalar(te).floor(),le=At;if(Q!==0&&(Z=k),y.bindFramebuffer(O.FRAMEBUFFER,Z)&&y.drawBuffers(T,Z),y.viewport(H),y.scissor(ie),y.setScissorTest(le),X){let be=J.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Q)}else if(we){let be=U;for(let Le=0;Le<T.textures.length;Le++){let De=J.get(T.textures[Le]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Le,De.__webglTexture,Q,be)}}else if(T!==null&&Q!==0){let be=J.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,be.__webglTexture,Q)}F=-1};function nh(T){let U=J.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=A.textureFormatReadable(T.format),U.__typeReadable=A.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,Q,Z,X,we,Re,be=0){if(!(T&&T.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le){y.bindFramebuffer(O.FRAMEBUFFER,Le);try{let De=T.textures[be],Ye=De.format,je=De.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+be);let Ne=nh(De);if(Ne.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Z&&Q>=0&&Q<=T.height-X&&O.readPixels(U,Q,Z,X,pe.convert(Ye),pe.convert(je),we)}finally{let De=N!==null?J.get(N).__webglFramebuffer:null;y.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,U,Q,Z,X,we,Re,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Le=Le[Re]),Le)if(U>=0&&U<=T.width-Z&&Q>=0&&Q<=T.height-X){y.bindFramebuffer(O.FRAMEBUFFER,Le);let De=T.textures[be],Ye=De.format,je=De.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+be);let Ne=nh(De);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ct),O.bufferData(O.PIXEL_PACK_BUFFER,we.byteLength,O.STREAM_READ),O.readPixels(U,Q,Z,X,pe.convert(Ye),pe.convert(je),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Dt=N!==null?J.get(N).__webglFramebuffer:null;y.bindFramebuffer(O.FRAMEBUFFER,Dt);let _t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ld(O,_t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ct),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,we),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ct),O.deleteSync(_t),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,Q=0){let Z=Math.pow(2,-Q),X=Math.floor(T.image.width*Z),we=Math.floor(T.image.height*Z),Re=U!==null?U.x:0,be=U!==null?U.y:0;ee.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Re,be,X,we),y.unbindTexture()},this.copyTextureToTexture=function(T,U,Q=null,Z=null,X=0,we=0){let Re,be,Le,De,Ye,je,Ne,ct,Dt,_t=T.isCompressedTexture?T.mipmaps[we]:T.image;if(Q!==null)Re=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,De=Q.min.x,Ye=Q.min.y,je=Q.isBox3?Q.min.z:0;else{let Rt=Math.pow(2,-X);Re=Math.floor(_t.width*Rt),be=Math.floor(_t.height*Rt),T.isDataArrayTexture?Le=_t.depth:T.isData3DTexture?Le=Math.floor(_t.depth*Rt):Le=1,De=0,Ye=0,je=0}Z!==null?(Ne=Z.x,ct=Z.y,Dt=Z.z):(Ne=0,ct=0,Dt=0);let dt=pe.convert(U.format),Kt=pe.convert(U.type),Ce;U.isData3DTexture?(ee.setTexture3D(U,0),Ce=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ee.setTexture2DArray(U,0),Ce=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(U,0),Ce=O.TEXTURE_2D),y.activeTexture(O.TEXTURE0),y.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),y.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),y.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let ln=y.getParameter(O.UNPACK_ROW_LENGTH),rt=y.getParameter(O.UNPACK_IMAGE_HEIGHT),wn=y.getParameter(O.UNPACK_SKIP_PIXELS),Xn=y.getParameter(O.UNPACK_SKIP_ROWS),Ti=y.getParameter(O.UNPACK_SKIP_IMAGES);y.pixelStorei(O.UNPACK_ROW_LENGTH,_t.width),y.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t.height),y.pixelStorei(O.UNPACK_SKIP_PIXELS,De),y.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),y.pixelStorei(O.UNPACK_SKIP_IMAGES,je);let xs=T.isDataArrayTexture||T.isData3DTexture,ut=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Rt=J.get(T),Ei=J.get(U),mt=J.get(Rt.__renderTarget),Ai=J.get(Ei.__renderTarget);y.bindFramebuffer(O.READ_FRAMEBUFFER,mt.__webglFramebuffer),y.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let bs=0;bs<Le;bs++)xs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,J.get(T).__webglTexture,X,je+bs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,J.get(U).__webglTexture,we,Dt+bs)),O.blitFramebuffer(De,Ye,Re,be,Ne,ct,Re,be,O.DEPTH_BUFFER_BIT,O.NEAREST);y.bindFramebuffer(O.READ_FRAMEBUFFER,null),y.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||J.has(T)){let Rt=J.get(T),Ei=J.get(U);y.bindFramebuffer(O.READ_FRAMEBUFFER,L),y.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let mt=0;mt<Le;mt++)xs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.__webglTexture,X,je+mt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,X),ut?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ei.__webglTexture,we,Dt+mt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ei.__webglTexture,we),X!==0?O.blitFramebuffer(De,Ye,Re,be,Ne,ct,Re,be,O.COLOR_BUFFER_BIT,O.NEAREST):ut?O.copyTexSubImage3D(Ce,we,Ne,ct,Dt+mt,De,Ye,Re,be):O.copyTexSubImage2D(Ce,we,Ne,ct,De,Ye,Re,be);y.bindFramebuffer(O.READ_FRAMEBUFFER,null),y.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ut?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ce,we,Ne,ct,Dt,Re,be,Le,dt,Kt,_t.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,we,Ne,ct,Dt,Re,be,Le,dt,_t.data):O.texSubImage3D(Ce,we,Ne,ct,Dt,Re,be,Le,dt,Kt,_t):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,we,Ne,ct,Re,be,dt,Kt,_t.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,we,Ne,ct,_t.width,_t.height,dt,_t.data):O.texSubImage2D(O.TEXTURE_2D,we,Ne,ct,Re,be,dt,Kt,_t);y.pixelStorei(O.UNPACK_ROW_LENGTH,ln),y.pixelStorei(O.UNPACK_IMAGE_HEIGHT,rt),y.pixelStorei(O.UNPACK_SKIP_PIXELS,wn),y.pixelStorei(O.UNPACK_SKIP_ROWS,Xn),y.pixelStorei(O.UNPACK_SKIP_IMAGES,Ti),we===0&&U.generateMipmaps&&O.generateMipmap(Ce),y.unbindTexture()},this.initRenderTarget=function(T){J.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),y.unbindTexture()},this.resetState=function(){j=0,K=0,N=null,y.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var nn={high:{label:"High",scale:1,minScale:.75,maxDpr:2,surface:5,spots:!0,particles:9e3,glow:2,rays:!0,lens:{res:1,taps:4},stars:7e3,bloom:{strength:.42,radius:.32,threshold:.9,res:1},cells:!0},medium:{label:"Medium",scale:.85,minScale:.7,maxDpr:1.5,surface:3,spots:!0,particles:4e3,glow:1,rays:!1,lens:{res:.75,taps:1},stars:4e3,bloom:{strength:.35,radius:.3,threshold:.92,res:.5},cells:!1},low:{label:"Low",scale:.65,minScale:.5,maxDpr:1,surface:1,spots:!1,particles:1500,glow:1,rays:!1,lens:{res:.5,taps:1},stars:1600,bloom:null,cells:!1}},Tl=["low","medium","high"],qi={frames:90,fast:18.5,keepHigh:19.5,slow:34,timeout:6e3},aa={fps:30,seconds:4,step:.1};function Vd(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}function Hd(n){let e=new Ml({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});return e.toneMapping=ls,e.toneMappingExposure=1,e.outputColorSpace=un,e.setClearColor(66055,1),e}var tr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sy=new mi(-1,1,1,-1,0,1),pu=class extends Ot{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}},ry=new pu,Zi=class{constructor(e){this._mesh=new ht(ry,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nr=class extends xn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof st?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_i.clone(e.uniforms),this.material=new st({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var oa=class extends xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},El=class extends xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Al=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Be);this._width=i.width,this._height=i.height,t=new wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nr(tr),this.copyPass.material.blending=En,this.timer=new Vr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}oa!==void 0&&(a instanceof oa?i=!0:a instanceof El&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cl=class extends xn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Gd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ir=class n extends xn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wt(r,a,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new wt(r,a,{type:kt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new wt(r,a,{type:kt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let l=Gd;this.highPassUniforms=_i.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new st({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_i.clone(tr.uniforms),this.blendMaterial=new st({uniforms:this.copyUniforms,vertexShader:tr.vertexShader,fragmentShader:tr.fragmentShader,premultipliedAlpha:!0,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new pi,this._fsQuad=new Zi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Be(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let l=t[a],o=a+1<e?t[a+1]:0,c=l+o;s.push((a*l+(a+1)*o)/c),r.push(c)}return new st({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new st({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ir.BlurDirectionX=new Be(1,0);ir.BlurDirectionY=new Be(0,1);var la={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Rl=class extends xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=_i.clone(la.uniforms),this.material=new $s({name:la.name,uniforms:this.uniforms,vertexShader:la.vertexShader,fragmentShader:la.fragmentShader}),this._fsQuad=new Zi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ca=`
  float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0, n = 0.0; for (int i = 0; i < OCTAVES; i++){ s += a * noise3(p); n += a; p = p * 2.03 + 19.1; a *= 0.5; } return s / n; }
`;function ay(n){let e=new Float32Array(n*3),t=new Float32Array(n),i=new Float32Array(n*3),s=12345,r=()=>(s=s*1664525+1013904223>>>0)/4294967296;for(let c=0;c<n;c++){let h=r()*2-1,d=r()*Math.PI*2,u=Math.sqrt(1-h*h);e[c*3]=u*Math.cos(d)*9e3,e[c*3+1]=h*9e3,e[c*3+2]=u*Math.sin(d)*9e3;let p=r();t[c]=.9+2.6*p*p*p+(r()<.006?2.2:0);let _=r(),b=_<.12?[.7,.8,1]:_<.3?[1,.78,.55]:_<.55?[1,.93,.82]:[.93,.95,1],m=.85+.15*r();i[c*3]=b[0]*m,i[c*3+1]=b[1]*m,i[c*3+2]=b[2]*m}let a=new Ot;a.setAttribute("position",new Pt(e,3)),a.setAttribute("aSize",new Pt(t,1)),a.setAttribute("aTint",new Pt(i,3));let l=new st({uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a, a); }`,blending:zn,depthWrite:!1,transparent:!0}),o=new Gs(a,l);return o.frustumCulled=!1,o.renderOrder=-3,o}var oy=`
  uniform vec3 uBand; uniform float uGain; varying vec3 vDir;
  ${ca}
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
  void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,ly=`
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
  ${ca}
  #ifdef CELLS
  ${ly}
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
  }`,vi=8,cy=`
  uniform float uOuter[${vi}]; uniform vec3 uCol[${vi}]; uniform float uBurn[${vi}]; uniform int uN; uniform float uTime; uniform float uBright;
  varying vec3 vP;
  ${ca}
  void main(){
    float r = length(vP.xy);
    if (r > 1.0) discard;
    vec3 col = vec3(0.0); float edge = 1.0, outer = 1.0, inner = 0.0, burn = 0.0; int k = -1;
    for (int i = 0; i < ${vi}; i++) {
      if (i >= uN) break;
      if (r <= uOuter[i]) { k = i; col = uCol[i]; outer = uOuter[i]; burn = uBurn[i]; }
    }
    for (int i = 0; i < ${vi}; i++) { if (i == k + 1 && i < uN) inner = uOuter[i]; }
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
  }`,Wd="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",$d=`
  uniform vec3 uColor; uniform float uStrength; uniform float uFall; uniform float uTime; uniform float uRays;
  varying vec2 vUv;
  void main(){
    vec2 p = (vUv - 0.5) * 2.0; float d = length(p);
    float a = exp(-max(d - 0.18, 0.0) * uFall) * smoothstep(1.0, 0.7, d);
    float ang = atan(p.y, p.x);
    a *= 1.0 + uRays * (0.35 * sin(ang * 7.0 + uTime * 0.2) * sin(ang * 3.0 - uTime * 0.13));
    gl_FragColor = vec4(uColor * a * uStrength, 1.0);
  }`,uy=`
  attribute vec3 aDir; attribute float aR; attribute vec3 aCol; attribute float aSize;
  uniform float uRadius; uniform float uPx; varying vec3 vCol;
  void main(){
    vec3 p = aDir * uRadius * aR;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vCol = aCol;
    gl_PointSize = clamp(aSize * uRadius * 0.2 * uPx / max(-mv.z, 0.1), 1.5, 14.0);
    gl_Position = projectionMatrix * mv;
  }`,hy=`
  uniform float uAlpha; varying vec3 vCol;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * uAlpha * 0.7; gl_FragColor = vec4(vCol * a, a); }`;function qd(n,e){let t=e==="nebula"?777:4242,i=()=>(t=t*16807%2147483647)/2147483647,s=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n*3),l=new Float32Array(n),o=new z;for(let u=0;u<n;u++){let p=i()*2-1,_=i()*Math.PI*2,b=Math.sqrt(1-p*p);o.set(b*Math.cos(_),p,b*Math.sin(_));let m;if(e==="nebula"){m=(.75+.55*o.y*o.y)*(.92+.16*i()),i()<.35&&(m*=.55+.35*i());let E=Math.min(1,Math.max(0,(m-.4)/.9));a[u*3]=.35+.65*E,a[u*3+1]=.85-.55*E,a[u*3+2]=.8-.45*E,l[u]=.05+.08*i()}else{m=(.9+.12*(Math.sin(o.x*9+1.3)*Math.sin(o.y*7+.4)*Math.sin(o.z*8+2.1)))*(.94+.12*i());let E=i();a[u*3]=1,a[u*3+1]=.55+.4*E,a[u*3+2]=.3+.5*E*E,l[u]=.05+.1*i()}s[u*3]=o.x,s[u*3+1]=o.y,s[u*3+2]=o.z,r[u]=m}let c=new Ot;c.setAttribute("position",new Pt(new Float32Array(n*3),3)),c.setAttribute("aDir",new Pt(s,3)),c.setAttribute("aR",new Pt(r,1)),c.setAttribute("aCol",new Pt(a,3)),c.setAttribute("aSize",new Pt(l,1));let h=new st({uniforms:{uRadius:{value:1},uAlpha:{value:0},uPx:{value:400}},vertexShader:uy,fragmentShader:hy,blending:zn,depthWrite:!1,transparent:!0}),d=new Gs(c,h);return d.frustumCulled=!1,d.visible=!1,d}var dy=`
  uniform float uStretch; varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vec3 p = position * vec3(1.0, uStretch, 1.0); vObj = position; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * (normal * vec3(1.0, 1.0 / uStretch, 1.0))); gl_Position = projectionMatrix * viewMatrix * w; }`,py=`
  uniform vec3 uIn; uniform vec3 uOut; uniform float uAlpha; uniform float uTime; uniform float uSeed; uniform float uRing;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${ca}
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
  }`,fy=`
  uniform vec3 uColor; uniform float uBright; uniform float uTime; varying vec3 vN; varying vec3 vW; varying vec3 vObj;
  ${ca}
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    float n = fbm(vObj * 6.0 + vec3(uTime * 0.05, 0.0, 0.0));
    vec3 c = uColor * (0.5 + 0.5 * pow(mu, 0.5)) * (0.85 + 0.3 * n) * uBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,my=`
  varying vec3 vN; varying vec3 vW;
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    vec3 c = mix(vec3(0.05, 0.10, 0.22), vec3(0.16, 0.32, 0.6), mu);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`,Zd="varying vec3 vN; varying vec3 vW; varying vec3 vObj; void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",gy=`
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
  }`,_y={uniforms:{tDiffuse:{value:null},uRes:{value:new Be(1,1)},uCenter:{value:new Be},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Xd(n){let e=new Hs,t=new en(40,16/10,.01,4e4),i=null,s=null,r=new z(-Math.SQRT1_2,-.3,-Math.SQRT1_2).normalize(),a=new z().crossVectors(r,new z(.25,1,0)).normalize(),l=new st({uniforms:{uBand:{value:a},uGain:{value:1}},defines:{OCTAVES:3},side:Zt,depthWrite:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:oy}),o=new ht(new Bn(12e3,48,24),l);o.renderOrder=-4,o.frustumCulled=!1,e.add(o);let c=new Kn;e.add(c);let h={uColor:{value:new Fe(1,1,1)},uTime:{value:0},uCut:{value:0},uBright:{value:1.15},uSpots:{value:1},uCells:{value:12},uConv:{value:1}},d=new st({uniforms:h,vertexShader:fu,fragmentShader:mu,defines:{OCTAVES:3}}),u=new ht(new Bn(1,96,64),d);c.add(u);let p={uOuter:{value:new Array(vi).fill(0)},uCol:{value:Array.from({length:vi},()=>new Fe)},uBurn:{value:new Array(vi).fill(0)},uN:{value:0},uTime:{value:0},uBright:{value:1}},_=new st({uniforms:p,side:vn,defines:{OCTAVES:2},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:cy}),b=new Or(1,96,-Math.PI/2,Math.PI),m=new ht(b,_);m.rotation.y=-Math.PI/2;let f=new ht(b,_),E=new Kn;E.add(m,f),E.visible=!1,c.add(E);let C=$=>{let Y=new st({uniforms:{uColor:{value:new Fe},uStrength:{value:0},uFall:{value:$},uTime:{value:0},uRays:{value:0}},vertexShader:Wd,fragmentShader:$d,blending:zn,transparent:!0,depthWrite:!1}),re=new ht(new fi(1,1),Y);return re.renderOrder=2,re.visible=!1,e.add(re),re},v=[C(5.5),C(2.2)],x=new st({uniforms:{...h,uCut:{value:0}},vertexShader:fu,fragmentShader:mu,defines:{OCTAVES:3}}),M=new ht(new Bn(1,64,40),x);M.visible=!1,e.add(M);let S=C(5.5),g={uColor:{value:new Fe(1,1,1)},uTime:h.uTime,uCut:{value:0},uBright:{value:1.1},uSpots:{value:.5},uCells:{value:12},uConv:{value:1}},w=new st({uniforms:g,vertexShader:fu,fragmentShader:mu,defines:{OCTAVES:2}}),R=new ht(new Bn(1,32,20),w);R.visible=!1,e.add(R);let P=C(5.5),I=new z,k=new z,L=null;function B($,Y,re,xe){k.copy(Y).sub(t.position);let ue=k.length(),ae=Math.min(re,ue*.5);k.normalize().multiplyScalar(ae).add(Y),Nt($,re*xe*((ue+ae)/ue),k)}let j=null,K=null,N=($,Y,re,xe,ue)=>{let ae=new st({uniforms:{uIn:{value:new Fe(...$)},uOut:{value:new Fe(...Y)},uAlpha:{value:0},uTime:{value:0},uSeed:{value:xe},uStretch:{value:re},uRing:{value:ue}},vertexShader:dy,fragmentShader:py,defines:{OCTAVES:3},blending:zn,transparent:!0,depthWrite:!1,side:vn}),Te=new ht(new Bn(1,64,48),ae);return Te.visible=!1,Te.renderOrder=3,e.add(Te),Te},F=N([.2,.75,.7],[.95,.25,.3],1.3,3,1),W=N([1,.85,.55],[1,.35,.12],1,11,0),H=[new Fe(.85,.92,1),new Fe(1,.75,.45)],ie=[new Fe(1,.55,.25),new Fe(.85,.18,.1)],le={uColor:{value:new Fe(.85,.9,1)},uBright:{value:2.2},uTime:{value:0}},Ae=new st({uniforms:le,vertexShader:Zd,fragmentShader:fy,defines:{OCTAVES:2}}),Ee=new ht(new Bn(1,48,32),Ae);Ee.visible=!1,e.add(Ee);let Ge=new ht(new fi(1,1),new st({uniforms:{uColor:{value:new Fe(.7,.8,1)},uStrength:{value:.8},uFall:{value:4.5},uTime:{value:0},uRays:{value:0}},vertexShader:Wd,fragmentShader:$d,blending:zn,transparent:!0,depthWrite:!1}));Ge.visible=!1,Ge.renderOrder=2,e.add(Ge);let G=new ht(new Bn(1,48,32),new st({vertexShader:Zd,fragmentShader:my}));G.visible=!1,e.add(G);let te=new ht(new kr(1,1.03,96),new pi({color:9416920,transparent:!0,depthWrite:!1,toneMapped:!1}));te.visible=!1,e.add(te);let me=null,Oe=new st({uniforms:{tScene:{value:null},uRes:{value:new Be(1,1)},uCenter:{value:new Be},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:gy,depthTest:!1,depthWrite:!1}),Se=new Hs,Xe=new ht(new fi(2,2),Oe);Xe.frustumCulled=!1,Se.add(Xe);let At=new mi(-1,1,1,-1,0,1),ze=null,Qe=null,at=null,qe={w:1,h:1,pr:1};function ft(){ze&&(ze.dispose(),ze=null),i.bloom&&(ze=new Al(n),ze.addPass(new Cl(e,t)),at=new nr(_y),at.enabled=!1,ze.addPass(at),Qe=new ir(new Be(qe.w*i.bloom.res,qe.h*i.bloom.res),i.bloom.strength,i.bloom.radius,i.bloom.threshold),ze.addPass(Qe),ze.addPass(new Rl),Ct(qe.w,qe.h,qe.pr))}function Ct($,Y,re){qe={w:$,h:Y,pr:re},ze&&(ze.setPixelRatio(re),ze.setSize($,Y),Qe.resolution.set($*re*i.bloom.res,Y*re*i.bloom.res))}let Pe={kmPerUnit:1,starRadius:1,starVisible:!0,cut:0,layers:[],temp:5772,bright:1,glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0},tt=new z,bt=new z;function O($){i=$,s&&(e.remove(s),s.geometry.dispose(),s.material.dispose()),s=ay(i.stars),e.add(s),l.defines={OCTAVES:Math.min(4,i.surface)},i.surface<=1&&(l.defines.SKY_PLAIN=1),l.needsUpdate=!0,_.defines={OCTAVES:i.surface<=1?1:2},_.needsUpdate=!0,d.defines={OCTAVES:i.surface},i.spots&&(d.defines.SPOTS=1),i.cells&&(d.defines.CELLS=1),d.needsUpdate=!0,x.defines={...d.defines},x.needsUpdate=!0,w.defines={OCTAVES:Math.min(2,i.surface)},i.spots&&(w.defines.SPOTS=1),w.needsUpdate=!0;for(let Y of[j,K])Y&&(e.remove(Y),Y.geometry.dispose(),Y.material.dispose());j=qd(i.particles,"nebula"),e.add(j);for(let Y of[F,W,Ee])Y.material.defines={OCTAVES:Math.max(2,Math.min(4,i.surface-1))},i.surface<=1&&(Y.material.defines.NO_RIDGE=1),Y.material.needsUpdate=!0;K=qd(i.particles,"sn"),e.add(K),me&&(me.dispose(),me=null),ft()}function Nt($,Y,re){re?$.position.copy(re):$.position.set(0,0,0),$.quaternion.copy(t.quaternion),$.scale.set(Y,Y,Y)}function lt($,Y,re){Object.assign(Pe,re);let xe=Pe.kmPerUnit,ue=Pe.starRadius/xe,ae=re.layout||null;L=ae,I.set(1,0,0).applyQuaternion(t.quaternion),c.position.copy(I).multiplyScalar(ae?ae.main:0),c.visible=Pe.starVisible&&ue>1e-4,c.scale.setScalar(Math.max(ue,1e-4)),h.uTime.value=Y,h.uCut.value=Pe.cut>.5?1:0,h.uBright.value=(i.bloom?1:1.12)*Pe.bright,h.uSpots.value=Math.max(0,Math.min(1,(6500-(Pe.temp||6e3))/1500)),h.uConv.value=Math.max(.15,Math.min(1,(12e3-(Pe.temp||6e3))/6e3)),h.uCells.value=Pe.cellScale||12,E.visible=Pe.cut>.5&&c.visible,p.uTime.value=Y,p.uBright.value=Math.max(.4,Pe.bright);let Te=Pe.layers.slice(0,vi);p.uN.value=Te.length,Te.forEach((ce,ve)=>{p.uOuter.value[ve]=ce.outer,p.uCol.value[ve].setRGB(ce.color[0],ce.color[1],ce.color[2]),p.uBurn.value[ve]=ce.role==="core"||ce.role==="shell"?1:0});let Ie=Pe.rgb||[1,1,1];h.uColor.value.setRGB(Ie[0],Ie[1],Ie[2]);let ke=Pe.glow*(c.visible?1:0);if(v.forEach((ce,ve)=>{let nt=ke>.01&&ve<i.glow;if(ce.visible=nt,!nt)return;B(ce,c.position,ue,ve?5.2:2.7);let it=ce.material.uniforms;it.uColor.value.setRGB(Ie[0],Ie[1],Ie[2]),it.uStrength.value=ke*(i.bloom?ve?.07:.45:ve?.3:.8)*Pe.bright,it.uTime.value=Y,it.uRays.value=i.rays?.55:0}),M.visible=!!(ae&&ae.twin!==null)&&c.visible,S.visible=M.visible&&i.glow>1,M.visible){M.position.copy(I).multiplyScalar(ae.twin),M.scale.setScalar(Math.max(ue,1e-4)),M.quaternion.copy(c.quaternion),B(S,M.position,ue,2.7);let ce=S.material.uniforms;ce.uColor.value.setRGB(Ie[0],Ie[1],Ie[2]),ce.uStrength.value=ke*(i.bloom?.45:.8)*Pe.bright,ce.uTime.value=Y,ce.uRays.value=i.rays?.55:0}let D=ae&&ae.sun!==null?ae.sunR:0;if(R.visible=!!(ae&&ae.sun!==null&&ae.sunDraw)&&c.visible,P.visible=R.visible&&i.glow>1,R.visible){R.position.copy(I).multiplyScalar(ae.sun),R.scale.setScalar(Math.max(D,1e-5)),g.uColor.value.setRGB(ae.sunRgb[0],ae.sunRgb[1],ae.sunRgb[2]),g.uBright.value=i.bloom?1:1.12,B(P,R.position,D,2.7);let ce=P.material.uniforms;ce.uColor.value.setRGB(ae.sunRgb[0],ae.sunRgb[1],ae.sunRgb[2]),ce.uStrength.value=i.bloom?.45:.8,ce.uTime.value=Y,ce.uRays.value=0}let de=n.domElement.height/(2*Math.tan(Wn.degToRad(t.fov/2))),ne=Math.max(0,Math.min(1,Pe.snHeat===void 0?.5:Pe.snHeat));W.material.uniforms.uIn.value.copy(ie[0]).lerp(H[0],ne),W.material.uniforms.uOut.value.copy(ie[1]).lerp(H[1],ne);for(let[ce,ve,nt]of[[F,Pe.nebula,Pe.nebulaAlpha],[W,Pe.sn,Pe.snAlpha]])ce.visible=nt>.005,ce.scale.setScalar(Math.max(ve,1e-4)*.97),ce.material.uniforms.uAlpha.value=nt*(ce===F?i.bloom?.42:.75:i.bloom?.55:.7),ce.material.uniforms.uTime.value=Y;for(let[ce,ve,nt]of[[j,Pe.nebula,Pe.nebulaAlpha],[K,Pe.sn,Pe.snAlpha]])ce.visible=nt>.005,ce.material.uniforms.uRadius.value=ve,ce.material.uniforms.uAlpha.value=nt*(ce===j?.45:.8),ce.material.uniforms.uPx.value=de;let pe=Pe.remnantRadius/xe;Ee.visible=!!Pe.remnant&&Pe.remnantAlpha>.01,Ee.scale.setScalar(Math.max(pe,1e-5)),le.uBright.value=(Pe.remnant==="ns"?1.5:1.35)*Pe.remnantAlpha,Pe.remnant==="ns"?le.uColor.value.setRGB(.5,.66,1):le.uColor.value.setRGB(.88,.93,1),le.uTime.value=Y;let _e=7/(n.domElement.height/(2*Math.tan(Wn.degToRad(t.fov/2))*t.position.length())),se=!!Pe.remnant&&Pe.remnantPoint;if(Ge.visible=Ee.visible||se,Ge.visible&&(Nt(Ge,Math.max(pe*4,_e*n.getPixelRatio()*6)),Ge.material.uniforms.uStrength.value=.8*Math.max(Pe.remnantAlpha,se?1:0)),G.visible=Pe.earth,te.visible=Pe.earth,Pe.earth){let ce=Pe.earthRadius/xe,ve=Pe.earthOffset/xe;G.scale.setScalar(ce),G.position.set(0,0,0),bt.set(1,0,0).applyQuaternion(t.quaternion),G.position.copy(bt).multiplyScalar(ve),Nt(te,ce*1.04,G.position)}s&&(s.material.uniforms.uScale.value=n.getPixelRatio()),l.uniforms.uGain.value+=((Pe.bh?4:1)-l.uniforms.uGain.value)*Math.min(1,$*2)}function A($){let Y=t.position.length();return $/2/(Math.tan(Wn.degToRad(t.fov/2))*Y)}function y($,Y,re){return tt.copy($).project(t),tt.z>-1&&tt.z<1?{x:(tt.x*.5+.5)*Y,y:(-tt.y*.5+.5)*re}:null}function V($,Y,re,xe=new z){let ue=Pe.starRadius/Pe.kmPerUnit,ae=(Y+re)/2*ue,Te=Wn.degToRad(62-$*19);return xe.set(ae*Math.cos(Te),ae*Math.sin(Te),0).add(c.position)}let J=($=new z)=>$.copy(c.position),ee=($=new z)=>$.copy(M.position),he=($=new z)=>$.copy(I).multiplyScalar(L&&L.sun!==null?L.sun:0);function ge(){if(ze){if(at.enabled=!!Pe.bh,Pe.bh){let D=qe.w*qe.pr,de=qe.h*qe.pr;tt.set(0,0,0).project(t);let ne=de/2/(Math.tan(Wn.degToRad(t.fov/2))*t.position.length()),pe=Pe.bhRadius/Pe.kmPerUnit*ne,_e=at.uniforms;_e.uRes.value.set(D,de),_e.uCenter.value.set((tt.x*.5+.5)*D,(tt.y*.5+.5)*de),_e.uDisc.value=pe,_e.uThetaE.value=pe*1.7,_e.uTaps.value=i.lens.taps}ze.render();return}if(!Pe.bh){n.setRenderTarget(null),n.render(e,t);return}let $=n.getDrawingBufferSize(new Be),Y=i.lens.res,re=Math.max(2,Math.round($.x*Y)),xe=Math.max(2,Math.round($.y*Y));(!me||me.width!==re||me.height!==xe)&&(me&&me.dispose(),me=new wt(re,xe,{type:kt,depthBuffer:!0})),n.setRenderTarget(me),n.render(e,t),n.setRenderTarget(null),tt.set(0,0,0).project(t);let ue=(tt.x*.5+.5)*re,ae=(tt.y*.5+.5)*xe,Te=xe/2/(Math.tan(Wn.degToRad(t.fov/2))*t.position.length()),Ie=Pe.bhRadius/Pe.kmPerUnit*Te,ke=Oe.uniforms;ke.tScene.value=me.texture,ke.uRes.value.set(re,xe),ke.uCenter.value.set(ue,ae),ke.uDisc.value=Ie,ke.uThetaE.value=Ie*1.7,ke.uTaps.value=i.lens.taps,n.render(Se,At)}return{scene:e,camera:t,setTier:O,update:lt,render:ge,resize:Ct,pixelsPerUnit:A,project:y,layerAnchor:V,starCenter:J,twinCenter:ee,sunCenter:he,get tier(){return i}}}var Yd={_about:{what:"The stars of the tool. Every duration and temperature carries its own source and status. The first build had three stars (1, 15 and 25 solar masses); the 5 solar mass star was added later and is optional: the completion code does not need it.",added:"radius and surface_temperature of each stage were added during the first build (status to-verify); see REVIEW.md.",optional:'A star with "optional": true can be run like any other but is not needed for the completion code. Remove the flag to make it required.'},stars:[{id:"m1",label:"1 solar mass",mass_solar:1,like:"a star like the Sun",origin_category:"lowmass",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["pp1","pp2","pp3","ppnet"],core_temperature:{value:15e6,unit:"K",source:"textbook figure for a star like the Sun, unchecked",status:"to-verify"},duration:{value:1e10,unit:"years",source:"textbook figure for a star like the Sun, unchecked",status:"to-verify"},radius:{value:1,unit:"solar radii",source:"IAU 2015 nominal solar values (Resolution B3): 1 solar radius, effective temperature 5772 K",status:"to-verify"},surface_temperature:{value:5772,unit:"K",source:"IAU 2015 nominal solar values (Resolution B3): 1 solar radius, effective temperature 5772 K",status:"to-verify"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:1e8,unit:"K",source:"textbook figure for a star like the Sun, unchecked",status:"to-verify"},duration:{value:1e8,unit:"years",source:"textbook figure for a star like the Sun, unchecked",status:"to-verify"},note:"The star never gets hot enough to burn carbon.",radius:{value:10,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:4700,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.6,unit:"solar masses",source:"typical textbook figure, unchecked",status:"to-verify"},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m5",label:"5 solar masses",mass_solar:5,like:"a blue-white star",origin_category:"lowmass",optional:!0,stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:27e6,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},duration:{value:1e8,unit:"years",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},radius:{value:3,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:16e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:13e7,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},duration:{value:2e7,unit:"years",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},note:"Like the Sun, this star never gets hot enough to burn carbon.",radius:{value:40,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:5e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.9,unit:"solar masses",source:"typical value for the white dwarf left by a star of about 5 solar masses, as remembered during the build; no reference checked yet",status:"to-verify"},remnant_radius:{value:6e3,unit:"km",source:"estimated during the build from the Nauenberg (1972) approximation to the white dwarf mass-radius relation, as remembered; to be checked against a table of white dwarf radii",status:"to-verify"},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m15",label:"15 solar masses",mass_solar:15,like:"a blue giant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:35e6,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:11e6,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:6,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3e4,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:18e7,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:2e6,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:500,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:4e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:83e7,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:2e3,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3600,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:16e8,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:.7,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3600,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:19e8,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:2.6,unit:"years",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3600,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:33e8,unit:"K",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},duration:{value:18,unit:"days",source:"Woosley, Heger and Weaver, Rev. Mod. Phys. 74, 1015 (2002), Table 1 - remembered values, to be checked against the paper",status:"to-verify"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3600,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"typical textbook figure, unchecked",status:"to-verify"},status:"to-verify",source:"Standard textbook outcome for this mass; reviewer to confirm"}},{id:"m25",label:"25 solar masses",mass_solar:25,like:"a blue supergiant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (5 keV)",status:"sourced"},duration:{value:7e6,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:8,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:37e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (20 keV)",status:"sourced"},duration:{value:5e5,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3800,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (80 keV)",status:"sourced"},duration:{value:600,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (150 keV)",status:"sourced"},duration:{value:1,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (200 keV)",status:"sourced"},duration:{value:6,unit:"months",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (350 keV)",status:"sourced"},duration:{value:1,unit:"days",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify"}}],ending:{event:"core-collapse supernova",remnant:"black hole",remnant_mass:{value:5,unit:"solar masses",source:"placeholder; the reviewer sets this",status:"draft"},status:"draft",source:"Whether a star of 25 solar masses leaves a black hole depends on the model. Reviewer to rule, or to pick a different starting mass for the black hole case."}}]};var Pl={_about:{what:"Every nuclear equation the tool shows. Terms with 's' are nuclides (symbol, mass number A, atomic number Z, coefficient n); terms with 'p' are particles. 'blank' names the term and the part hidden for the student in the nuclear-equation modes.",particles:{positron:{A:0,Z:1},electron:{A:0,Z:-1},neutrino:{A:0,Z:0},antineutrino:{A:0,Z:0},gamma:{A:0,Z:0}}},reactions:[{id:"pp1",stage:"hydrogen-pp",kind:"fusion",label:"Two protons fuse; one becomes a neutron by positron emission",lhs:[{s:"H",A:1,Z:1,n:2}],rhs:[{s:"H",A:2,Z:1,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:1.442,q_kJ_per_mol:1392e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"pp2",stage:"hydrogen-pp",kind:"fusion",label:"Deuterium captures a proton",lhs:[{s:"H",A:2,Z:1,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"He",A:3,Z:2,n:1},{p:"gamma",n:1}],q_MeV:5.493,q_kJ_per_mol:53e7,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"pp3",stage:"hydrogen-pp",kind:"fusion",label:"Two helium-3 nuclei make helium-4 and return two protons",lhs:[{s:"He",A:3,Z:2,n:2}],rhs:[{s:"He",A:4,Z:2,n:1},{s:"H",A:1,Z:1,n:2}],q_MeV:12.86,q_kJ_per_mol:1241e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"ppnet",stage:"hydrogen-pp",kind:"net",label:"Net result of hydrogen burning",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to 2 x pp1 + 2 x pp2 + pp3. The check script confirms the sum."},{id:"cno1",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-12 captures a proton",lhs:[{s:"C",A:12,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:13,Z:7,n:1},{p:"gamma",n:1}],q_MeV:1.943,q_kJ_per_mol:1875e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno2",stage:"hydrogen-cno",kind:"decay",label:"Nitrogen-13 decays by positron emission",lhs:[{s:"N",A:13,Z:7,n:1}],rhs:[{s:"C",A:13,Z:6,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.22,q_kJ_per_mol:2142e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno3",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-13 captures a proton",lhs:[{s:"C",A:13,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:14,Z:7,n:1},{p:"gamma",n:1}],q_MeV:7.551,q_kJ_per_mol:7285e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"cno4",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-14 captures a proton (the slowest step)",lhs:[{s:"N",A:14,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"O",A:15,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.297,q_kJ_per_mol:704e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno5",stage:"hydrogen-cno",kind:"decay",label:"Oxygen-15 decays by positron emission",lhs:[{s:"O",A:15,Z:8,n:1}],rhs:[{s:"N",A:15,Z:7,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.754,q_kJ_per_mol:2657e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno6",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-15 captures a proton and releases helium-4; carbon-12 is returned",lhs:[{s:"N",A:15,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.965,q_kJ_per_mol:4791e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:1,hide:"symbol"}},{id:"cnonet",stage:"hydrogen-cno",kind:"net",label:"Net result of the CNO cycle: carbon is a catalyst",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to the sum of cno1 to cno6. The check script confirms the sum."},{id:"he1",stage:"helium",kind:"fusion",label:"Two helium-4 nuclei form beryllium-8, which is unstable",lhs:[{s:"He",A:4,Z:2,n:2}],rhs:[{s:"Be",A:8,Z:4,n:1}],q_MeV:-.092,q_kJ_per_mol:-8861e3,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Slightly endothermic: beryllium-8 falls apart again unless a third helium-4 arrives first."},{id:"he2",stage:"helium",kind:"fusion",label:"Beryllium-8 captures a third helium-4",lhs:[{s:"Be",A:8,Z:4,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.367,q_kJ_per_mol:7108e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"henet",stage:"helium",kind:"net",label:"Net result: the triple-alpha process",lhs:[{s:"He",A:4,Z:2,n:3}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.275,q_kJ_per_mol:7019e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to he1 + he2."},{id:"he3",stage:"helium",kind:"fusion",label:"Carbon-12 captures helium-4",lhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.162,q_kJ_per_mol:691e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c1",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make neon-20 and helium-4",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.617,q_kJ_per_mol:4455e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c2",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make sodium-23 and a proton",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Na",A:23,Z:11,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:2.241,q_kJ_per_mol:2162e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"c3",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make magnesium-23 and a neutron",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Mg",A:23,Z:12,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:-2.598,q_kJ_per_mol:-2506e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic branch; optional in the tool."},{id:"ne1",stage:"neon",kind:"photodisintegration",label:"A gamma ray breaks neon-20 into oxygen-16 and helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{p:"gamma",n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:-4.73,q_kJ_per_mol:-4564e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Endothermic. The helium-4 released is captured by another neon-20 (ne2), and the pair together release energy."},{id:"ne2",stage:"neon",kind:"fusion",label:"Neon-20 captures helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Mg",A:24,Z:12,n:1},{p:"gamma",n:1}],q_MeV:9.317,q_kJ_per_mol:8989e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o1",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make silicon-28 and helium-4",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:9.594,q_kJ_per_mol:9257e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"o2",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make phosphorus-31 and a proton",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"P",A:31,Z:15,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:7.678,q_kJ_per_mol:7408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o3",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make sulfur-31 and a neutron",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"S",A:31,Z:16,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:1.497,q_kJ_per_mol:1445e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si1",stage:"silicon",kind:"fusion",label:"Silicon-28 captures helium-4",lhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"S",A:32,Z:16,n:1},{p:"gamma",n:1}],q_MeV:6.948,q_kJ_per_mol:6703e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Simplification: real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The ladder shows the net climb to nickel-56."},{id:"si2",stage:"silicon",kind:"fusion",label:"Sulfur-32 captures helium-4",lhs:[{s:"S",A:32,Z:16,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ar",A:36,Z:18,n:1},{p:"gamma",n:1}],q_MeV:6.641,q_kJ_per_mol:6408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si3",stage:"silicon",kind:"fusion",label:"Argon-36 captures helium-4",lhs:[{s:"Ar",A:36,Z:18,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ca",A:40,Z:20,n:1},{p:"gamma",n:1}],q_MeV:7.04,q_kJ_per_mol:6792e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si4",stage:"silicon",kind:"fusion",label:"Calcium-40 captures helium-4",lhs:[{s:"Ca",A:40,Z:20,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ti",A:44,Z:22,n:1},{p:"gamma",n:1}],q_MeV:5.127,q_kJ_per_mol:4947e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"si5",stage:"silicon",kind:"fusion",label:"Titanium-44 captures helium-4",lhs:[{s:"Ti",A:44,Z:22,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Cr",A:48,Z:24,n:1},{p:"gamma",n:1}],q_MeV:7.698,q_kJ_per_mol:7427e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si6",stage:"silicon",kind:"fusion",label:"Chromium-48 captures helium-4",lhs:[{s:"Cr",A:48,Z:24,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Fe",A:52,Z:26,n:1},{p:"gamma",n:1}],q_MeV:7.935,q_kJ_per_mol:7656e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si7",stage:"silicon",kind:"fusion",label:"Iron-52 captures helium-4",lhs:[{s:"Fe",A:52,Z:26,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ni",A:56,Z:28,n:1},{p:"gamma",n:1}],q_MeV:8,q_kJ_per_mol:7719e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"ec1",stage:"collapse",kind:"electron-capture",label:"Electrons are forced into protons, making neutrons",lhs:[{s:"H",A:1,Z:1,n:1},{p:"electron",n:1}],rhs:[{s:"n",A:1,Z:0,n:1},{p:"neutrino",n:1}],q_MeV:-.782,q_kJ_per_mol:-7549e4,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic for free protons; in the collapsing core the electrons have the energy to do it."},{id:"d1",stage:"supernova",kind:"decay",label:"Nickel-56 decays to cobalt-56 by electron capture",lhs:[{s:"Ni",A:56,Z:28,n:1},{p:"electron",n:1}],rhs:[{s:"Co",A:56,Z:27,n:1},{p:"neutrino",n:1}],q_MeV:2.133,q_kJ_per_mol:2058e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Electron capture is the main channel. The atomic-number bookkeeping is the same as for positron emission. Reviewer to decide which form the tool shows."},{id:"d2",stage:"supernova",kind:"decay",label:"Cobalt-56 decays to iron-56",lhs:[{s:"Co",A:56,Z:27,n:1},{p:"electron",n:1}],rhs:[{s:"Fe",A:56,Z:26,n:1},{p:"neutrino",n:1}],q_MeV:4.567,q_kJ_per_mol:4406e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Mostly electron capture, with a positron-emission branch."},{id:"n1",stage:"beyond-iron",kind:"neutron-capture",label:"Iron-58 captures a neutron",lhs:[{s:"Fe",A:58,Z:26,n:1},{s:"n",A:1,Z:0,n:1}],rhs:[{s:"Fe",A:59,Z:26,n:1},{p:"gamma",n:1}],q_MeV:6.581,q_kJ_per_mol:635e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"n2",stage:"beyond-iron",kind:"decay",label:"Iron-59 decays by beta emission to cobalt-59",lhs:[{s:"Fe",A:59,Z:26,n:1}],rhs:[{s:"Co",A:59,Z:27,n:1},{p:"electron",n:1},{p:"antineutrino",n:1}],q_MeV:1.565,q_kJ_per_mol:151e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}}]};var Jd={_about:{what:"Atomic masses in unified atomic mass units (u). Atomic, not nuclear: electrons are included.",source:"periodictable Python package v2.1.0 (NIST isotope mass data)",status:"sourced",u_to_MeV:931.49410242},"H-1":{symbol:"H",A:1,Z:1,mass_u:1.0078250319},"H-2":{symbol:"H",A:2,Z:1,mass_u:2.01410177784},"He-3":{symbol:"He",A:3,Z:2,mass_u:3.01602932197},"He-4":{symbol:"He",A:4,Z:2,mass_u:4.00260325413},"Be-8":{symbol:"Be",A:8,Z:4,mass_u:8.0053051},"C-12":{symbol:"C",A:12,Z:6,mass_u:12},"C-13":{symbol:"C",A:13,Z:6,mass_u:13.00335483534},"N-13":{symbol:"N",A:13,Z:7,mass_u:13.00573861},"N-14":{symbol:"N",A:14,Z:7,mass_u:14.00307400425},"N-15":{symbol:"N",A:15,Z:7,mass_u:15.0001088983},"O-15":{symbol:"O",A:15,Z:8,mass_u:15.0030656},"O-16":{symbol:"O",A:16,Z:8,mass_u:15.9949146193},"Ne-20":{symbol:"Ne",A:20,Z:10,mass_u:19.9924401753},"Na-23":{symbol:"Na",A:23,Z:11,mass_u:22.989769282},"Mg-23":{symbol:"Mg",A:23,Z:12,mass_u:22.99412377},"Mg-24":{symbol:"Mg",A:24,Z:12,mass_u:23.985041689},"Si-28":{symbol:"Si",A:28,Z:14,mass_u:27.9769265344},"P-31":{symbol:"P",A:31,Z:15,mass_u:30.9737619977},"S-31":{symbol:"S",A:31,Z:16,mass_u:30.979557},"S-32":{symbol:"S",A:32,Z:16,mass_u:31.9720711735},"Ar-36":{symbol:"Ar",A:36,Z:18,mass_u:35.967545106},"Ca-40":{symbol:"Ca",A:40,Z:20,mass_u:39.962590851},"Ti-44":{symbol:"Ti",A:44,Z:22,mass_u:43.9596899},"Cr-48":{symbol:"Cr",A:48,Z:24,mass_u:47.954029},"Fe-52":{symbol:"Fe",A:52,Z:26,mass_u:51.94811336},"Ni-56":{symbol:"Ni",A:56,Z:28,mass_u:55.9421278},"Co-56":{symbol:"Co",A:56,Z:27,mass_u:55.939838},"Fe-56":{symbol:"Fe",A:56,Z:26,mass_u:55.93493554},"Fe-58":{symbol:"Fe",A:58,Z:26,mass_u:57.9332736},"Fe-59":{symbol:"Fe",A:59,Z:26,mass_u:58.9348735},"Co-59":{symbol:"Co",A:59,Z:27,mass_u:58.9331935},n:{symbol:"n",A:1,Z:0,mass_u:1.00866491606}};var gu={constants:{speed_of_light:{value:299792458,unit:"m/s",source:"SI definition (exact)",status:"sourced"},gravitational_constant:{value:66743e-15,unit:"m^3 kg^-1 s^-2",source:"CODATA 2018",status:"to-verify"},solar_mass:{value:198847e25,unit:"kg",source:"IAU nominal value GM_sun divided by CODATA 2018 G",status:"to-verify"},solar_radius:{value:695700,unit:"km",source:"IAU 2015 nominal solar radius",status:"to-verify"},sun_surface_temperature:{value:5772,unit:"K",source:"IAU 2015 nominal solar values (Resolution B3): effective temperature 5772 K; added during the build for the Sun drawn beside each star",status:"to-verify"},earth_radius:{value:6371,unit:"km",source:"mean Earth radius, textbook value",status:"to-verify"},avogadro:{value:602214076e15,unit:"1/mol",source:"SI definition (exact)",status:"sourced"},MeV_to_J:{value:1602176634e-22,unit:"J/MeV",source:"SI definition (exact)",status:"sourced"},u_to_MeV:{value:931.49410242,unit:"MeV/u",source:"CODATA 2018",status:"to-verify"},keV_to_K:{value:116e5,unit:"K/keV",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},wien_constant:{value:.002897771955,unit:"m K",source:"CODATA 2018 (exact from SI constants)",status:"to-verify"},hydrogen_fusion_energy:{value:26.73,unit:"MeV per helium-4 nucleus formed",source:"University of Maryland ASTR 406 lecture 6; the check script recomputes it from masses",status:"sourced"},hydrogen_fusion_per_mol_he:{value:2579e6,unit:"kJ/mol of helium-4 formed",source:"calculated from 26.73 MeV",status:"calculated"},hydrogen_fusion_per_g_h:{value:6397e5,unit:"kJ/g of hydrogen fused",source:"calculated from 26.73 MeV and 1.00794 g/mol",status:"calculated"},h2_combustion_molar:{value:285.8,unit:"kJ/mol of H2 burned to liquid water",source:"textbook value, not re-sourced",status:"to-verify"},h2_combustion_per_g:{value:141.8,unit:"kJ/g of hydrogen burned",source:"calculated from 285.8 kJ/mol",status:"calculated"},fusion_to_combustion_ratio:{value:451e4,unit:"times (per gram of hydrogen)",source:"calculated",status:"calculated"},ni56_half_life:{value:6.1,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},co56_half_life:{value:77,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},low_high_mass_boundary:{value:8,unit:"solar masses (starting mass)",source:"NASA, The Lives, Times, and Deaths of Stars",status:"sourced"},chandrasekhar_limit:{value:1.44,unit:"solar masses",source:"Britannica, Chandrasekhar limit",status:"sourced"},neutron_star_max_core:{value:[2,3],unit:"solar masses (range)",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"The page says a remnant core below two to three solar masses stays a neutron star."},horizon_radius_per_solar_mass:{value:2.953,unit:"km per solar mass",source:"calculated from r_s = 2GM/c^2",status:"calculated"},white_dwarf_radius:{value:7e3,unit:"km",source:"about Earth-size (NASA describes it as roughly Earth-sized); the number itself is unchecked",status:"to-verify"},neutron_star_radius:{value:12,unit:"km",source:"typical textbook figure, unchecked",status:"to-verify"},tidal_example:{value:[2061e5,2061e-9],unit:"m/s^2 across a 2 m object at the horizon, for 10 and 1e8 solar masses",source:"Newtonian estimate 2GML/r^3, calculated",status:"calculated"},planck_constant:{value:662607015e-42,unit:"J s",source:"SI definition (exact); added during the build",status:"to-verify"},boltzmann_constant:{value:1380649e-29,unit:"J/K",source:"SI definition (exact); added during the build",status:"to-verify"},hydrogen_molar_mass:{value:1.00794,unit:"g/mol",source:"standard atomic weight of hydrogen as printed in general chemistry textbooks (the value tools/check.py uses); added during the build",status:"to-verify"},h2_molar_mass:{value:2.01588,unit:"g/mol",source:"calculated as 2 x hydrogen_molar_mass; added during the build",status:"to-verify"},days_per_year:{value:365.25,unit:"days per year",source:"Julian year (IAU definition); added during the build",status:"to-verify"},days_per_month:{value:30.4375,unit:"days per month",source:"one twelfth of a Julian year; added during the build",status:"to-verify"},visible_range:{value:[380,750],unit:"nm (range)",source:"range of visible light as printed in general chemistry textbooks; added during the build",status:"to-verify"},display_rgb_wavelengths:{value:[610,550,465],unit:"nm (red, green, blue)",source:"rendering choice made during the build: the star's on-screen color is its blackbody brightness at these three wavelengths. Not a measurement.",status:"draft"}},spectral_lines:{_about:{value:null,unit:"nm",source:"Air wavelengths as printed in general chemistry textbooks; unchecked against NIST. One field per line, so vacuum values can be swapped in.",status:"to-verify"},lines:[{element:"H",name:"H-alpha",nm:656.3},{element:"H",name:"H-beta",nm:486.1},{element:"H",name:"H-gamma",nm:434},{element:"H",name:"H-delta",nm:410.2},{element:"Na",name:"Na D2",nm:589},{element:"Na",name:"Na D1",nm:589.6},{element:"Ca",name:"Ca II K",nm:393.4},{element:"Ca",name:"Ca II H",nm:396.8},{element:"Mg",name:"Mg b",nm:518.4}]}};var Kd={elements:[{Z:1,symbol:"H",name:"Hydrogen"},{Z:2,symbol:"He",name:"Helium"},{Z:3,symbol:"Li",name:"Lithium"},{Z:4,symbol:"Be",name:"Beryllium"},{Z:5,symbol:"B",name:"Boron"},{Z:6,symbol:"C",name:"Carbon"},{Z:7,symbol:"N",name:"Nitrogen"},{Z:8,symbol:"O",name:"Oxygen"},{Z:9,symbol:"F",name:"Fluorine"},{Z:10,symbol:"Ne",name:"Neon"},{Z:11,symbol:"Na",name:"Sodium"},{Z:12,symbol:"Mg",name:"Magnesium"},{Z:13,symbol:"Al",name:"Aluminum"},{Z:14,symbol:"Si",name:"Silicon"},{Z:15,symbol:"P",name:"Phosphorus"},{Z:16,symbol:"S",name:"Sulfur"},{Z:17,symbol:"Cl",name:"Chlorine"},{Z:18,symbol:"Ar",name:"Argon"},{Z:19,symbol:"K",name:"Potassium"},{Z:20,symbol:"Ca",name:"Calcium"},{Z:21,symbol:"Sc",name:"Scandium"},{Z:22,symbol:"Ti",name:"Titanium"},{Z:23,symbol:"V",name:"Vanadium"},{Z:24,symbol:"Cr",name:"Chromium"},{Z:25,symbol:"Mn",name:"Manganese"},{Z:26,symbol:"Fe",name:"Iron"},{Z:27,symbol:"Co",name:"Cobalt"},{Z:28,symbol:"Ni",name:"Nickel"},{Z:29,symbol:"Cu",name:"Copper"},{Z:30,symbol:"Zn",name:"Zinc"},{Z:31,symbol:"Ga",name:"Gallium"},{Z:32,symbol:"Ge",name:"Germanium"},{Z:33,symbol:"As",name:"Arsenic"},{Z:34,symbol:"Se",name:"Selenium"},{Z:35,symbol:"Br",name:"Bromine"},{Z:36,symbol:"Kr",name:"Krypton"},{Z:37,symbol:"Rb",name:"Rubidium"},{Z:38,symbol:"Sr",name:"Strontium"},{Z:39,symbol:"Y",name:"Yttrium"},{Z:40,symbol:"Zr",name:"Zirconium"},{Z:41,symbol:"Nb",name:"Niobium"},{Z:42,symbol:"Mo",name:"Molybdenum"},{Z:43,symbol:"Tc",name:"Technetium"},{Z:44,symbol:"Ru",name:"Ruthenium"},{Z:45,symbol:"Rh",name:"Rhodium"},{Z:46,symbol:"Pd",name:"Palladium"},{Z:47,symbol:"Ag",name:"Silver"},{Z:48,symbol:"Cd",name:"Cadmium"},{Z:49,symbol:"In",name:"Indium"},{Z:50,symbol:"Sn",name:"Tin"},{Z:51,symbol:"Sb",name:"Antimony"},{Z:52,symbol:"Te",name:"Tellurium"},{Z:53,symbol:"I",name:"Iodine"},{Z:54,symbol:"Xe",name:"Xenon"},{Z:55,symbol:"Cs",name:"Cesium"},{Z:56,symbol:"Ba",name:"Barium"},{Z:57,symbol:"La",name:"Lanthanum"},{Z:58,symbol:"Ce",name:"Cerium"},{Z:59,symbol:"Pr",name:"Praseodymium"},{Z:60,symbol:"Nd",name:"Neodymium"},{Z:61,symbol:"Pm",name:"Promethium"},{Z:62,symbol:"Sm",name:"Samarium"},{Z:63,symbol:"Eu",name:"Europium"},{Z:64,symbol:"Gd",name:"Gadolinium"},{Z:65,symbol:"Tb",name:"Terbium"},{Z:66,symbol:"Dy",name:"Dysprosium"},{Z:67,symbol:"Ho",name:"Holmium"},{Z:68,symbol:"Er",name:"Erbium"},{Z:69,symbol:"Tm",name:"Thulium"},{Z:70,symbol:"Yb",name:"Ytterbium"},{Z:71,symbol:"Lu",name:"Lutetium"},{Z:72,symbol:"Hf",name:"Hafnium"},{Z:73,symbol:"Ta",name:"Tantalum"},{Z:74,symbol:"W",name:"Tungsten"},{Z:75,symbol:"Re",name:"Rhenium"},{Z:76,symbol:"Os",name:"Osmium"},{Z:77,symbol:"Ir",name:"Iridium"},{Z:78,symbol:"Pt",name:"Platinum"},{Z:79,symbol:"Au",name:"Gold"},{Z:80,symbol:"Hg",name:"Mercury"},{Z:81,symbol:"Tl",name:"Thallium"},{Z:82,symbol:"Pb",name:"Lead"},{Z:83,symbol:"Bi",name:"Bismuth"},{Z:84,symbol:"Po",name:"Polonium"},{Z:85,symbol:"At",name:"Astatine"},{Z:86,symbol:"Rn",name:"Radon"},{Z:87,symbol:"Fr",name:"Francium"},{Z:88,symbol:"Ra",name:"Radium"},{Z:89,symbol:"Ac",name:"Actinium"},{Z:90,symbol:"Th",name:"Thorium"},{Z:91,symbol:"Pa",name:"Protactinium"},{Z:92,symbol:"U",name:"Uranium"},{Z:93,symbol:"Np",name:"Neptunium"},{Z:94,symbol:"Pu",name:"Plutonium"},{Z:95,symbol:"Am",name:"Americium"},{Z:96,symbol:"Cm",name:"Curium"},{Z:97,symbol:"Bk",name:"Berkelium"},{Z:98,symbol:"Cf",name:"Californium"},{Z:99,symbol:"Es",name:"Einsteinium"},{Z:100,symbol:"Fm",name:"Fermium"},{Z:101,symbol:"Md",name:"Mendelevium"},{Z:102,symbol:"No",name:"Nobelium"},{Z:103,symbol:"Lr",name:"Lawrencium"},{Z:104,symbol:"Rf",name:"Rutherfordium"},{Z:105,symbol:"Db",name:"Dubnium"},{Z:106,symbol:"Sg",name:"Seaborgium"},{Z:107,symbol:"Bh",name:"Bohrium"},{Z:108,symbol:"Hs",name:"Hassium"},{Z:109,symbol:"Mt",name:"Meitnerium"},{Z:110,symbol:"Ds",name:"Darmstadtium"},{Z:111,symbol:"Rg",name:"Roentgenium"},{Z:112,symbol:"Cn",name:"Copernicium"},{Z:113,symbol:"Nh",name:"Nihonium"},{Z:114,symbol:"Fl",name:"Flerovium"},{Z:115,symbol:"Mc",name:"Moscovium"},{Z:116,symbol:"Lv",name:"Livermorium"},{Z:117,symbol:"Ts",name:"Tennessine"},{Z:118,symbol:"Og",name:"Oganesson"}]};var jd={_about:{status:"draft",what:"Main cosmic source or sources of each element, most important first.",source:"Draft assignment written from memory of Jennifer Johnson's Origin of the Elements chart. It has NOT been transcribed from the chart. Replace it with a checked transcription before any student sees the tool.",license:"CC BY-SA 4.0 (this folder only); see LICENSE and CREDITS.md here."},categories:{bigbang:"Big Bang fusion",cosmicray:"Cosmic ray fission",lowmass:"Dying low-mass stars",massive:"Exploding massive stars",whitedwarf:"Exploding white dwarfs",merger:"Merging neutron stars",none:"No stable isotopes (made by radioactive decay or in the laboratory)"},elements:[{Z:1,symbol:"H",sources:["bigbang"]},{Z:2,symbol:"He",sources:["bigbang","lowmass"]},{Z:3,symbol:"Li",sources:["lowmass","bigbang","cosmicray"]},{Z:4,symbol:"Be",sources:["cosmicray"]},{Z:5,symbol:"B",sources:["cosmicray"]},{Z:6,symbol:"C",sources:["lowmass","massive"]},{Z:7,symbol:"N",sources:["lowmass"]},{Z:8,symbol:"O",sources:["massive"]},{Z:9,symbol:"F",sources:["massive","lowmass"]},{Z:10,symbol:"Ne",sources:["massive"]},{Z:11,symbol:"Na",sources:["massive"]},{Z:12,symbol:"Mg",sources:["massive"]},{Z:13,symbol:"Al",sources:["massive"]},{Z:14,symbol:"Si",sources:["massive","whitedwarf"]},{Z:15,symbol:"P",sources:["massive"]},{Z:16,symbol:"S",sources:["massive","whitedwarf"]},{Z:17,symbol:"Cl",sources:["massive"]},{Z:18,symbol:"Ar",sources:["massive","whitedwarf"]},{Z:19,symbol:"K",sources:["massive"]},{Z:20,symbol:"Ca",sources:["massive","whitedwarf"]},{Z:21,symbol:"Sc",sources:["massive"]},{Z:22,symbol:"Ti",sources:["massive","whitedwarf"]},{Z:23,symbol:"V",sources:["whitedwarf","massive"]},{Z:24,symbol:"Cr",sources:["whitedwarf","massive"]},{Z:25,symbol:"Mn",sources:["whitedwarf","massive"]},{Z:26,symbol:"Fe",sources:["whitedwarf","massive"]},{Z:27,symbol:"Co",sources:["massive","whitedwarf"]},{Z:28,symbol:"Ni",sources:["whitedwarf","massive"]},{Z:29,symbol:"Cu",sources:["massive"]},{Z:30,symbol:"Zn",sources:["massive"]},{Z:31,symbol:"Ga",sources:["massive","lowmass"]},{Z:32,symbol:"Ge",sources:["massive","lowmass"]},{Z:33,symbol:"As",sources:["massive","merger"]},{Z:34,symbol:"Se",sources:["massive","merger"]},{Z:35,symbol:"Br",sources:["merger","massive"]},{Z:36,symbol:"Kr",sources:["massive","lowmass"]},{Z:37,symbol:"Rb",sources:["merger","lowmass"]},{Z:38,symbol:"Sr",sources:["lowmass"]},{Z:39,symbol:"Y",sources:["lowmass"]},{Z:40,symbol:"Zr",sources:["lowmass"]},{Z:41,symbol:"Nb",sources:["lowmass","merger"]},{Z:42,symbol:"Mo",sources:["lowmass","merger"]},{Z:43,symbol:"Tc",sources:["none"]},{Z:44,symbol:"Ru",sources:["merger","lowmass"]},{Z:45,symbol:"Rh",sources:["merger"]},{Z:46,symbol:"Pd",sources:["merger","lowmass"]},{Z:47,symbol:"Ag",sources:["merger"]},{Z:48,symbol:"Cd",sources:["lowmass","merger"]},{Z:49,symbol:"In",sources:["merger","lowmass"]},{Z:50,symbol:"Sn",sources:["lowmass","merger"]},{Z:51,symbol:"Sb",sources:["merger"]},{Z:52,symbol:"Te",sources:["merger"]},{Z:53,symbol:"I",sources:["merger"]},{Z:54,symbol:"Xe",sources:["merger"]},{Z:55,symbol:"Cs",sources:["merger"]},{Z:56,symbol:"Ba",sources:["lowmass"]},{Z:57,symbol:"La",sources:["lowmass"]},{Z:58,symbol:"Ce",sources:["lowmass"]},{Z:59,symbol:"Pr",sources:["lowmass","merger"]},{Z:60,symbol:"Nd",sources:["lowmass","merger"]},{Z:61,symbol:"Pm",sources:["none"]},{Z:62,symbol:"Sm",sources:["merger","lowmass"]},{Z:63,symbol:"Eu",sources:["merger"]},{Z:64,symbol:"Gd",sources:["merger"]},{Z:65,symbol:"Tb",sources:["merger"]},{Z:66,symbol:"Dy",sources:["merger"]},{Z:67,symbol:"Ho",sources:["merger"]},{Z:68,symbol:"Er",sources:["merger"]},{Z:69,symbol:"Tm",sources:["merger"]},{Z:70,symbol:"Yb",sources:["merger","lowmass"]},{Z:71,symbol:"Lu",sources:["merger"]},{Z:72,symbol:"Hf",sources:["lowmass","merger"]},{Z:73,symbol:"Ta",sources:["merger","lowmass"]},{Z:74,symbol:"W",sources:["lowmass","merger"]},{Z:75,symbol:"Re",sources:["merger"]},{Z:76,symbol:"Os",sources:["merger"]},{Z:77,symbol:"Ir",sources:["merger"]},{Z:78,symbol:"Pt",sources:["merger"]},{Z:79,symbol:"Au",sources:["merger"]},{Z:80,symbol:"Hg",sources:["lowmass","merger"]},{Z:81,symbol:"Tl",sources:["lowmass"]},{Z:82,symbol:"Pb",sources:["lowmass"]},{Z:83,symbol:"Bi",sources:["merger"]},{Z:84,symbol:"Po",sources:["none"]},{Z:85,symbol:"At",sources:["none"]},{Z:86,symbol:"Rn",sources:["none"]},{Z:87,symbol:"Fr",sources:["none"]},{Z:88,symbol:"Ra",sources:["none"]},{Z:89,symbol:"Ac",sources:["none"]},{Z:90,symbol:"Th",sources:["merger"]},{Z:91,symbol:"Pa",sources:["none"]},{Z:92,symbol:"U",sources:["merger"]},{Z:93,symbol:"Np",sources:["none"]},{Z:94,symbol:"Pu",sources:["none"]},{Z:95,symbol:"Am",sources:["none"]},{Z:96,symbol:"Cm",sources:["none"]},{Z:97,symbol:"Bk",sources:["none"]},{Z:98,symbol:"Cf",sources:["none"]},{Z:99,symbol:"Es",sources:["none"]},{Z:100,symbol:"Fm",sources:["none"]},{Z:101,symbol:"Md",sources:["none"]},{Z:102,symbol:"No",sources:["none"]},{Z:103,symbol:"Lr",sources:["none"]},{Z:104,symbol:"Rf",sources:["none"]},{Z:105,symbol:"Db",sources:["none"]},{Z:106,symbol:"Sg",sources:["none"]},{Z:107,symbol:"Bh",sources:["none"]},{Z:108,symbol:"Hs",sources:["none"]},{Z:109,symbol:"Mt",sources:["none"]},{Z:110,symbol:"Ds",sources:["none"]},{Z:111,symbol:"Rg",sources:["none"]},{Z:112,symbol:"Cn",sources:["none"]},{Z:113,symbol:"Nh",sources:["none"]},{Z:114,symbol:"Fl",sources:["none"]},{Z:115,symbol:"Mc",sources:["none"]},{Z:116,symbol:"Lv",sources:["none"]},{Z:117,symbol:"Ts",sources:["none"]},{Z:118,symbol:"Og",sources:["none"]}]};var Qd={title:"Star to Black Hole",title_note:"Working title. Change it here only; nothing else in the repository spells it out.",modes:{elements:{label:"Elements",for:"Introductory chemistry: the periodic table",extra_credit_points:3,code_prefix:"BE",code_secret:"K1oE8E3vCARzFefNm9m9SadY"},nuclear:{label:"Nuclear equations",for:"Introductory chemistry: nuclear chemistry",extra_credit_points:3,code_prefix:"BN",code_secret:"A9davwtRhmTABaUvkrBLymnv"},genchem:{label:"Energy and light",for:"General Chemistry I",extra_credit_points:6,code_prefix:"BG",code_secret:"uSFXXxprJBqUgf4wgTZ7tEMj"}},extra_credit_note:"Owner's first figure is 6 points for the whole tool, possibly more later. Split here as 3 + 3 for the two introductory visits and 6 for General Chemistry I. The owner confirms or changes these numbers.",features:{completion_code:!0,code_registered:!1,code_note:"Same scheme as the owner's other games. The three prefixes and secrets are new and are not yet in the instructor's private checker; set code_registered to true once they are."},prelab_minutes:15,minutes_per_star:15,minutes_note:"minutes_per_star is an estimate written during the build for the pre-lab's 'Before you start' (about 30 equations and questions per massive star). The owner adjusts it."};var ep={_about:{status:"draft",source:"Written during the first build from the ideas in HANDOFF.md and the other data files. Not yet read by the owner or the physics reviewer.",what:"Every sentence of science text the tool shows: captions, cards, feedback, questions, the 3D-view description and the About box. Words in braces are filled in by the tool from the other data files (a value and its unit, or a name). Formulas are TeX for KaTeX and take no tokens."},stages:{hydrogen:{name:"Hydrogen burning",short:"Hydrogen",remark:"This is by far the longest stage of the star's life."},helium:{name:"Helium burning",short:"Helium",remark:"With no hydrogen left in the core, the core shrinks and heats until helium can fuse. The outer layers swell and cool: the star becomes a giant."},carbon:{name:"Carbon burning",short:"Carbon",remark:"From here on each stage is shorter than the one before, by a wide margin."},neon:{name:"Neon burning",short:"Neon",remark:"Neon burning begins when gamma rays in the hot core break neon nuclei apart."},oxygen:{name:"Oxygen burning",short:"Oxygen",remark:"Each new fuel needs a hotter core than the one before."},silicon:{name:"Silicon burning",short:"Silicon",remark:"This is the last fusion stage. It builds the iron group, and then the core has no fuel left."}},stage_caption:"{stage}. The core, at about {core_temperature}, fuses {fuel} into {products}.",stage_duration:"This stage lasts {duration}.",endings:{nebula:{name:"The outer layers drift away",short:"Nebula",captions:[[0,"The core has run out of helium and never gets hot enough to burn carbon. The star's outer layers drift away into space as a glowing shell, a planetary nebula."],[.55,"What is left behind is the star's small, hot core."]]},whitedwarf:{name:"White dwarf",short:"White dwarf",captions:[[0,"The core that remains is a white dwarf: {remnant_mass} packed into a ball about {white_dwarf_radius} in radius."],[.5,"That is about the size of Earth, whose radius is {earth_radius}. The white dwarf no longer fuses anything; it cools slowly."]]},collapse:{name:"The core collapses",short:"Collapse",captions:[[0,"The core is now iron-group nuclei. Fusing them would absorb energy, so nothing is left to hold the core up against gravity."],[.4,"The core collapses. Electrons are forced into protons, turning them into neutrons and releasing neutrinos."]]},supernova:{name:"Supernova",short:"Supernova",captions:[[0,"The infalling layers rebound off the collapsed core and the star explodes as a supernova."],[.4,"Nickel-56 made in the explosion decays to cobalt-56 and then to iron-56. That decay keeps the expanding cloud glowing for months."]]},neutronstar:{name:"Neutron star",short:"Neutron star",captions:[[0,"Left behind is a neutron star: {remnant_mass} packed into a ball about {neutron_star_radius} in radius."],[.5,"It is made almost entirely of neutrons, the products of the electron capture in the collapsing core."]]},blackhole:{name:"Black hole",short:"Black hole",captions:[[0,"The collapsed core keeps collapsing. It becomes a black hole of {remnant_mass}: a region whose gravity is so strong that light cannot leave it."],[.5,"For a black hole that does not spin, the horizon radius is set by the mass. The black disc is an illustration: it bends the light of the stars behind it."]]},beyond:{name:"Beyond iron",short:"Beyond iron",captions:[[0,"Fusion stops at the iron group. Heavier elements are built another way: by neutron capture followed by beta decay."]]},summary:{name:"What your star made",short:"Summary",captions:[[0,"The run is over. The periodic table now shows what this star made, and what it could not."]]}},cards:{iron_limit:{title:"The iron-group limit",text:"Fusing nuclei heavier than the iron group absorbs energy instead of releasing it. The core is now made of iron-group nuclei, so it has no fuel left that releases energy, and nothing to hold it up against gravity."},iron_chart:{title:"Reaction energies by stage",text:"Each bar is one equation from this star's stages, in the order they appear. Bars above the line release energy; bars below it absorb energy. Energies are per reaction, in MeV. Energies come from atomic masses, so they include the energy released when positrons meet electrons."},pressure:{title:"Pressure against gravity",text:"Gravity pulls every layer of the star inward. The hot gas pushes outward. The ideal gas law, PV = nRT, says that for a fixed amount of gas in a fixed volume the pressure rises with the temperature: the hotter the core, the harder its gas pushes. While fusion keeps the core hot, the two balance.",after:"When a fuel runs out, the core cannot replace the energy it loses. Gravity squeezes it smaller, the squeezing heats it, and the hotter core can fuse the next fuel."},pauli:{title:"What holds up a white dwarf",text:"A white dwarf no longer fuses anything, so hot gas does not hold it up. Electrons do. The Pauli exclusion principle says no two electrons can be in the same state, so they cannot all crowd into the lowest energy states. Squeezed this close together, they resist being pushed any closer.",after:"This electron pressure can hold up a core of at most {chandrasekhar_limit}. A heavier core collapses further."},horizon:{title:"The horizon radius",text:"Nothing that crosses the horizon can come back out, not even light. For a black hole that does not spin, the horizon's radius depends only on the mass."},clock:{title:"Clocks near a black hole",text:"Seen by a distant observer, a clock close to a black hole runs slow. The plot shows the rate of such a clock against its distance, in horizon radii. Nothing in this tool is placed near the horizon; the plot is for thinking about it."},neutronstar:{title:"A neutron star",text:"The core that survives the explosion is made almost entirely of neutrons."},lightcurve:{title:"Why the supernova keeps glowing",text:"Nickel-56 decays with a half-life of {ni56_half_life} to cobalt-56, which decays with a half-life of {co56_half_life} to stable iron-56. The energy of these decays heats the expanding cloud. The curve shows the heating from both decays together, on a log scale."},beyond:{title:"How heavier elements are built",text:"A nucleus captures a neutron and becomes a heavier isotope of the same element. If that isotope is unstable, one of its neutrons can turn into a proton by beta decay: the mass number stays the same and the atomic number goes up by one, one place along the periodic table. Repeated many times, this builds elements such as gold."},endothermic:"This step absorbs energy: the products have more mass than the nuclei that went in. The heat of the core drives it.",net:"A net equation adds up the steps above it. It has no blank: read it and check that it balances.",no_item:"Nothing to answer at this point of the run. Every item of the run is listed below."},particles:{positron:{name:"positron",plural:"positrons",symbol:"e"},electron:{name:"electron",plural:"electrons",symbol:"e",emitted_name:"beta particle",emitted_plural:"beta particles"},neutrino:{name:"neutrino",plural:"neutrinos",symbol:"\u03BD"},antineutrino:{name:"antineutrino",plural:"antineutrinos",symbol:"\u03BD\u0304"},gamma:{name:"gamma ray",plural:"gamma rays",symbol:"\u03B3"},neutron:{name:"neutron",plural:"neutrons",symbol:"n"}},conversions:{positron:"Each positron given off means a proton turned into a neutron.",electron_emitted:"The beta particle given off means a neutron turned into a proton.",electron_captured:"Each electron captured turns a proton into a neutron."},nuclear:{prompt_A:"Fill in the mass number of the missing nucleus.",prompt_Z:"Fill in the atomic number of the missing nucleus.",prompt_symbol:"Fill in the symbol of the missing nucleus.",wrong_A:"With {guess}, the mass numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal.",wrong_Z:"With {guess}, the atomic numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal. A positron counts as +1 and a beta particle as \u22121.",wrong_symbol:"{guess} is {name}, atomic number {z}. The missing nucleus has atomic number {needed}. Which element is that?",unknown_symbol:"\u201C{guess}\u201D is not an element symbol. Use the atomic number of the missing nucleus and the periodic table.",worked_A:"Mass numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing mass number is {left} \u2212 {others} = {answer}.",worked_Z:"Atomic numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing atomic number is {left} \u2212 {others} = {answer}.",worked_symbol:"The missing nucleus has atomic number {answer_z}. Element {answer_z} is {name}, symbol {answer}.",check_A:"Mass numbers",check_Z:"Atomic numbers",balanced:"balanced",not_balanced:"not balanced yet"},elements:{question_protons:"How many protons does the new {nuclide} nucleus have?",question_neutrons:"How many neutrons does the new {nuclide} nucleus have?",hint_protons:"Count the protons on the left, then take away the protons in the other products. {conversion}",hint_neutrons:"The mass number is protons plus neutrons. Subtract the protons from the mass number.",worked_protons:"Protons on the left: {left}. Protons in the other products: {others}. {conversion} So the new nucleus has {answer} protons: it is {name}, atomic number {answer}.",worked_neutrons:"{nuclide} has mass number {a} and atomic number {z}, so it has {a} \u2212 {z} = {answer} neutrons.",right_protons:"Right: {answer} protons. That is the atomic number of {name}.",right_neutrons:"Right: {a} \u2212 {z} = {answer} neutrons.",question_free_neutron:"The proton has become a neutron. How many protons does a neutron have?",worked_free_neutron:"A neutron has no charge and is not a proton: its atomic number is 0, so it has 0 protons. The captured electron's charge cancelled the proton's.",right_free_neutron:"Right: a neutron has 0 protons.",before:"Before",after:"After"},halflife:{intro:"Two questions about the decays that keep the supernova glowing.",questions:[{id:"hl1",half_life:"ni56_half_life",nuclide:"nickel-56",half_lives:2,ask:"fraction",text:"Nickel-56 has a half-life of {half_life}. What fraction of the nickel-56 made in the explosion is left after {time}?",why:"{time} is {n} half-lives. Half is left after each one, so the fraction left is (1/2) raised to the power {n}: {answer}."},{id:"hl2",half_life:"co56_half_life",nuclide:"cobalt-56",half_lives:3,ask:"time",text:"Cobalt-56 has a half-life of {half_life}. How long does it take until one eighth of the cobalt-56 is left?",why:"One eighth is (1/2) \xD7 (1/2) \xD7 (1/2): three half-lives. 3 \xD7 {half_life} = {answer}."}]},origin_prompts:{intro:"Three questions to close. Answer each from the origin coloring of the periodic table.",questions:[{id:"o1",element:"Ca",text:"Where did the calcium in your bones come from?"},{id:"o2",element:"Fe",text:"Where did the iron in your blood come from?"},{id:"o3",element:"Au",text:"Where did the gold in a ring come from?"}],right:"Right. The origin data lists these sources for {name}, main source first: {sources}.",wrong:"Not this one. Turn on the origin coloring in the periodic table and find {name}."},summary:{made:"Your star made these elements by fusion:",released:"Released or made when this star dies (the origin data lists \u201C{category}\u201D as one of their sources):",cannot:"It could not make these, which need a different source:",none_category:"Elements with no stable isotopes are left out of the lists above."},periodic:{made_at:"Made by this star in {stage}.",released_at_end:"Released or made when this star dies.",not_made:"Not made by this star.",fuel_note:"This star starts with it as fuel."},view:{star:"{stage}: the star of {mass} appears {color} and its radius is about {radius}.",cutaway:"The cutaway shows the layers inside, from the outside in: {layers}. The thickness of the layers is not to scale.",nebula:"The outer layers drift away from the star as a glowing shell. The shell is an illustration, not to scale. In the middle is the star's small, hot core.",whitedwarf:"A small white dwarf, about {white_dwarf_radius} in radius, beside an outline of Earth for size.",collapse:"The star's core is collapsing.",supernova:"A bright flash and an expanding shell of gas: the supernova. The shell is an illustration, not to scale.",neutronstar:"A tiny, very hot neutron star, about {neutron_star_radius} in radius.",blackhole:"Illustration of a black hole: a black disc whose horizon radius is about {horizon_radius}. The stars behind it appear bent around it.",summary:"The star's remnant: {remnant}.",start:"A star like the Sun, shown for decoration while the graphics are checked.",zoom_out:"Zoomed out {factor}",zoom_in:"Zoomed in {factor}",not_to_scale:"Shell thickness not to scale",illustration:"Illustration",earth_label:"Earth, for size",layer_envelope:"Outer layers, mostly hydrogen",layer_core:"{fuel} fusing in the core",layer_shell:"{fuel} shell",layer_iron:"Iron-group core: no fuel left",shell_label:"Glowing shell",sound_note:"Sound is added for effect: space carries no sound.",whole_label:"The whole star",cut_label:"Cut open",sun_label:"The Sun, same scale",sun_tiny_label:"The Sun, same scale: here smaller than a dot",pair:"On the left is the whole star; on the right, the same star cut open.",sun:"The Sun is drawn to the left at the same scale: this star is about {ratio} times as wide.",sun_tiny:"At this scale the Sun would be smaller than a dot, so a small ring marks where it would be: this star is about {ratio} times as wide."},colors:{_note:"Words for the star's color by surface temperature, used in the text description of the view. Lower bound of each band in kelvin.",bands:[[0,"red"],[3700,"orange-red"],[4500,"orange"],[5300,"yellow"],[6e3,"yellow-white"],[7500,"white"],[1e4,"blue-white"],[25e3,"blue"]]},energy:{intro:"Fusing hydrogen into helium against burning hydrogen with oxygen, gram for gram.",fusion_step1:"Making helium from hydrogen releases {hydrogen_fusion_energy}.",fusion_step2:"Per mole of helium-4: multiply by the joules in one MeV and by Avogadro's number, then divide by 1000 J per kJ.",fusion_step3:"Per gram of hydrogen: one mole of helium-4 is made from {n} moles of hydrogen atoms.",burn_step1:"Burning hydrogen releases {h2_combustion_molar}.",burn_step2:"Per gram of hydrogen: one mole of H\u2082 has a mass of {h2_molar_mass}.",ratio:"Divide the two energies per gram.",note:"The fusion energy comes from atomic masses, so it includes the energy from positron annihilation; the energy carried off by neutrinos is not subtracted.",fusion_title:"Fusing hydrogen",burn_title:"Burning hydrogen",ratio_title:"Fusion against burning",equation_line:"Net equation",data_says:"The data file gives"},equation_energy:{title:"Energy of this step",mass_line:"Mass before \u2212 mass after",release:"This step releases energy.",absorb:"This step absorbs energy (the value is negative)."},light:{intro:"A star's color tells its surface temperature, and its dark lines tell what it is made of.",wien:"Wien's law gives the wavelength at which a glowing body is brightest. A hotter surface is brightest at a shorter wavelength, toward the blue; a cooler one toward the red.",outside_visible:"That wavelength is outside the visible range ({visible_range}). The visible light is still brightest toward the end of the spectrum nearer the peak, which tints the star's color that way.",spectrum:"Each element in the star's outer layers absorbs light at its own wavelengths, leaving dark lines. Match each line to the element that made it, using the laboratory wavelengths in the table.",spectrum_note:"The lines drawn are the ones in the data, all at the same strength. A real spectrum of this star would show them at different strengths.",right:"Right: {element} absorbs at {nm}.",wrong:"Not {element}. Compare the wavelength of the line with the table.",spectrum_colors_note:"Colors used to draw the visible spectrum, by wavelength in nm. Drawn for effect, not a color standard.",spectrum_colors:[[380,"#3a0a5e"],[420,"#4a1dd6"],[460,"#1d5cff"],[490,"#13c6e8"],[520,"#2fd84a"],[565,"#d6e81a"],[590,"#ffb21a"],[620,"#ff5a1a"],[680,"#d31010"],[750,"#4a0606"]],planck_title:"Brightness against wavelength",planck_description:"The glow of a body at {temp}, by wavelength from {from} to {to}. It is brightest at {peak}. The shaded band is visible light.",match_title:"Which element made this line?",table_title:"Laboratory wavelengths",line_prompt:"Line {n} is at {nm}. Which element made it?"},lightcurve:{x:"Days after the explosion",y:"Heating by radioactive decay (relative, log scale)",description:"Heating of the supernova cloud by the decay of nickel-56 and cobalt-56 over the first {days}. It falls quickly at first, while nickel-56 decays, then more slowly as cobalt-56 decays."},clockplot:{x:"Distance from the black hole, in horizon radii (log scale)",y:"Clock rate seen from far away",description:"Clock rate against distance. The rate is zero at the horizon, rises steeply to about 0.71 at two horizon radii and is close to 1 far away."},formulas:{q:"Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}",molar:"E_{\\text{per mol}} = Q \\times N_{A}",horizon:"r_{s} = \\dfrac{2GM}{c^{2}}",wien:"\\lambda_{\\max} = \\dfrac{b}{T}",ideal_gas:"PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}",halflife:"\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}",clock:"\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}"},about:["The stars, their stages, core temperatures and durations come from the data files. Many of these values are still marked \u201Cto verify\u201D: they are typical textbook figures waiting for a check.","The 3D view is an illustration. The star's size and color follow the radius and surface temperature in the data; the thickness of the layers in the cutaway is not to scale, and the glowing shells at the end are drawn for effect.","Reaction energies are calculated from atomic masses. Atomic masses include the electrons, so the energies include the energy released when positrons meet electrons. The energy carried off by neutrinos is not subtracted.","Real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The tool shows the net climb to nickel-56 as a ladder of helium-4 captures.","Whether a star of 25 solar masses leaves a black hole or a neutron star depends on the model. The reviewer will rule on it.","The black hole is an illustration. The bending of starlight around it is drawn simply, and nothing is placed near its horizon.","The origin of each element is draft data adapted from Jennifer Johnson's chart \u201COrigin of the Elements in the Solar System\u201D (CC BY-SA 4.0)."],tries:{right:"Right.",try_again:"Try again.",tries_left:"{n} of 3 tries used.",revealed:"Here is the worked answer. You can go on.",first:"Answer this one to go on. After three tries the worked answer is shown.",empty:"Type an answer first.",whole_number:"Type a whole number."}};var $n=Yd.stars,Yt=Object.fromEntries(Pl.reactions.map(n=>[n.id,n])),nw=Pl.reactions,ha=Jd,Me=gu.constants,da=gu.spectral_lines,ds=Kd.elements,Tt=jd,bn=Qd,q=ep,np=Pl._about.particles,$t=Object.fromEntries(ds.map(n=>[n.symbol,n])),iw=Object.fromEntries(ds.map(n=>[n.Z,n])),ps=Object.fromEntries(Tt.elements.map(n=>[n.Z,n]));var yi=$n.filter(n=>!n.optional),fs=n=>n.ending&&n.ending.remnant_radius||Me.white_dwarf_radius,ii=new Set(["to-verify","draft"]),ua=!1,ip=n=>{ua=!!n},Yi=()=>ua,sp="\u2212",Ey={"-":"\u207B",0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079"},Ll=n=>String(n).split("").map(e=>Ey[e]||e).join(""),Xt=n=>String(n).replace(/-/g,sp),_u=n=>n.indexOf(".")>=0?n.replace(/0+$/,"").replace(/\.$/,""):n;function $e(n,e=4){if(n===0)return"0";let t=Math.abs(n),i=Math.max(0,e-1-Math.floor(Math.log10(t))),s=_u(t.toFixed(Math.min(i,10))),[r,a]=s.split(".");return s=r.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(a?"."+a:""),(n<0?sp:"")+s}function rp(n,e=3){let t=Math.floor(Math.log10(Math.abs(n))),i=n/Math.pow(10,t),s=_u(i.toFixed(Math.max(0,e-1)));return Math.abs(parseFloat(s))>=10?{mant:_u((i/10).toFixed(Math.max(0,e-1))),exp:t+1}:{mant:s,exp:t}}function It(n,e=3){let{mant:t,exp:i}=rp(n,e);return`${Xt(t)} \xD7 10<sup>${Xt(i)}</sup>`}function Ay(n,e=3){let{mant:t,exp:i}=rp(n,e);return`${Xt(t)} \xD7 10${Ll(i)}`}function Xi(n,{sig:e=3,html:t=!1}={}){let i=Math.abs(n);return i!==0&&(i<.01||i>=1e12)?t?It(n,e):Ay(n,e):i>=1e9?`${$e(n/1e9,e)} billion`:i>=1e6?`${$e(n/1e6,e)} million`:$e(n,Math.max(e,Math.ceil(Math.log10(i+1e-9))))}function Cy(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>`<sup>${Xt(t)}</sup>`).replace(/\bH2\b/g,"H<sub>2</sub>")}function Ry(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>Ll(t)).replace(/\bH2\b/g,"H\u2082")}function Il(n){if(!n)return 1;let e=Math.abs(n).toExponential(12).split("e")[0].replace(".","").replace(/0+$/,"");return Math.max(1,Math.min(12,e.length))}var tp={"solar radii":"solar radius","solar masses":"solar mass",years:"year",months:"month",days:"day"},ap=n=>n.value===1&&tp[n.unit]?tp[n.unit]:n.unit||"";function ms(n,e={}){if(!n)return"";let t=Ry(ap(n));if(Array.isArray(n.value)){let i=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(s=>Xi(s,{sig:Il(s),...e})).join(" to ")} ${i}`.trim()}return`${Xi(n.value,{sig:Il(n.value),...e})} ${t}`.trim()}function op(n,e={}){if(!n)return"";let t=Cy(ap(n));if(Array.isArray(n.value)){let i=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(s=>Xi(s,{sig:Il(s),...e,html:!0})).join(" to ")} ${i}`.trim()}return`${Xi(n.value,{sig:Il(n.value),...e,html:!0})} ${t}`.trim()}var vu=[];function Py(n){return vu.push(n),vu.length-1}var lp=n=>vu[n];function pt(n,e={}){if(!n)return"";let t=Py(n),i=ii.has(n.status),s=i&&ua?'<span class="rv-mark" aria-hidden="true">\u2691</span>':"",r=i&&ua?` <span class="rv">${n.status}: ${oe(n.source||"")}</span>`:"";return`<button type="button" class="val" data-vref="${t}" aria-haspopup="dialog" title="About this value">${s}${op(n,e)}</button>${r}`}var oe=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Ue(n,e={},{html:t=!1}={}){return String(n).replace(/\{([A-Za-z0-9_]+)\}/g,(i,s)=>{let r=s in e?e[s]:Me[s];return r===void 0?i:r&&typeof r=="object"&&"value"in r?(ii.has(r.status)&&ua?"\u2691":"")+(t?op(r):ms(r)):String(r)})}var xi=n=>n.charAt(0).toUpperCase()+n.slice(1),Cn=n=>$t[n]?$t[n].name.toLowerCase():n;function pa(n,{side:e="rhs"}={}){if("p"in n){let t=q.particles[n.p];return n.p==="electron"&&e==="rhs"?n.n>1?t.emitted_plural:t.emitted_name:n.n>1?t.plural:t.name}return n.s==="n"?n.n>1?q.particles.neutron.plural:q.particles.neutron.name:`${Cn(n.s)}-${n.A}`}var sr=n=>"p"in n?np[n.p].A:n.A,rr=n=>"p"in n?np[n.p].Z:n.Z,Iy=n=>"s"in n&&n.s!=="n";function fa(n,e){let t=n.map(i=>{let s=pa(i,{side:e});return Iy(i)?`${i.n} ${s} ${i.n>1?"nuclei":"nucleus"}`:`${i.n} ${s}`});return t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`}function yu(n){let e=0,t=0;for(let i of n)e+=sr(i)*i.n,t+=rr(i)*i.n;return{a:e,z:t}}function xu(n){if("p"in n)return 0;let e=n.s==="n"?"n":`${n.s}-${n.A}`;return ha[e].mass_u*n.n}function bu(n,e){let t=Me.planck_constant.value,i=Me.speed_of_light.value,s=Me.boltzmann_constant.value,r=n*1e-9;return 1/(Math.pow(r,5)*(Math.exp(t*i/(r*s*e))-1))}function gs(n){let e=Me.display_rgb_wavelengths.value.map(i=>bu(i,n)),t=Math.max(...e);return e.map(i=>i/t)}function cp(n){let e=q.colors.bands[0][1];for(let[t,i]of q.colors.bands)n>=t&&(e=i);return e}function up(n){let e=n.unit;return/^year/.test(e)?n.value*Me.days_per_year.value:/^month/.test(e)?n.value*Me.days_per_month.value:(/^day/.test(e),n.value)}var Su=n=>Math.min(1,Math.max(0,n)),Vt=n=>(n=Su(n),n*n*(3-2*n)),Lt=(n,e,t)=>Su((n-e)/(t-e)),Dl=(n,e,t)=>n+(e-n)*t,Nl=(n,e,t)=>Math.exp(Dl(Math.log(n),Math.log(e),t)),ma=[1,.56,.43,.34,.27,.21,.15,.085],dp={H:[.9,.42,.12],He:[.95,.72,.18],C:[.3,.7,.3],Ne:[.85,.25,.45],O:[.25,.5,.95],Si:[.6,.38,.9],Fe:[.45,.45,.48]},Ly=[.42,.2,.08],Ny=[.92,.95,1],ar=n=>({kind:"reaction",id:n,needs:!!Yt[n].blank});function wu(n,e){let t=$n.find(h=>h.id===n),i=[],s=Me.solar_radius.value;t.stages.forEach((h,d)=>{let u=h.reactions.map(ar);e==="genchem"&&d===0&&u.unshift({kind:"card",id:"pressure"}),h.id==="silicon"&&u.push({kind:"card",id:"iron_limit"}),i.push({id:h.id,kind:"stage",stageIndex:d,stage:h,items:u,radiusKm:h.radius.value*s,temp:h.surface_temperature.value,name:q.stages[h.id].name,short:q.stages[h.id].short})});let r=t.ending.remnant,a=(h,d)=>({id:h,kind:h,items:d,name:q.endings[h].name,short:q.endings[h].short,ending:!0});if(r==="white dwarf")i.push(a("nebula",[])),i.push(a("whitedwarf",e==="genchem"?[{kind:"card",id:"pauli"}]:[]));else{i.push(a("collapse",[ar("ec1")]));let h=[ar("d1"),ar("d2"),{kind:"card",id:"lightcurve"}];if(e!=="elements")for(let d of q.halflife.questions)h.push({kind:"halflife",id:d.id,needs:!0});i.push(a("supernova",h)),r==="neutron star"?i.push(a("neutronstar",[{kind:"card",id:"neutronstar"}])):i.push(a("blackhole",[{kind:"card",id:"horizon"},...e==="genchem"?[{kind:"card",id:"clock"}]:[]]))}i.push(a("beyond",[{kind:"card",id:"beyond"},ar("n1"),ar("n2")]));let l=[{kind:"card",id:"summary"}];if(e==="elements")for(let h of q.origin_prompts.questions)l.push({kind:"origin",id:h.id,needs:!0});i.push(a("summary",l));for(let h of i){h.dur=h.kind==="stage"?12+1.6*h.items.length:{nebula:16,whitedwarf:13,collapse:11,supernova:16,neutronstar:13,blackhole:14,beyond:9,summary:6}[h.kind];let d=h.items.length,u=h.kind==="stage"?h.stageIndex===0?.12:.34:h.kind==="supernova"?.42:h.kind==="collapse"?.45:.3;h.items.forEach((p,_)=>{p.at=d===1?u:Dl(u,.94,_/(d-1)),p.beat=h,p.key=`${h.id}:${_}`})}let o=i.filter(h=>h.kind==="stage").pop(),c=i[0].radiusKm/1.1;for(let h of i){if(h.K0=c,h.kind==="stage"){let d=h.radiusKm/c;(d<.6||d>1.5)&&(c=h.radiusKm/1.1)}else h.kind==="whitedwarf"?c=fs(t).value/.5:h.kind==="neutronstar"?c=Me.neutron_star_radius.value/.5:h.kind==="blackhole"&&(c=Ji(t)/.42);h.K=c}return{star:t,mode:e,beats:i,lastStage:o}}function Ji(n){let e=n.ending.remnant_mass.value*Me.solar_mass.value;return 2*Me.gravitational_constant.value*e/Me.speed_of_light.value**2/1e3}function hp(n,e,t){let i=n.star.stages,s=[{fuel:"H",role:"envelope",outer:1,inner:ma[1],color:Ly}];for(let r=0;r<=e;r++){let a=i[r].fuel,l=r===e,o=ma[r+1];l&&(o*=t);let c=l?0:ma[r+2],h=dp[a]||[.8,.8,.8];s.push({fuel:a,role:l?"core":"shell",outer:o,inner:c,color:l?h.map(d=>Math.min(1,d*1.35)):h.map(d=>d*.75)})}return s}var Mu=1e-6,ga=class{constructor(e){this.run=e,this.beat=0,this.p=0,this.playing=!1,this.speed=1,this.held=!1,this.pauseAtEquations=!0,this.cutaway=!0,this.reduceMotion=!1,this.look={yaw:0,pitch:0,zoom:1},this.onHold=null,this.onBeatChange=null,this.onEnd=null,this.out={}}get beats(){return this.run.beats}get current(){return this.run.beats[this.beat]}goto(e,t=0){e=Math.max(0,Math.min(this.beats.length-1,e));let i=e!==this.beat;this.beat=e,this.p=Su(t),this.held=!1,i&&(this.look.yaw=0,this.look.pitch=0,this.look.zoom=1),i&&this.onBeatChange&&this.onBeatChange(this.beat)}gotoItem(e){let t=this.beats.indexOf(e.beat);this.goto(t,e.at),this.playing=!1,this.held=!0}next(){return this.beat<this.beats.length-1?(this.goto(this.beat+1,0),!0):(this.p=1,this.playing=!1,!1)}prev(){this.goto(this.p<.05&&this.beat>0?this.beat-1:this.beat,0)}get itemIndex(){let e=this.current.items,t=-1;for(let i=0;i<e.length;i++)this.p>=e[i].at-Mu&&(t=i);return t}get item(){let e=this.itemIndex;return e>=0?this.current.items[e]:null}get caption(){let e=this.current;if(e.kind==="stage")return null;let t=q.endings[e.kind].captions,i=t[0][1];for(let[s,r]of t)this.p>=s&&(i=r);return i}get captionPhase(){let e=this.current;if(e.kind==="stage")return this.p<.5?0:1;let t=q.endings[e.kind].captions,i=0;return t.forEach(([s],r)=>{this.p>=s&&(i=r)}),i}frame(e){let t=this.current;if(this.playing){let i=this.p;if(this.p+=e*this.speed/t.dur,this.pauseAtEquations){for(let s of t.items)if(i<s.at-Mu&&this.p>=s.at-Mu){this.p=s.at,this.playing=!1,this.held=!0,this.onHold&&this.onHold(s);break}}this.p>=1&&(this.p=1,this.beat<this.beats.length-1?(this.goto(this.beat+1,0),this.playing=!0):(this.playing=!1,this.onEnd&&this.onEnd()))}return this.pose()}pose(){let e=this.run,t=this.current,i=this.p,s=e.beats,r=s.filter(u=>u.kind==="stage"),a=e.lastStage,l=fs(e.star).value,o={kmPerUnit:t.K,starVisible:!0,starRadius:0,temp:5772,rgb:null,bright:1,cut:this.cutaway?1:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,remnantPoint:!1,earth:!1,earthRadius:Me.earth_radius.value,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,illustration:!1,earthLabel:!1,view:t.kind,layerLabels:!0},c=this.reduceMotion,h=c?i>=.06?1:0:Vt(Lt(i,.06,.32));if(t.K0!==t.K&&(o.kmPerUnit=Nl(t.K0,t.K,h),i<.5&&(o.zoom={factor:t.K0/t.K})),t.kind==="stage"){let u=t.stageIndex>0?r[t.stageIndex-1]:t,p=c?i>=.06?1:0:Vt(Lt(i,.02,.26));o.starRadius=Nl(u.radiusKm,t.radiusKm,p),o.temp=Nl(u.temp,t.temp,p);let _=t.stageIndex===0||c&&i>=.06?1:c?0:Vt(Lt(i,.08,.3));o.layers=hp(e,t.stageIndex,_),o.notToScale=o.cut>0}else if(t.kind==="nebula"){let u=Vt(Lt(i,.12,.85));o.starRadius=Nl(a.radiusKm,l,u),o.temp=a.temp,o.whiten=Vt(Lt(i,.3,.9)),o.cut=0,o.nebula=Dl(1,1.65,Vt(Lt(i,.05,1)))*(a.radiusKm/o.kmPerUnit),o.nebulaAlpha=Vt(Lt(i,.05,.3))*(1-.35*Vt(Lt(i,.7,1))),o.illustration=!0,i>.8&&(o.starVisible=!1,o.remnant="wd",o.remnantRadius=o.starRadius,o.remnantAlpha=1)}else if(t.kind==="whitedwarf"){o.starVisible=!1,o.cut=0,o.remnant="wd",o.remnantRadius=l,o.remnantAlpha=1,o.remnantPoint=i<.3,o.nebula=1.65*(a.radiusKm/o.kmPerUnit),o.nebulaAlpha=.65*(1-Vt(Lt(i,0,.25)));let u=Vt(Lt(i,.3,.5));o.earth=u>.01,o.earthOffset=l*2.6,o.earthLabel=u>.5}else if(t.kind==="collapse"){o.starRadius=a.radiusKm,o.temp=a.temp,o.layers=hp(e,a.stageIndex,1);let u=o.layers[o.layers.length-1];u.role="shell",u.inner=ma[7];let p=Vt(Lt(i,.04,.3)),_=Vt(Lt(i,.5,.78));o.layers.push({fuel:"Fe",role:"iron",outer:ma[7]*p*(1-.97*_),inner:0,color:dp.Fe}),o.bright=1+.6*Vt(Lt(i,.85,1)),o.notToScale=o.cut>0}else if(t.kind==="supernova"){o.starRadius=a.radiusKm,o.temp=a.temp,o.starVisible=i<.05,o.cut=0,o.flash=this.reduceMotion?.3*(1-Vt(Lt(i,0,.3))):i<.02?i/.02:1-Lt(i,.02,.16);let u=Lt(i,0,1);o.sn=(.9+.75*Math.pow(u,.6))*(a.radiusKm/o.kmPerUnit),o.snAlpha=Vt(Lt(i,0,.05))*(1-.7*Vt(Lt(i,.4,1))),o.snHeat=1-Vt(Lt(i,.05,.85)),o.glow=0,o.illustration=!0}else if(t.kind==="neutronstar"||t.kind==="blackhole")o.starVisible=!1,o.cut=0,o.glow=0,o.sn=1.65*(a.radiusKm/o.kmPerUnit),o.snAlpha=.3*(1-Vt(Lt(i,0,.12))),o.snHeat=0,t.kind==="neutronstar"?(o.remnant="ns",o.remnantRadius=Me.neutron_star_radius.value,o.remnantAlpha=Vt(Lt(i,.15,.35)),o.remnantPoint=i<.3):(o.bh=i>.2,o.bhRadius=Ji(e.star),o.illustration=!0);else{let u=s.find(p=>["whitedwarf","neutronstar","blackhole"].includes(p.kind));o.starVisible=!1,o.cut=0,o.glow=0,o.view=u.kind,u.kind==="whitedwarf"?(o.remnant="wd",o.remnantRadius=l,o.remnantAlpha=1,o.earth=!0,o.earthOffset=l*2.6,o.earthLabel=!0):u.kind==="neutronstar"?(o.remnant="ns",o.remnantRadius=Me.neutron_star_radius.value,o.remnantAlpha=1):(o.bh=!0,o.bhRadius=Ji(e.star),o.illustration=!0)}o.rgb=gs(o.temp);let d=Math.max(1,(o.starRadius||Me.solar_radius.value)/Me.solar_radius.value);return o.cellScale=22-18*Math.min(1,Math.log10(d)/3),o.whiten&&(o.rgb=o.rgb.map((u,p)=>Dl(u,Ny[p],o.whiten))),this.out=o,o}};function pp(){let n=$n[0].stages[0],e=n.radius.value*Me.solar_radius.value;return{kmPerUnit:e/1.1,starVisible:!0,starRadius:e,temp:n.surface_temperature.value,rgb:gs(n.surface_temperature.value),bright:1,cut:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,view:"start"}}var fp={display:{q:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence="true">(</mo><msub><mi>m</mi><mtext>before</mtext></msub><mo>\u2212</mo><msub><mi>m</mi><mtext>after</mtext></msub><mo fence="true">)</mo></mrow><msup><mi>c</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">(</span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">before</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">after</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;">)</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span></span>',molar:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>E</mi><mtext>per\xA0mol</mtext></msub><mo>=</mo><mi>Q</mi><mo>\xD7</mo><msub><mi>N</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">E_{\\text{per mol}} = Q \\times N_{A}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">per\xA0mol</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">A</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>',horizon:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>r</mi><mi>s</mi></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac></mstyle></mrow><annotation encoding="application/x-tex">r_{s} = \\dfrac{2GM}{c^{2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',wien:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>\u03BB</mi><mi>max</mi><mo>\u2061</mo></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>b</mi><mi>T</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\lambda_{\\max} = \\dfrac{b}{T}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8444em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mtight">m</span><span class="mtight">a</span><span class="mtight">x</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">b</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',ideal_gas:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi><mspace width="1em"/><mo>\u21D2</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>n</mi><mi>R</mi><mi>T</mi></mrow><mi>V</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u21D2</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',halflife:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="false"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo fence="true">)</mo></mrow><mrow><mi>t</mi><mi mathvariant="normal">/</mi><msub><mi>t</mi><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn></mrow></msub></mrow></msup></mrow><annotation encoding="application/x-tex">\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1963em;vertical-align:-0.836em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">0</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.836em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.4779em;vertical-align:-0.35em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size1">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size1">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.1279em;"><span style="top:-3.3029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3448em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5357em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mtight"><span class="mord mtight">1/2</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.3695em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span>',clock:`<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>d</mi><mi>\u03C4</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><msqrt><mrow><mn>1</mn><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><msub><mi>r</mi><mi>s</mi></msub><mi>r</mi></mfrac></mstyle></mrow></msqrt></mrow><annotation encoding="application/x-tex">\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.1132em;">\u03C4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.8953em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5447em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.1076em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.5047em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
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
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.9442em;"><span></span></span></span></span></span></span></span></span>`}};var Rn=(n,e=!0)=>fp[e?"display":"inline"][n];function Ul(n,e){let t=Yt[n],i=t.blank;if(!i)return null;let s=t[i.side][i.index];if(e==="elements"){let r=s.s==="n"?"free":i.hide==="A"?"neutrons":"protons",a=pa(s),l=r==="free"?q.elements.question_free_neutron:Ue(q.elements["question_"+r],{nuclide:a});return{ask:r,nuclide:a,prompt:l,answer:r==="neutrons"?s.A-s.Z:s.Z,unit:r==="neutrons"?"neutrons":"protons",target:s}}return{ask:i.hide,prompt:q.nuclear["prompt_"+i.hide],answer:i.hide==="A"?s.A:i.hide==="Z"?s.Z:s.s,target:s}}function mp(n){let e=q.halflife.questions.find(o=>o.id===n),t=Me[e.half_life],i=e.half_lives,s={value:+(t.value*i).toFixed(6),unit:t.unit,source:`${i} \xD7 ${e.half_life}`,status:t.status},r={half_life:t,time:ms(s),n:i},a,l;return e.ask==="fraction"?(a=[1,2,3,4].map(o=>({text:`1/${2**o} of the sample`,right:o===i})),l=`1/${2**i} of the sample`):(a=[1,2,3,8].map(o=>({text:ms({value:+(t.value*o).toFixed(6),unit:t.unit}),right:o===i})),l=ms(s)),{id:n,prompt:Ue(e.text,r),options:a,answer:l,why:Ue(e.why,{...r,answer:l})}}function gp(n){let e=q.origin_prompts.questions.find(a=>a.id===n),t=$t[e.element],i=ps[t.Z],s=i.sources.map(a=>Tt.categories[a]),r=Object.entries(Tt.categories).filter(([a])=>a!=="none").map(([a,l])=>({key:a,name:l,right:i.sources.includes(a)}));return{id:n,element:t,prompt:e.text,options:r,sources:s,right:Ue(q.origin_prompts.right,{name:t.name.toLowerCase(),sources:s.join("; ")}),wrong:Ue(q.origin_prompts.wrong,{name:t.name.toLowerCase()})}}var _a=3,sn=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i},Dy=(n,e)=>"p"in n&&e>0?`+${e}`:Xt(e);function Uy(n){return"p"in n?q.particles[n.p].symbol:n.s}function Fy(n,e,t,i){let s=sr(n),r=rr(n),a=Uy(n),l=n.n>1?`<span class="coef">${n.n}</span>`:"",o=t==="A"?`<input class="blank num" id="${i}" inputmode="numeric" autocomplete="off" aria-label="Mass number of the missing nucleus">`:`<span aria-hidden="true">${s}</span>`,c=t==="Z"?`<input class="blank num" id="${i}" inputmode="numeric" autocomplete="off" aria-label="Atomic number of the missing nucleus">`:`<span aria-hidden="true">${Dy(n,r)}</span>`,h=t==="symbol"?`<input class="blank sym" id="${i}" maxlength="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Symbol of the missing nucleus">`:`<span class="s" aria-hidden="true">${a}</span>`,d;if(t){let p=["missing nucleus"];t!=="A"&&p.push(`mass number ${s}`),t!=="Z"&&p.push(`atomic number ${r}`),t!=="symbol"&&p.push(`symbol ${a}`),d=p.join(", ")}else d=`${n.n>1?n.n+" ":""}${pa(n,{side:e})}, mass number ${s}, atomic number ${Xt(r)}`;return`<span class="term${t?" has-blank":""}">${l}<span class="nuc"${t?"":` role="img" aria-label="${oe(d)}"`}>${t?`<span class="sr-only">${oe(d)}:</span>`:""}<span class="az"${t?"":' aria-hidden="true"'}>${o}${c}</span>${t==="symbol"?h:`<span class="s"${t?"":' aria-hidden="true"'}>${a}</span>`}</span></span>`}function va(n,e,t){let i=s=>n[s].map((r,a)=>Fy(r,s,e&&e.side===s&&e.index===a?e.hide:null,t)).join('<span class="op" role="img" aria-label="plus">+</span>');return`<div class="eq">${i("lhs")}<span class="op arrow" role="img" aria-label="yields">\u2192</span>${i("rhs")}</div>`}function _p(n,e,t){let i=(s,r)=>{let a=d=>{let u=0,p=!0;return{text:n[d].map((b,m)=>{let f=e&&e.side===d&&e.index===m&&e.hide===s,E=s==="A"?sr(b):rr(b);if(f){if(t===null)return p=!1,b.n>1?`${b.n} \xD7 ?`:"?";E=t}u+=E*b.n;let C=E<0?`(${Xt(E)})`:s==="Z"&&"p"in b&&E>0?`(+${E})`:String(E);return b.n>1?`${b.n} \xD7 ${C}`:C}).join(" + "),total:p?u:null}},l=a("lhs"),o=a("rhs"),h=l.total!==null&&o.total!==null?l.total===o.total?`<span class="ok"><span class="sr-only">;</span> ${q.nuclear.balanced}</span>`:`<span class="no"><span class="sr-only">;</span> ${q.nuclear.not_balanced}</span>`:"";return`<div class="sumrow"><span class="lbl">${r}<span class="sr-only">:</span></span> <span class="vs">left</span> <span class="side">${l.text} = ${l.total===null?"?":Xt(l.total)}<span class="sr-only">;</span></span> <span class="vs">right</span> <span class="side">${o.text} = ${o.total===null?"?":Xt(o.total)}</span>${h}<span class="sr-only">.</span></div>`};return i("A",q.nuclear.check_A)+i("Z",q.nuclear.check_Z)}var vp=(n,e)=>n[e.side][e.index];function yp(n){let e=n.lhs.reduce((c,h)=>c+xu(h),0),t=n.rhs.reduce((c,h)=>c+xu(h),0),i=e-t,s=i*Me.u_to_MeV.value,r=s*Me.MeV_to_J.value*Me.avogadro.value/1e3,a={value:n.q_MeV,unit:"MeV",source:n.q_note,status:n.q_status},l={value:n.q_kJ_per_mol,unit:"kJ/mol",source:n.q_note,status:n.q_status},o=c=>c.filter(h=>!("p"in h)).map(h=>`${h.n>1?h.n+" \xD7 ":""}${Oy(h)} u`).join(" + ");return`<div class="energy">
    <div class="card-label">${q.equation_energy.title}: ${pt(a,{sig:4})} = ${pt(l,{sig:4})}</div>
    <div class="formula">${Rn("q",!1)}</div>
    <p class="live">${q.equation_energy.mass_line}: (${o(n.lhs)}) \u2212 (${o(n.rhs)}) = ${$e(i,6)} u<br>
    Q = ${$e(i,6)} u \xD7 ${$e(Me.u_to_MeV.value,9)} MeV/u = ${$e(s,4)} MeV</p>
    <div class="formula">${Rn("molar",!1)}</div>
    <p class="live">${$e(s,4)} MeV \xD7 ${It(Me.MeV_to_J.value,4)} J/MeV \xD7 ${It(Me.avogadro.value,4)} /mol \xF7 1000 J/kJ = ${It(r,4)} kJ/mol</p>
    <p class="note">${s<0?q.equation_energy.absorb+" "+q.cards.endothermic:q.equation_energy.release} ${oe(n.q_note)}</p>
  </div>`}function Oy(n){return ha[n.s==="n"?"n":`${n.s}-${n.A}`].mass_u}function xp(n,e,t,i){let s=Yt[n.id],r=sn("div","item-body"),a=s.note?`<p class="note">${oe(s.note)}</p>`:"";return s.blank?e==="elements"?By(s,r,t,i,a):ky(s,r,t,i,a,e):(r.innerHTML=`${e==="elements"?`<p class="words">${xi(fa(s.lhs,"lhs"))} make ${fa(s.rhs,"rhs")}.</p>`:""}${va(s,null)}<div class="check">${_p(s,null,null)}</div><p class="note">${q.cards.net}</p>${a}${e==="genchem"?yp(s):""}`,t.done||(t.done=!0,i(t)),r)}function Tu(){let n=sn("p","feedback");return n.setAttribute("aria-live","polite"),n}function Fl(n){return n.done?"":n.tries?Ue(q.tries.tries_left,{n:n.tries}):""}function ky(n,e,t,i,s,r){let a=n.blank,l=vp(n,a),o=`blank-${n.id}`,c=a.hide==="A"?l.A:a.hide==="Z"?l.Z:l.s;e.innerHTML=`<p class="prompt" id="${o}-prompt">${q.nuclear["prompt_"+a.hide]}</p>${va(n,a,o)}`;let h=sn("div","check");h.setAttribute("aria-live","off");let d=sn("div","answer-row"),u=sn("button","btn primary","Check");u.type="button",d.appendChild(u);let p=sn("span","tries muted small");d.appendChild(p);let _=Tu();e.append(d,h,_);let b=sn("div","worked");e.appendChild(b),s&&e.insertAdjacentHTML("beforeend",s);let m=sn("div");e.appendChild(m);let f=e.querySelector("input");f.setAttribute("aria-describedby",`${o}-prompt`);let E=()=>{let S=f.value.trim().replace("\u2212","-");return/^[+-]?\d+$/.test(S)?parseInt(S,10):null},C=()=>{let S=a.hide==="symbol"?null:E();h.innerHTML=_p(n,a,S)},v=()=>{let S=n[a.side],g=R=>S.reduce((P,I,k)=>P+(k===a.index?0:(R==="A"?sr(I):rr(I))*I.n),0),w=yu(a.side==="rhs"?n.lhs:n.rhs);return a.hide==="A"?Ue(q.nuclear.worked_A,{left:w.a,others:g("A"),answer:l.A}):a.hide==="Z"?Ue(q.nuclear.worked_Z,{left:Xt(w.z),others:Xt(g("Z")),answer:l.Z}):Ue(q.nuclear.worked_symbol,{answer_z:l.Z,name:Cn(l.s),answer:l.s})},x=S=>{t.done=!0,t.revealed=S,f.value=String(c),f.readOnly=!0,u.disabled=!0,C(),b.innerHTML=`<p class="live">${v()}</p>`,_.innerHTML=S?`<b class="no">${q.tries.revealed}</b>`:`<b class="ok">${q.tries.right}</b>`,r==="genchem"&&(m.innerHTML=yp(n)),p.textContent="",i(t)},M=()=>{if(t.done)return;let S;if(a.hide==="symbol"){let g=f.value.trim();if(!g){_.textContent=q.tries.empty;return}if(S=g.charAt(0).toUpperCase()+g.slice(1).toLowerCase(),S===c)return x(!1);t.tries++;let w=$t[S];_.textContent=(w?Ue(q.nuclear.wrong_symbol,{guess:S,name:w.name,z:w.Z,needed:l.Z}):Ue(q.nuclear.unknown_symbol,{guess:g}))+" "+q.tries.try_again}else{if(S=E(),f.value.trim()===""){_.textContent=q.tries.empty;return}if(S===null){_.textContent=q.tries.whole_number;return}if(S===c)return x(!1);t.tries++;let g=a.hide,w=yu(a.side==="rhs"?n.lhs:n.rhs),R=n[a.side].reduce((I,k,L)=>I+(L===a.index?S*k.n:(g==="A"?sr(k):rr(k))*k.n),0),P={guess:Xt(S),left:Xt(g==="A"?w.a:w.z),right:Xt(R)};a.side==="lhs"&&([P.left,P.right]=[P.right,P.left]),_.textContent=Ue(q.nuclear["wrong_"+g],P)+" "+q.tries.try_again}if(t.tries>=_a)return x(!0);p.textContent=Fl(t),i(t),f.select()};return u.addEventListener("click",M),f.addEventListener("keydown",S=>{S.key==="Enter"&&(S.preventDefault(),M())}),f.addEventListener("input",C),C(),p.textContent=Fl(t),t.done&&x(t.revealed),e}function By(n,e,t,i,s){let r=n.blank,a=vp(n,r),l=P=>P.filter(I=>"s"in I),o=P=>l(P).map(I=>({n:I.n,z:I.Z,nn:I.A-I.Z})),c=(P,I)=>{let k=P.map(B=>B.n>1?`${B.n} \xD7 ${B[I]}`:`${B[I]}`),L=P.reduce((B,j)=>B+j.n*j[I],0);return`${k.join(" + ")} = ${L}`},h=o(n.lhs),{ask:d,nuclide:u,answer:p,prompt:_}=Ul(n.id,"elements"),b=`count-${n.id}`;e.innerHTML=`<p class="words">${xi(fa(n.lhs,"lhs"))} make ${fa(n.rhs,"rhs")}.</p>
    <div class="counts"><div class="count-head">${q.elements.before}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(h,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(h,"nn")} neutrons</span></div></div>
    <p class="prompt"><label for="${b}">${_}</label></p>`;let m=sn("div","answer-row");m.innerHTML=`<input class="blank num wide" id="${b}" inputmode="numeric" autocomplete="off"><span class="unit">${d==="neutrons"?"neutrons":"protons"}</span>`;let f=sn("button","btn primary","Check");f.type="button",m.appendChild(f);let E=sn("span","tries muted small");m.appendChild(E);let C=Tu(),v=sn("div","worked");e.append(m,C,v),s&&e.insertAdjacentHTML("beforeend",s);let x=m.querySelector("input"),M=()=>{let P=[];for(let I of n.rhs)I.p==="positron"&&P.push(q.conversions.positron);for(let I of n.rhs)I.p==="electron"&&P.push(q.conversions.electron_emitted);for(let I of n.lhs)I.p==="electron"&&P.push(q.conversions.electron_captured);return[...new Set(P)].join(" ")},S=()=>{if(d==="free")return q.elements.worked_free_neutron;if(d==="neutrons")return Ue(q.elements.worked_neutrons,{nuclide:xi(u),a:a.A,z:a.Z,answer:p});let P=h.reduce((k,L)=>k+L.n*L.z,0),I=n.rhs.reduce((k,L,B)=>k+(B===r.index||!("s"in L)?0:L.n*L.Z),0);return Ue(q.elements.worked_protons,{left:P,others:I,conversion:M(),answer:p,name:Cn(a.s)})},g=()=>{let P=o(n.rhs);return`<div class="counts"><div class="count-head">${q.elements.after}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(P,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(P,"nn")} neutrons</span></div></div>${va(n,null)}`},w=P=>{t.done=!0,t.revealed=P,x.value=String(p),x.readOnly=!0,f.disabled=!0;let I=d==="free"?q.elements.right_free_neutron:d==="neutrons"?Ue(q.elements.right_neutrons,{a:a.A,z:a.Z,answer:p}):Ue(q.elements.right_protons,{answer:p,name:Cn(a.s)});C.innerHTML=P?`<b class="no">${q.tries.revealed}</b>`:`<b class="ok">${I}</b>`,v.innerHTML=`${P?`<p class="live">${S()}</p>`:""}${g()}`,E.textContent="",i(t)},R=()=>{if(t.done)return;let P=x.value.trim();if(!P){C.textContent=q.tries.empty;return}if(!/^\d+$/.test(P)){C.textContent=q.tries.whole_number;return}if(parseInt(P,10)===p)return w(!1);t.tries++;let k=d==="neutrons"?q.elements.hint_neutrons:Ue(q.elements.hint_protons,{conversion:M()});if(C.textContent=`${q.tries.try_again} ${d==="free"?"":k}`.trim(),t.tries>=_a)return w(!0);E.textContent=Fl(t),i(t),x.select()};return f.addEventListener("click",R),x.addEventListener("keydown",P=>{P.key==="Enter"&&(P.preventDefault(),R())}),E.textContent=Fl(t),t.done&&w(t.revealed),e}function Eu({prompt:n,options:e,why:t,wrong:i},s,r){let a=sn("div","item-body"),l=`q-${Math.random().toString(36).slice(2,8)}`;a.innerHTML=`<p class="prompt" id="${l}">${n}</p>`;let o=sn("div","options");o.setAttribute("role","group"),o.setAttribute("aria-labelledby",l);let c=Tu(),h=sn("p","tries muted small");s.order=s.order||e.map((p,_)=>_).sort(()=>Math.random()-.5);let d=s.order.map(p=>{let _=e[p],b=sn("button","opt",_.html);return b.type="button",b.setAttribute("aria-pressed","false"),b._right=!!_.right,b.addEventListener("click",()=>{if(!s.done){if(_.right)return u(!1,b);if(s.tries++,b.disabled=!0,b.dataset.state="wrong",b.setAttribute("aria-pressed","true"),s.wrongs=[...s.wrongs||[],p],c.innerHTML=`<b class="no">${typeof i=="function"?i(_):i}</b> ${q.tries.try_again}`,s.tries>=_a)return u(!0);h.textContent=Ue(q.tries.tries_left,{n:s.tries}),r(s)}}),o.appendChild(b),{btn:b,o:_,i:p}});function u(p,_){s.done=!0,s.revealed=p;for(let b of d)b.btn.disabled=!0,b.o.right&&(b.btn.dataset.state="right",b.btn.setAttribute("aria-pressed",_?"true":"false"));c.innerHTML=`${p?`<b class="no">${q.tries.revealed}</b>`:`<b class="ok">${q.tries.right}</b>`} ${t}`,h.textContent="",r(s)}if(a.append(o,c,h),s.wrongs)for(let p of d)s.wrongs.includes(p.i)&&(p.btn.disabled=!0,p.btn.dataset.state="wrong");return s.done?u(s.revealed,null):s.tries&&(h.textContent=Ue(q.tries.tries_left,{n:s.tries})),a}var or={bigbang:{letter:"B",color:"#74a3e8",pattern:"none"},cosmicray:{letter:"R",color:"#c9a227",pattern:"dots"},lowmass:{letter:"L",color:"#e48d55",pattern:"diag"},massive:{letter:"M",color:"#e8879d",pattern:"cross"},whitedwarf:{letter:"W",color:"#8fc9e8",pattern:"vert"},merger:{letter:"N",color:"#b19ae6",pattern:"rdiag"},none:{letter:"X",color:"#9ea7ae",pattern:"horiz"}};function bp(n){return n===1?[1,1]:n===2?[1,18]:n<=10?[2,n<=4?n-2:n+8]:n<=18?[3,n<=12?n-10:n]:n<=36?[4,n-18]:n<=54?[5,n-36]:n<=86?n>=57&&n<=71?[9,n-54]:[6,n<57?n-54:n-68]:n>=89&&n<=103?[10,n-86]:[7,n<89?n-86:n-100]}function Mp(n,{onSelect:e}={}){let t=ii.has(Tt._about.status);n.innerHTML=`
    <div class="pt-head">
      <button type="button" class="btn toggle" id="pt-origin" aria-pressed="false">Color by origin</button>
      ${t?`<span class="badge draft" id="pt-draft" title="${oe(Tt._about.source)}">Draft data</span>`:""}
      <span class="muted small pt-key">Number in each cell: atomic number. <span class="mk-made" aria-hidden="true"></span> made by this star \xB7 <span class="mk-rel" aria-hidden="true"></span> released when it dies</span>
    </div>
    <div class="pt-legend" id="pt-legend" hidden></div>
    <div class="pt-scroll"><div class="pt-grid" id="pt-grid" role="group" aria-label="Periodic table. Use the arrow keys to move between elements."></div></div>
    <div class="pt-card" id="pt-card"></div>`;let i=n.querySelector("#pt-grid"),s=n.querySelector("#pt-card"),r=n.querySelector("#pt-legend"),a=n.querySelector("#pt-origin"),l=new Map;for(let x of ds){let[M,S]=bp(x.Z),g=document.createElement("button");g.type="button",g.className="pt-el",g.dataset.z=x.Z,g.style.gridRow=String(M),g.style.gridColumn=String(S);let w=ps[x.Z].sources[0];g.dataset.origin=w,g.innerHTML=`<span class="z">${x.Z}</span><span class="sym">${x.symbol}</span><span class="code" aria-hidden="true">${ps[x.Z].sources.map(R=>or[R].letter).join("")}</span>`,g.tabIndex=x.Z===1?0:-1,g.addEventListener("click",()=>v(x.Z,!0)),i.appendChild(g),l.set(x.Z,g)}for(let[x,M]of[[6,"57\u201371"],[7,"89\u2013103"]]){let S=document.createElement("span");S.className="pt-gap",S.style.gridRow=String(x),S.style.gridColumn="3",S.textContent=M,S.setAttribute("aria-hidden","true"),i.appendChild(S)}r.innerHTML=Object.entries(Tt.categories).map(([x,M])=>`<span class="lg"><i class="sw" data-origin="${x}" aria-hidden="true"></i><b>${or[x].letter}</b> ${oe(M)}</span>`).join("")+`<span class="muted small">Letters in a cell: all sources, main source first. Fill: main source.${t?" Draft data: written from memory of the published chart, not yet checked.":""}</span>`;let o=new Map(ds.map(x=>[x.Z,bp(x.Z)]));function c(x,M,S,g){let w=null,R=1e9;for(let[P,[I,k]]of o){if(S&&Math.sign(I-x)!==S||g&&(I!==x||Math.sign(k-M)!==g))continue;let L=S?Math.abs(I-x)*100+Math.abs(k-M):Math.abs(k-M);L<R&&(R=L,w=P)}return w}i.addEventListener("keydown",x=>{let M=Number(x.target.dataset&&x.target.dataset.z);if(!M)return;let[S,g]=o.get(M),w=null;x.key==="ArrowRight"?w=c(S,g,0,1)||(M<118?M+1:null):x.key==="ArrowLeft"?w=c(S,g,0,-1)||(M>1?M-1:null):x.key==="ArrowDown"?w=c(S,g,1,0):x.key==="ArrowUp"?w=c(S,g,-1,0):x.key==="Home"?w=1:x.key==="End"&&(w=118),w&&(x.preventDefault(),h(w))});function h(x){for(let S of l.values())S.tabIndex=-1;let M=l.get(x);M.tabIndex=0,M.focus()}let d=new Map,u=new Set,p=new Set,_=!1,b=null;a.addEventListener("click",()=>m(!_));function m(x){_=x,a.setAttribute("aria-pressed",String(x)),n.classList.toggle("by-origin",x),r.hidden=!x}function f(x){let M=d.get(x.symbol),S=ps[x.Z].sources.map(w=>Tt.categories[w]).join("; "),g=M?Ue(q.periodic.made_at,{stage:M}):u.has(x.symbol)?q.periodic.released_at_end:q.periodic.not_made;return`${x.name}, ${x.symbol}, atomic number ${x.Z}. ${g} Origin: ${S}.`}function E(){for(let x of ds){let M=l.get(x.Z);M.classList.toggle("made",d.has(x.symbol)),M.classList.toggle("released",!d.has(x.symbol)&&u.has(x.symbol)),M.setAttribute("aria-label",f(x))}b&&C(b)}function C(x){let M=ds[x-1],S=ps[x],g=d.get(M.symbol),w=g?Ue(q.periodic.made_at,{stage:g}):u.has(M.symbol)?q.periodic.released_at_end:q.periodic.not_made,R=t&&Yi()?` <span class="rv">${oe(Tt._about.status)}: ${oe(Tt._about.source)}</span>`:"";s.innerHTML=`<div class="pt-card-in">
      <div class="big-sym"><span class="z">${M.Z}</span>${M.symbol}</div>
      <div><h3>${oe(M.name)}</h3>
      <p>Atomic number ${M.Z}: ${M.Z} ${M.Z===1?"proton":"protons"} in each nucleus.</p>
      <p>${w}${p.has(M.symbol)?" "+q.periodic.fuel_note:""}</p>
      <p>Cosmic origin, main source first${t?' <span class="badge draft">Draft data</span>':""}:</p>
      <ul class="origin-list">${S.sources.map(P=>`<li><i class="sw" data-origin="${P}" aria-hidden="true"></i><b>${or[P].letter}</b> ${oe(Tt.categories[P])}</li>`).join("")}</ul>${R}</div></div>`}function v(x,M){b=x;for(let S of l.values())S.classList.toggle("selected",Number(S.dataset.z)===x);C(x),e&&e(x,M)}return{set(x,M,S){d=x,u=M,p=S||new Set,E()},select:v,setOrigin:m,get originOn(){return _},bySymbol:x=>$t[x]}}var Sp="http://www.w3.org/2000/svg",Jt=(n,e={},t)=>{let i=document.createElementNS(Sp,n);for(let s in e)i.setAttribute(s,e[s]);return t&&t.appendChild(i),i},si=(n,e,t,i,s={})=>{let r=Jt("text",{x:e,y:t,...s},n);return r.textContent=i,r},xt={grid:"#2A323A",axis:"#8B949C",ink:"#ECE8DF",ink2:"#A7AFB6",curve:"#E3A535",curve2:"#6FA8E8",surface:"#12161A",neg:"#E0816A"};function zy(n){let e=Math.LN2/Me.ni56_half_life.value,t=Math.LN2/Me.co56_half_life.value,i=Yt.d1.q_MeV,s=Yt.d2.q_MeV,r=Math.exp(-e*n),a=e/(t-e)*(Math.exp(-e*n)-Math.exp(-t*n));return(e*r*i+t*a*s)/(e*i)}function Au(n){let o=Ue(q.lightcurve.description,{days:"400 days"}),c=Jt("svg",{viewBox:"0 0 380 210",role:"img","aria-label":o},n),h=-3,d=0,u=m=>52+m/400*314,p=m=>14+(d-Math.log10(Math.max(m,1e-6)))/(d-h)*156;for(let m=h;m<=d;m++)Jt("line",{x1:52,x2:366,y1:p(10**m),y2:p(10**m),stroke:xt.grid},c),si(c,46,p(10**m)+4,m===0?"1":`10${Ll(m)}`,{"text-anchor":"end","font-size":12,fill:xt.axis});for(let m=0;m<=400;m+=100)Jt("line",{x1:u(m),x2:u(m),y1:p(10**h),y2:p(10**h)+4,stroke:xt.axis},c),si(c,u(m),188,`${m}`,{"text-anchor":"middle","font-size":12,fill:xt.axis});si(c,418/2,204,q.lightcurve.x,{"text-anchor":"middle","font-size":12,fill:xt.ink2});let _="";for(let m=0;m<=200;m++){let f=m/200*400;_+=`${m?"L":"M"}${u(f).toFixed(1)} ${p(zy(f)).toFixed(1)}`}Jt("path",{d:_,fill:"none",stroke:xt.curve,"stroke-width":2.2},c);for(let[m,f]of[["ni56_half_life","Ni-56"],["co56_half_life","Co-56"]]){let E=Me[m].value,C=u(E);Jt("line",{x1:C,x2:C,y1:14,y2:p(10**h),stroke:xt.curve2,"stroke-dasharray":"3 3"},c),si(c,C+4,26+(f==="Co-56"?14:0),`${f} half-life, ${$e(E)} ${Me[m].unit}`,{"font-size":11,fill:xt.curve2})}let b=document.createElement("p");return b.className="muted small",b.textContent=`${q.lightcurve.y}. ${o}`,n.appendChild(b),c}function Cu(n){let e={w:372,h:200,l:36,r:14,t:16,b:40,xMax:200},t=Math.log10(e.xMax),i=m=>m<=1?0:Math.sqrt(1-1/m),s=m=>e.l+Math.log10(Math.max(1,Math.min(e.xMax,m)))/t*(e.w-e.l-e.r),r=m=>e.t+(1-m)*(e.h-e.t-e.b),a=m=>Math.pow(10,Math.min(1,Math.max(0,(m-e.l)/(e.w-e.l-e.r)))*t),l=Jt("svg",{viewBox:`0 0 ${e.w} ${e.h}`,role:"slider",tabindex:"0","aria-label":`${q.clockplot.description} Use the left and right arrow keys to read values.`,"aria-valuemin":1,"aria-valuemax":e.xMax,"aria-orientation":"horizontal"},n);for(let m of[0,.5,1])Jt("line",{x1:e.l,x2:e.w-e.r,y1:r(m),y2:r(m),stroke:xt.grid},l),si(l,e.l-8,r(m)+4,m===.5?"0.5":String(m),{"text-anchor":"end","font-size":12,fill:xt.axis});for(let m of[1,2,5,10,20,50,100,200])Jt("line",{x1:s(m),x2:s(m),y1:r(0),y2:r(0)+4,stroke:xt.axis},l),si(l,s(m),e.h-e.b+18,String(m),{"text-anchor":"middle","font-size":12,fill:xt.axis});si(l,(e.l+e.w-e.r)/2,e.h-6,q.clockplot.x,{"text-anchor":"middle","font-size":12,fill:xt.ink2});let o="";for(let m=0;m<=140;m++){let f=m/140,E=Math.pow(10,t*f*f);o+=`${m?"L":"M"}${s(E).toFixed(2)} ${r(i(E)).toFixed(2)}`}Jt("path",{d:o,fill:"none",stroke:xt.curve,"stroke-width":2,"stroke-linejoin":"round"},l);let c=Jt("g",{visibility:"hidden"},l),h=Jt("line",{y1:e.t,y2:r(0),stroke:"#5B6672"},c),d=Jt("circle",{r:4,fill:xt.ink,stroke:xt.surface,"stroke-width":2},c),u=document.createElement("p");u.className="live",u.textContent=`${q.clockplot.y}: move over the plot, or focus it and use the arrow keys.`,n.appendChild(u);let p=10;function _(m){p=Math.min(e.xMax,Math.max(1,m));let f=i(p),E=s(p);c.setAttribute("visibility","visible"),h.setAttribute("x1",E),h.setAttribute("x2",E),d.setAttribute("cx",E),d.setAttribute("cy",r(f)),u.textContent=`At ${$e(p,3)} horizon radii: a clock runs at ${f.toFixed(3)} seconds per second of a distant clock (\u221A(1 \u2212 1/${$e(p,3)}) = ${f.toFixed(3)}).`,l.setAttribute("aria-valuenow",$e(p,3)),l.setAttribute("aria-valuetext",`${$e(p,3)} horizon radii: a clock runs at ${f.toFixed(3)} seconds per second of a distant clock`)}let b=m=>{let f=l.getBoundingClientRect();return a((m.clientX-f.left)/f.width*e.w)};return l.addEventListener("pointermove",m=>_(b(m))),l.addEventListener("focus",()=>_(p)),l.addEventListener("keydown",m=>{let f=m.shiftKey?.1:.02;m.key==="ArrowLeft"&&(_(Math.pow(10,Math.log10(p)-f)),m.preventDefault()),m.key==="ArrowRight"&&(_(Math.pow(10,Math.log10(p)+f)),m.preventDefault())}),l}function wp(n,e){let t=[];for(let v of e.stages)for(let x of v.reactions)Yt[x].kind!=="net"&&t.push({st:v,r:Yt[x]});let i=380,s=220,r=44,a=8,l=12,o=46,c=Math.max(...t.map(v=>v.r.q_MeV)),h=Math.min(0,...t.map(v=>v.r.q_MeV)),d=Math.ceil(c/2)*2,u=Math.floor(h/2)*2,p=v=>l+(d-v)/(d-u)*(s-l-o),_=(i-r-a)/t.length,b=t.filter(v=>v.r.q_MeV<0).map(v=>v.r.id).join(", "),m=`Bar chart of ${t.length} reaction energies in MeV, by stage. Most are positive (energy released); ${b?`these absorb energy: ${b}`:"none absorb energy"}.`,f=Jt("svg",{viewBox:`0 0 ${i} ${s}`,role:"img","aria-label":m},n);for(let v=u;v<=d;v+=2)Jt("line",{x1:r,x2:i-a,y1:p(v),y2:p(v),stroke:v===0?xt.axis:xt.grid},f),si(f,r-6,p(v)+4,`${Xt(v)}`,{"text-anchor":"end","font-size":11,fill:xt.axis});si(f,10,l+(s-l-o)/2,"MeV",{"font-size":11,fill:xt.ink2,transform:`rotate(-90 10 ${l+(s-l-o)/2})`,"text-anchor":"middle"});let E=null;t.forEach((v,x)=>{let M=v.r.q_MeV,S=r+x*_;Jt("rect",{x:S+1,width:Math.max(1,_-2),y:Math.min(p(M),p(0)),height:Math.abs(p(M)-p(0)),fill:M<0?xt.neg:xt.curve},f).appendChild(Object.assign(document.createElementNS(Sp,"title"),{textContent:`${v.r.id}: ${$e(M,4)} MeV`})),v.st!==E&&(E=v.st,Jt("line",{x1:S,x2:S,y1:p(u),y2:s-o+6,stroke:xt.grid},f),si(f,S+2,s-o+18,q.stages[v.st.id].short,{"font-size":10.5,fill:xt.ink2}))});let C=document.createElement("p");return C.className="muted small",C.textContent=m,n.appendChild(C),f}var ri=n=>document.getElementById(n),Vy=n=>n.map(e=>Cn(e)),Tp=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`;function Ep(n,e){let t=new Map;n.beats.forEach((r,a)=>{if(!(r.kind!=="stage"||a>e))for(let l of r.stage.products)t.has(l)||t.set(l,q.stages[r.stage.id].name.toLowerCase())});let i=n.beats.findIndex(r=>r.kind==="nebula"||r.kind==="supernova"),s=new Set;if(e>=i)for(let r of Tt.elements)r.sources.includes(n.star.origin_category)&&!t.has(r.symbol)&&s.add(r.symbol);return{made:t,released:s,fuel:new Set([n.star.stages[0].fuel])}}function Ap({mode:n,onGoto:e,onChange:t,reachedEnd:i=()=>!1}){let s=document.querySelector(".panel"),r=["star","eq","table"].concat(n==="genchem"?["energy","light"]:[]);for(let N of["energy","light"]){let F=ri("tab-"+N);F&&(F.hidden=!r.includes(N))}let a="star",l=!1;function o(N,F=!1){a=N;for(let W of r){let H=W===N,ie=ri("tab-"+W);ie.setAttribute("aria-selected",H?"true":"false"),ie.tabIndex=H?0:-1,ri("panel-"+W).hidden=!H,H&&F&&ie.focus()}}r.forEach((N,F)=>{let W=ri("tab-"+N);W.addEventListener("click",()=>{l=!0,o(N)}),W.addEventListener("keydown",H=>{H.key==="ArrowRight"&&(l=!0,o(r[(F+1)%r.length],!0),H.preventDefault()),H.key==="ArrowLeft"&&(l=!0,o(r[(F+r.length-1)%r.length],!0),H.preventDefault())})}),o("star");let c=Mp(ri("panel-table")),h=null,d=null,u=null,p=-1,_=null,b=()=>h.state,m=N=>{let F=h.state.get(N.key);return F||(F={tries:0,done:!1,revealed:!1},h.state.set(N.key,F)),F},f=ri("eq-now"),E=ri("eq-list");function C(N){let F=N.beat,W=F.items.indexOf(N)+1,H=F.items.length,ie=`${F.name} \xB7 ${W} of ${H}`;return N.kind==="reaction"?{where:ie,title:Yt[N.id].label}:N.kind==="card"?{where:ie,title:N.id==="summary"?q.endings.summary.name:q.cards[N.id].title}:N.kind==="halflife"?{where:ie,title:"Half-life"}:{where:ie,title:"Where it came from"}}function v(N,F){u=N;let W=m(N),H=document.createElement("div");H.className="card"+(F?" focus":""),H.dataset.key=N.key;let{where:ie,title:le}=C(N);H.innerHTML=`<div class="card-where muted small">${oe(ie)}</div><h3 class="card-label">${oe(le)}</h3>`;let Ae=document.createElement("div");Ae.className="after-actions";let Ee=()=>{if(Ae.replaceChildren(),!N.needs||!W.done||!i()||N.beat===h.beats[h.beats.length-1])return;let te=S().filter(Se=>Se.needs&&Se!==N&&!(h.state.get(Se.key)||{}).done),me=te[0]||h.beats[h.beats.length-1].items[0],Oe=document.createElement("button");Oe.type="button",Oe.className="btn small-btn",Oe.textContent=te.length?`Next open item (${te.length} left): ${C(me).where}: ${C(me).title}`:"All done: back to the summary",Oe.addEventListener("click",()=>{e&&e(me)}),Ae.appendChild(Oe)},Ge=()=>{M(),Ee(),t&&t(N,W)},G;N.kind==="reaction"?G=xp(N,n,W,Ge):N.kind==="card"?G=g(N,W,Ge):N.kind==="halflife"?G=R(N,W,Ge):G=P(N,W,Ge),H.appendChild(G),H.appendChild(Ae),Ee(),f.replaceChildren(H),M()}function x(N){if(!N){u&&u.beat!==d.current&&(u=null,f.innerHTML=`<p class="muted">${oe(q.cards.no_item)}</p>`);return}if(N===u){let W=f.firstElementChild;W&&W.classList.toggle("focus",!0);return}let F=f.firstElementChild;if(F&&u&&F.contains(document.activeElement)&&!m(u).done){_=N;return}_=null,v(N,!0),l||o("eq")}document.addEventListener("focusout",()=>setTimeout(()=>{if(_&&!f.contains(document.activeElement)){let N=_;_=null,v(N,N===d.item)}},0));function M(){if(!h)return;let N=[];for(let F of h.beats){if(!F.items.length)continue;let W=F.items.map(H=>{let ie=h.state.get(H.key),le=ie&&ie.done,Ae=H.needs?le?ie.revealed?"shown":"done":"to do":le?"read":"not yet",{title:Ee}=C(H);return`<li><button type="button" class="itembtn${H===u?" current":""}" data-key="${H.key}"><span class="st st-${Ae.replace(" ","")}">${Ae}<span class="sr-only">:</span></span>${oe(Ee)}</button></li>`}).join("");N.push(`<li class="grp"><span class="grp-name">${oe(F.name)}</span><ul>${W}</ul></li>`)}E.innerHTML=`<ul class="itemlist">${N.join("")}</ul>`}E.addEventListener("click",N=>{let F=N.target.closest(".itembtn");if(!F)return;let W=S().find(H=>H.key===F.dataset.key);W&&e&&e(W)});let S=()=>h.beats.flatMap(N=>N.items);function g(N,F,W){let H=document.createElement("div");H.className="item-body";let ie=q.cards[N.id],le=h.star;if(N.id==="summary")H.innerHTML=I(),k(H);else{if(H.innerHTML=`<p>${Ue(ie.text,{},{html:!0})}</p>`,N.id==="pressure"&&H.insertAdjacentHTML("beforeend",`<div class="formula">${Rn("ideal_gas")}</div><p class="note">${Ue(ie.after,{},{html:!0})}</p>`),N.id==="pauli"&&H.insertAdjacentHTML("beforeend",`<p class="note">${Ue(ie.after,{},{html:!0})}</p><p class="live">Limit: ${pt(Me.chandrasekhar_limit)}. This white dwarf: ${pt(le.ending.remnant_mass)}.</p>`),N.id==="iron_limit"&&n==="genchem"){let Ae=document.createElement("div");Ae.className="chart",Ae.innerHTML=`<h4 class="card-label">${oe(q.cards.iron_chart.title)}</h4><p class="note">${oe(q.cards.iron_chart.text)}</p>`,wp(Ae,le),H.appendChild(Ae)}if(N.id==="lightcurve"){let Ae=document.createElement("div");Ae.className="chart",Au(Ae),H.appendChild(Ae)}if(N.id==="horizon"&&H.insertAdjacentHTML("beforeend",w()),N.id==="neutronstar"&&H.insertAdjacentHTML("beforeend",`<p class="live">Mass: ${pt(le.ending.remnant_mass)}. Radius: about ${pt(Me.neutron_star_radius)}.</p>`),N.id==="clock"){H.insertAdjacentHTML("beforeend",`<div class="formula">${Rn("clock")}</div>`);let Ae=document.createElement("div");Ae.className="chart plot",Cu(Ae),H.appendChild(Ae)}}return(!F.done||N.id==="summary")&&(F.done=!0,setTimeout(W,0)),H}function w(){let N=h.star,F=N.ending.remnant_mass,W=Ji(N),H=Me.gravitational_constant,ie=Me.speed_of_light,le=Me.solar_mass;return`<div class="formula">${Rn("horizon")}</div>
      <p class="live">M = ${pt(F)} \xD7 ${It(le.value,6)} kg = ${It(F.value*le.value,4)} kg<br>
      r<sub>s</sub> = 2 \xD7 ${It(H.value,5)} m<sup>3</sup> kg<sup>\u22121</sup> s<sup>\u22122</sup> \xD7 ${It(F.value*le.value,4)} kg \xF7 (${$e(ie.value,9)} m/s)<sup>2</sup> = ${$e(W*1e3,4)} m = ${$e(W,3)} km</p>
      <p class="note">Check: ${pt(Me.horizon_radius_per_solar_mass)} \xD7 ${$e(F.value)} = ${$e(Me.horizon_radius_per_solar_mass.value*F.value,3)} km.</p>`}function R(N,F,W){let H=mp(N.id),ie=H.options.map(Ae=>({html:oe(Ae.text),right:Ae.right})),le=Eu({prompt:oe(H.prompt),options:ie,why:H.why,wrong:"Not quite."},F,W);return le.insertAdjacentHTML("afterbegin",`<div class="formula">${Rn("halflife")}</div>`),le}function P(N,F,W){let H=gp(N.id),ie=H.options.map(Ee=>({html:`<i class="sw" data-origin="${Ee.key}" aria-hidden="true"></i><b>${or[Ee.key].letter}</b> ${oe(Ee.name)}`,right:Ee.right})),le=ii.has(Tt._about.status)?' <span class="badge draft">Draft data</span>':"";return Eu({prompt:oe(H.prompt)+le,options:ie,why:H.right,wrong:H.wrong},F,W)}function I(){let{made:N,released:F}=Ep(h,h.beats.length),W=[...N.keys()],H=[...F],ie=new Map;for(let G of Tt.elements){if(N.has(G.symbol)||F.has(G.symbol)||G.sources.length===1&&G.sources[0]==="none")continue;let te=G.sources[0];ie.has(te)||ie.set(te,[]),ie.get(te).push(G.symbol)}let le=G=>`<span class="chip-el" title="${oe($t[G].name)}">${G}</span>`,Ae=ii.has(Tt._about.status)?' <span class="badge draft">Draft data</span>':"",Ee=S().filter(G=>G.needs&&!(h.state.get(G.key)||{}).done),Ge=Ee.length?`<div class="open"><p><b>${Ee.length} ${Ee.length===1?"item is":"items are"} still open.</b> Finish ${Ee.length===1?"it":"them"} to complete this star:</p><ul>${Ee.slice(0,5).map(G=>`<li><button type="button" class="btn small-btn" data-goto="${G.key}">${oe(C(G).where)}: ${oe(C(G).title)}</button></li>`).join("")}</ul>${Ee.length>5?`<p class="small muted">and ${Ee.length-5} more, listed under \u201CEverything in this run\u201D.</p>`:""}</div>`:"";return`<p>${oe(q.summary.made)}</p><p class="chips">${W.map(le).join("")}</p>
      <p class="muted small">${oe(Tp(Vy(W)))}.</p>
      <p>${Ue(q.summary.released,{category:oe(Tt.categories[h.star.origin_category])})}${Ae}</p><p class="chips">${H.map(le).join("")}</p>
      <p>${oe(q.summary.cannot)}${Ae}</p>
      ${[...ie.entries()].map(([G,te])=>`<div class="grp-cannot"><span class="lg"><i class="sw" data-origin="${G}" aria-hidden="true"></i><b>${or[G].letter}</b> ${oe(Tt.categories[G])}</span><p class="chips">${te.map(le).join("")}</p></div>`).join("")}
      <p class="muted small">${oe(q.summary.none_category)}</p>
      ${Ge}<div id="finish-note"></div>`}function k(N){N.addEventListener("click",F=>{let W=F.target.closest("[data-goto]");if(!W)return;let H=S().find(ie=>ie.key===W.dataset.goto);H&&e&&e(H)})}function L(N){let F=h.star,W=ri("star-info"),H=`${oe(F.label)}: ${oe(F.like)}`;if(N.kind==="stage"){let ie=N.stage,le=$t[ie.fuel],Ae=Me.keV_to_K.value,Ee=ie.core_temperature.value/Ae,Ge=ie.radius.value*Me.solar_radius.value;W.innerHTML=`<div class="card focus-able" data-focus="stage">
        <div class="card-where muted small">${H}</div>
        <h3 class="card-label">${oe(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Fuel</span><span class="num">${oe(le.name)} (${le.symbol})</span></div>
          <div class="row"><span class="name">Products</span><span class="num">${oe(Tp(ie.products.map(G=>$t[G].name)))}</span></div>
          <div class="row"><span class="name">Core temperature</span><span class="num">${pt(ie.core_temperature)}</span></div>
          <div class="row"><span class="name">Time spent in this stage</span><span class="num">${pt(ie.duration)}</span></div>
          <div class="row"><span class="name">Radius of the star</span><span class="num">${pt(ie.radius)}</span></div>
          <div class="row"><span class="name">Surface temperature</span><span class="num">${pt(ie.surface_temperature)}</span></div>
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        <p class="live">Radius: ${$e(ie.radius.value)} \xD7 ${pt(Me.solar_radius)} = ${$e(Ge,4)} km</p>
        ${n==="genchem"?`<p class="live">Core temperature as an energy: ${$e(ie.core_temperature.value,3)} K \xF7 ${pt(Me.keV_to_K)} = ${$e(Ee,3)} keV</p>`:""}
        <p class="note">${oe(q.stages[ie.id].remark)}${ie.note?" "+oe(ie.note):""}</p>
      </div>`}else{let ie=F.ending,le="";if(["whitedwarf","beyond","summary","nebula"].includes(N.kind)&&ie.remnant==="white dwarf"&&(le=`<div class="row"><span class="name">Radius</span><span class="num">${pt(fs(F))}</span></div><div class="row"><span class="name">Earth's radius, for size</span><span class="num">${pt(Me.earth_radius)}</span></div>`),ie.remnant==="neutron star"&&["neutronstar","beyond","summary"].includes(N.kind)&&(le=`<div class="row"><span class="name">Radius</span><span class="num">${pt(Me.neutron_star_radius)}</span></div>`),ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)&&(le=`<div class="row"><span class="name">Horizon radius</span><span class="num">${$e(Ji(F),3)} km</span></div>`),W.innerHTML=`<div class="card">
        <div class="card-where muted small">${H}</div>
        <h3 class="card-label">${oe(N.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Ending</span><span class="num">${oe(xi(ie.event))}, leaving a ${oe(ie.remnant)}${ii.has(ie.status)&&Yi()?` <span class="rv">${ie.status}: ${oe(ie.source)}</span>`:""}</span></div>
          <div class="row"><span class="name">Mass of the remnant</span><span class="num">${pt(ie.remnant_mass)}</span></div>
          ${le}
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        ${ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)?w():""}
      </div>`,ie.remnant!=="white dwarf"&&["supernova","neutronstar","blackhole","beyond","summary"].includes(N.kind)){let Ae=document.createElement("div");Ae.className="card",Ae.innerHTML=`<h3 class="card-label">${oe(q.cards.lightcurve.title)}</h3><p class="note">${Ue(q.cards.lightcurve.text,{},{html:!0})}</p>`;let Ee=document.createElement("div");Ee.className="chart",Au(Ee),Ae.appendChild(Ee),W.appendChild(Ae)}if(n==="genchem"&&ie.remnant==="black hole"&&["blackhole","beyond","summary"].includes(N.kind)){let Ae=document.createElement("div");Ae.className="card",Ae.innerHTML=`<h3 class="card-label">${oe(q.cards.clock.title)}</h3><p class="note">${oe(q.cards.clock.text)}</p><div class="formula">${Rn("clock")}</div>`;let Ee=document.createElement("div");Ee.className="chart plot",Cu(Ee),Ae.appendChild(Ee),W.appendChild(Ae)}}ri("scale-text").textContent=B}let B="\u2026";function j(N){if(N===B)return;B=N;let F=ri("scale-text");F&&(F.textContent=N)}function K(){let N=d.beat,{made:F,released:W,fuel:H}=Ep(h,N);c.set(F,W,H)}return{periodic:c,showTab:o,setScale:j,setRun(N,F){h=N,d=F,u=null,p=-1,_=null,h.state||(h.state=new Map),f.innerHTML="",M()},update(){d.beat!==p&&(p=d.beat,l=!1,L(d.current),K()),x(d.item)},beatChanged(){l=!1},currentDone(){let N=d.item;return!N||!N.needs||m(N).done},focusAnswer(){o("eq");let N=f.querySelector("input:not([readonly]), .opt:not([disabled])");N&&N.focus()},showItem(N){v(N,N===d.item),o("eq")},allDone(){return S().every(N=>!N.needs||m(N).done)},refreshSummary(){u&&u.kind==="card"&&u.id==="summary"&&v(u,!0)},get tab(){return a}}}var Hy=.1;function Cp(n,{onPick:e}){let t=null,i=[],s=[];function r(c){t=c;let d=t.beats.filter(b=>b.kind==="stage").map(b=>Math.log10(up(b.stage.duration)/Hy));n.innerHTML=`<div class="tl-row"><div class="tl-stages" role="group" aria-label="Stages, widths on a log scale of time"></div><div class="tl-ends" role="group" aria-label="The ending"></div></div>
      <div class="tl-key muted small"><span class="tl-decade" aria-hidden="true"></span><span>Stage widths are on a log scale: the bracket is a factor of 10 in time. The ending is not on the time scale.</span></div>`;let u=n.querySelector(".tl-stages"),p=n.querySelector(".tl-ends");i=[],s=[],t.beats.forEach((b,m)=>{let f=document.createElement("button");f.type="button",f.className="tl-seg"+(b.kind==="stage"?"":" end");let E=b.kind==="stage"?ms(b.stage.duration):"",C=b.kind==="stage"&&ii.has(b.stage.duration.status)&&Yi()?"\u2691 ":"";f.innerHTML=`<span class="fill" aria-hidden="true"></span><span class="t">${oe(b.short)}</span>${E?`<span class="d">${C}${oe(E)}</span>`:""}`,f.setAttribute("aria-label",`${b.name}${E?`, ${E}`:""}`),f.addEventListener("click",()=>e(m)),b.kind==="stage"?(f.style.flexGrow=String(d[b.stageIndex]),u.appendChild(f)):p.appendChild(f),i.push(f),s.push(f.querySelector(".fill"))});let _=()=>{let b=u.firstElementChild,m=n.querySelector(".tl-decade");m&&b&&b.clientWidth&&(m.style.width=`${Math.max(6,b.getBoundingClientRect().width/d[0])}px`)};requestAnimationFrame(_),n._ro||(n._ro=new ResizeObserver(()=>n._sizeKey&&n._sizeKey()),n._ro.observe(n)),n._sizeKey=_}let a=-1,l=-1;function o(c,h){c!==a&&(i.forEach((u,p)=>{u.classList.toggle("done",p<c),u.classList.toggle("current",p===c),p===c?u.setAttribute("aria-current","step"):u.removeAttribute("aria-current"),s[p].style.transform=`scaleX(${p<c?1:0})`}),a=c,l=-1);let d=Math.round(h*200)/200;d!==l&&(l=d,s[c].style.transform=`scaleX(${d})`)}return{build:r,update:o}}function Rp(n,e,t){let i=n.sampleRate,s=i*4,r=n.createBuffer(1,s,i),a=r.getChannelData(0),l=()=>(t=t*16807%2147483647)/2147483647*2-1,o=0,c=0;for(let d=0;d<s;d++){let u=l();e==="brown"?(o=(o+.02*u)/1.02,a[d]=o):a[d]=u,c=Math.max(c,Math.abs(a[d]))}for(let d=0;d<s;d++)a[d]/=c;let h=Math.round(i*.05);for(let d=0;d<h;d++){let u=d/h;a[d]=a[d]*u+a[s-h+d]*(1-u)}return r}var Gy={hydrogen:55,helium:61.7,carbon:69.3,neon:77.8,oxygen:87.3,silicon:98,collapse:98,nebula:49,whitedwarf:220,supernova:41.2,neutronstar:196,blackhole:32.7,beyond:110,summary:110};function Pp(){let n=null,e=null,t=null,i=null,s=null,r={},a="",l=-1,o={on:!1,ready:!1,async enable(){let u=window.AudioContext||window.webkitAudioContext;return u?(n||d(new u),n.state==="suspended"&&await n.resume().catch(()=>{}),o.ready=n.state==="running",o.ready):!1},update(u,p,_,b){if(!n)return;let m=n.currentTime,f=u==="stage"?b:u,E=(S,g,w=.3)=>S.setTargetAtTime(g,m,w);E(e.gain,o.on?.9:0,.1);let C=Gy[f]||55;E(r.humA.frequency,C,.8),E(r.humB.frequency,C*1.5*1.003,.8);let v=["hydrogen","helium","carbon","neon","oxygen","silicon"].indexOf(f);E(r.trem.frequency,v>=0?.25+.35*v:.2,1),E(r.humFilter.frequency,v>=0?220+80*v:260,1);let x=_?1:.55,M=u==="stage"||u==="collapse";E(r.hum.gain,(M?.32:u==="blackhole"?.4:u==="neutronstar"||u==="whitedwarf"?.08:u==="nebula"?.18:.12)*x),E(r.rumble.gain,(M?.22:u==="blackhole"?.3:.05)*x*(u==="collapse"?1+2*Math.max(0,p-.45):1)),E(r.wind.gain,u==="nebula"?.2*Math.sin(Math.PI*Math.min(1,p))*x:u==="supernova"?.25*(1-p)*x:0,.5),u==="collapse"&&p>.5&&E(r.humA.frequency,C*(1-.6*Math.min(1,(p-.5)/.3)),.2),u==="supernova"&&p<.05&&a!=="supernova"&&o.on&&h(),u!==a&&(a=u)},beat(){},hold(){c([660,990],.09,.5,"sine")},right(){c([660],.1,.16,"sine"),setTimeout(()=>c([880],.1,.25,"sine"),110)},wrong(){c([196],.12,.22,"triangle")},reveal(){c([523],.1,.4,"sine")}};function c(u,p,_,b){if(!n||!o.on||n.state!=="running")return;let m=n.currentTime;for(let f of u){let E=n.createOscillator(),C=n.createGain();E.type=b,E.frequency.value=f,C.gain.setValueAtTime(0,m),C.gain.linearRampToValueAtTime(p,m+.01),C.gain.exponentialRampToValueAtTime(1e-4,m+_),E.connect(C),C.connect(t),E.start(m),E.stop(m+_+.05)}}function h(){if(!n||n.state!=="running")return;let u=n.currentTime;if(u-l<2)return;l=u;let p=n.createBufferSource();p.buffer=s;let _=n.createBiquadFilter();_.type="lowpass",_.frequency.setValueAtTime(900,u),_.frequency.exponentialRampToValueAtTime(60,u+3.5);let b=n.createGain();b.gain.setValueAtTime(0,u),b.gain.linearRampToValueAtTime(.9,u+.04),b.gain.exponentialRampToValueAtTime(.001,u+4),p.connect(_),_.connect(b),b.connect(e),p.start(u),p.stop(u+4.2)}function d(u){n=u;let p=n.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=4,p.connect(n.destination),e=n.createGain(),e.gain.value=0,e.connect(p),t=n.createGain(),t.gain.value=1,t.connect(e),i=Rp(n,"white",777),s=Rp(n,"brown",4242);let _=(S,g=1)=>{let w=n.createBufferSource();return w.buffer=S,w.loop=!0,w.playbackRate.value=g,w.start(),w},b=(S,g,w=.7)=>{let R=n.createBiquadFilter();return R.type=S,R.frequency.value=g,R.Q.value=w,R},m=(S=0)=>{let g=n.createGain();return g.gain.value=S,g},f=(...S)=>{for(let g=0;g<S.length-1;g++)S[g].connect(S[g+1]);return S[S.length-1]};r.humA=n.createOscillator(),r.humA.type="triangle",r.humA.frequency.value=55,r.humB=n.createOscillator(),r.humB.type="sine",r.humB.frequency.value=82.5,r.humFilter=b("lowpass",240);let E=m(.75);r.trem=n.createOscillator(),r.trem.frequency.value=.25;let C=m(.25);r.trem.connect(C),C.connect(E.gain),r.trem.start(),r.hum=m(),r.humA.connect(r.humFilter),r.humB.connect(r.humFilter),f(r.humFilter,E,r.hum,e),r.humA.start(),r.humB.start(),r.rumble=m(),f(_(s,.7),b("lowpass",120),r.rumble,e);let v=b("bandpass",500,.8),x=n.createOscillator();x.frequency.value=.11;let M=m(180);x.connect(M),M.connect(v.frequency),x.start(),r.wind=m(),f(_(i,.95),v,r.wind,e)}return o}var Wy="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Ru(n){n=(n||"").trim().toLowerCase().replace(/ /g,"");let e=n.indexOf("@");return e>=0?n.slice(0,e):n}function $y(n){let e=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),t=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=n.length,s=i+9+63>>6<<6,r=new Uint8Array(s);r.set(n),r[i]=128;let a=i*8,l=new DataView(r.buffer);l.setUint32(s-4,a>>>0),l.setUint32(s-8,Math.floor(a/4294967296));let o=new Uint32Array(64),c=(d,u)=>d>>>u|d<<32-u;for(let d=0;d<s;d+=64){for(let v=0;v<16;v++)o[v]=l.getUint32(d+v*4);for(let v=16;v<64;v++){let x=c(o[v-15],7)^c(o[v-15],18)^o[v-15]>>>3,M=c(o[v-2],17)^c(o[v-2],19)^o[v-2]>>>10;o[v]=o[v-16]+x+o[v-7]+M>>>0}let[u,p,_,b,m,f,E,C]=t;for(let v=0;v<64;v++){let x=C+(c(m,6)^c(m,11)^c(m,25))+(m&f^~m&E)+e[v]+o[v]>>>0,M=(c(u,2)^c(u,13)^c(u,22))+(u&p^u&_^p&_)>>>0;C=E,E=f,f=m,m=b+x>>>0,b=_,_=p,p=u,u=x+M>>>0}t[0]=t[0]+u>>>0,t[1]=t[1]+p>>>0,t[2]=t[2]+_>>>0,t[3]=t[3]+b>>>0,t[4]=t[4]+m>>>0,t[5]=t[5]+f>>>0,t[6]=t[6]+E>>>0,t[7]=t[7]+C>>>0}let h=new Uint8Array(32);for(let d=0;d<8;d++)new DataView(h.buffer).setUint32(d*4,t[d]);return h}function qy(n,e,t,i){let s=i&&i.length?"|"+i.join("|"):"",r=$y(new TextEncoder().encode(e+"|"+Ru(t)+s)),a=0n;for(let o=0;o<5;o++)a=a<<8n|BigInt(r[o]);let l="";for(let o=0;o<8;o++)l+=Wy[Number(a>>BigInt(35-5*o)&31n)];return`${n}-${l.slice(0,4)}-${l.slice(4)}`}var Ip=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function Lp(n,e,t,i,s){return qy(n,e,t,[n,Math.round(i*2),s])}var Mn=n=>document.getElementById(n);function Np({progress:n}){let e=!!bn.features.completion_code,t=Mn("codedlg"),i=null;function s(r){if(!e)return;i=r;let a=bn.modes[r],l=a.extra_credit_points;t.innerHTML=`<div class="dlg">
      <div class="eyebrow accent">${oe(a.label)}</div>
      <h2 id="code-title">Completion code</h2>
      <p>You finished all ${yi.length} stars in this mode: ${l} ${l===1?"point":"points"} of extra credit.</p>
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
    </div>`;let o=Mn("code-user"),c=()=>{let h=o.value.trim(),d=Ru(h);if(d.length<2){Mn("code-err").textContent="Type your course username first.",Mn("code-out").hidden=!0;return}Mn("code-err").textContent="";let u=Ip(new Date);Mn("code-val").textContent=Lp(a.code_prefix,a.code_secret,d,l,u),Mn("code-name").textContent=d,Mn("code-meta").textContent=`${l} ${l===1?"point":"points"} \xB7 ${u}`,Mn("code-out").hidden=!1};Mn("code-go").addEventListener("click",c),o.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),c())}),Mn("code-close").addEventListener("click",()=>t.close()),t.addEventListener("close",()=>{t.innerHTML=""},{once:!0}),t.showModal?t.showModal():t.setAttribute("open",""),o.focus()}return{enabled:e,open:s,allDone:r=>yi.every(a=>n[r].includes(a.id)),note(r,a,l){let o=Mn("finish-note");if(!o)return;if(!a){o.innerHTML="";return}let c=yi.filter(p=>n[l].includes(p.id)).length,h=c===yi.length,d=r.star.optional?" This is an extra star: the completion code does not need it.":"";o.innerHTML=`<p><b class="ok">This star is finished in this mode.</b>${d} Stars finished in this mode${d?" that the code needs":""}: ${c} of ${yi.length}.</p>
        ${h&&e?'<button type="button" class="btn primary" id="btn-code">Get your completion code</button>':""}
        ${h?"":'<p class="small muted">Pick another star in the top bar to go on.</p>'}`;let u=Mn("btn-code");u&&u.addEventListener("click",()=>s(l))}}}var Zy="http://www.w3.org/2000/svg",rn=(n,e={},t)=>{let i=document.createElementNS(Zy,n);for(let s in e)i.setAttribute(s,e[s]);return t&&t.appendChild(i),i},_s=(n,e,t,i,s={})=>{let r=rn("text",{x:e,y:t,...s},n);return r.textContent=i,r},Xy=n=>"#"+n.map(e=>Math.round(255*Math.min(1,Math.max(0,e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)))).map(e=>e.toString(16).padStart(2,"0")).join("");function Dp({host:n,light:e}){let t=null,i=-1,s=null;function r(){let h=Yt.ppnet,d=h.lhs[0].n,u=Me.hydrogen_fusion_energy.value,p=u*Me.MeV_to_J.value*Me.avogadro.value/1e3,_=d*Me.hydrogen_molar_mass.value,b=p/_,m=Me.h2_combustion_molar.value/Me.h2_molar_mass.value,f=b/m,E=q.energy;n.innerHTML=`<p>${oe(E.intro)}</p>
      <div class="card"><h3 class="card-label">${oe(E.fusion_title)}</h3>
        <p class="small muted">${oe(E.equation_line)}:</p>${va(h,null)}
        <p>${Ue(E.fusion_step1,{},{html:!0})}</p>
        <p>${oe(E.fusion_step2)}</p>
        <div class="formula">${Rn("molar")}</div>
        <p class="live">${$e(u,4)} MeV \xD7 ${It(Me.MeV_to_J.value,10)} J/MeV \xD7 ${It(Me.avogadro.value,9)} /mol \xF7 1000 J/kJ<br>= ${It(p,4)} kJ per mole of helium-4</p>
        <p class="small">${oe(E.data_says)} ${pt(Me.hydrogen_fusion_per_mol_he)}.</p>
        <p>${Ue(E.fusion_step3,{n:d})}</p>
        <p class="live">${d} \xD7 ${pt(Me.hydrogen_molar_mass)} = ${$e(_,6)} g of hydrogen per mole of helium-4<br>
          ${It(p,4)} kJ \xF7 ${$e(_,6)} g = ${It(b,4)} kJ/g</p>
        <p class="small">${oe(E.data_says)} ${pt(Me.hydrogen_fusion_per_g_h)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${oe(E.burn_title)}</h3>
        <p>${Ue(E.burn_step1,{},{html:!0})}</p>
        <p>${Ue(E.burn_step2,{},{html:!0})}</p>
        <p class="live">${$e(Me.h2_combustion_molar.value,4)} kJ/mol \xF7 ${$e(Me.h2_molar_mass.value,6)} g/mol = ${$e(m,4)} kJ/g</p>
        <p class="small">${oe(E.data_says)} ${pt(Me.h2_combustion_per_g)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${oe(E.ratio_title)}</h3>
        <p>${oe(E.ratio)}</p>
        <p class="live">${It(b,4)} kJ/g \xF7 ${$e(m,4)} kJ/g = ${It(f,3)}: fusion releases about ${It(f,2)} times more energy per gram</p>
        <p class="small">${oe(E.data_says)} ${pt(Me.fusion_to_combustion_ratio)}.</p>
        <p class="note">${oe(E.note)}</p>
      </div>`}function a(){e.innerHTML=`<p>${oe(q.light.intro)}</p>
      <div class="card" id="lt-wien"></div>
      <div class="card" id="lt-spec"></div>`,c(e.querySelector("#lt-spec"))}function l(h){let d=e.querySelector("#lt-wien"),u=h.surface_temperature,p=u.value,_=Me.wien_constant.value,b=_/p,m=b*1e9,[f,E]=Me.visible_range.value,C=gs(p).map(v=>Math.pow(v,2.1));d.innerHTML=`<h3 class="card-label">${oe(q.stages[h.id].name)}: color and temperature</h3>
      <div class="swatch-row"><span class="swatch" style="background:${Xy(C)}" aria-hidden="true"></span>
      <p>Surface temperature: ${pt(u)}</p></div>
      <p>${oe(q.light.wien)}</p>
      <div class="formula">${Rn("wien")}</div>
      <p class="live">\u03BB<sub>max</sub> = ${It(_,10)} m K \xF7 ${$e(p,5)} K = ${It(b,3)} m = ${$e(m,3)} nm</p>
      ${m<f||m>E?`<p class="note">${Ue(q.light.outside_visible,{},{html:!0})}</p>`:""}
      <div class="chart" id="lt-planck"></div>`,o(d.querySelector("#lt-planck"),p,m)}function o(h,d,u){let[x,M]=Me.visible_range.value,S=B=>14+(B-100)/2400*352,g=0,w=[];for(let B=0;B<=240;B++){let j=100+2400*B/240,K=bu(j,d);w.push([j,K]),K>g&&(g=K)}let R=B=>14+(1-B/g)*136,P=Ue(q.light.planck_description,{temp:`${$e(d,5)} K`,from:"100 nm",to:`${$e(2500)} nm`,peak:`${$e(u,3)} nm`}),I=rn("svg",{viewBox:"0 0 380 190",role:"img","aria-label":P},h),k=rn("linearGradient",{id:"vis-grad",x1:0,x2:1,y1:0,y2:0},rn("defs",{},I));for(let[B,j]of q.light.spectrum_colors)rn("stop",{offset:(B-x)/(M-x),"stop-color":j},k);rn("rect",{x:S(x),y:14,width:S(M)-S(x),height:136,fill:"url(#vis-grad)",opacity:.35},I),rn("line",{x1:14,x2:366,y1:150,y2:150,stroke:"#8B949C"},I);for(let B of[500,1e3,1500,2e3,2500])rn("line",{x1:S(B),x2:S(B),y1:150,y2:154,stroke:"#8B949C"},I),_s(I,S(B),167,`${$e(B)}`,{"text-anchor":"middle","font-size":11.5,fill:"#8B949C"});_s(I,380/2,185,"Wavelength (nm)",{"text-anchor":"middle","font-size":12,fill:"#A7AFB6"}),rn("path",{d:w.map(([B,j],K)=>`${K?"L":"M"}${S(B).toFixed(1)} ${R(j).toFixed(1)}`).join(""),fill:"none",stroke:"#E3A535","stroke-width":2},I),u>=100&&u<=2500?(rn("line",{x1:S(u),x2:S(u),y1:14,y2:150,stroke:"#ECE8DF","stroke-dasharray":"3 3"},I),_s(I,Math.min(276,S(u)+4),26,`peak ${$e(u,3)} nm`,{"font-size":11.5,fill:"#ECE8DF"})):_s(I,18,26,`peak ${$e(u,3)} nm, left of this plot`,{"font-size":11.5,fill:"#ECE8DF"});let L=document.createElement("p");L.className="muted small",L.textContent=`${q.light.planck_title}. ${P}`,h.appendChild(L)}function c(h){let d=[...da.lines].sort((g,w)=>g.nm-w.nm),u=[...new Set(d.map(g=>g.element))],[p,_]=Me.visible_range.value,b=380,m=92,f=10,E=10,C=g=>f+(g-p)/(_-p)*(b-f-E);h.innerHTML=`<h3 class="card-label">${oe(q.light.match_title)}</h3><p>${oe(q.light.spectrum)}</p><div class="chart" id="lt-spec-svg"></div>
      <p class="small muted">${oe(q.light.spectrum_note)} Source of the wavelengths: ${oe(da._about.source)}${Yi()?` <span class="rv">${oe(da._about.status)}</span>`:""}</p>
      <ol class="linelist" id="lt-lines"></ol>
      <h4 class="card-label">${oe(q.light.table_title)}</h4>
      <table class="ltable"><thead><tr><th>Element</th><th>Lines (nm)</th></tr></thead><tbody>${u.slice().sort().map(g=>`<tr><td>${oe($t[g].name)} (${g})</td><td>${da.lines.filter(w=>w.element===g).map(w=>`${w.nm.toFixed(1)} nm`).join(", ")}</td></tr>`).join("")}</tbody></table>`;let v=`An absorption spectrum from ${p} nm to ${_} nm with ${d.length} dark lines, numbered from short to long wavelength: ${d.map((g,w)=>`line ${w+1} at ${g.nm.toFixed(1)} nm`).join(", ")}.`,x=rn("svg",{viewBox:`0 0 ${b} ${m}`,role:"img","aria-label":v},h.querySelector("#lt-spec-svg")),M=rn("linearGradient",{id:"spec-grad",x1:0,x2:1,y1:0,y2:0},rn("defs",{},x));for(let[g,w]of q.light.spectrum_colors)rn("stop",{offset:(g-p)/(_-p),"stop-color":w},M);rn("rect",{x:f,y:20,width:b-f-E,height:38,fill:"url(#spec-grad)"},x),d.forEach((g,w)=>{let R=C(g.nm);rn("line",{x1:R,x2:R,y1:20,y2:58,stroke:"#000","stroke-width":1.6},x),_s(x,R,w%2?7:16,String(w+1),{"text-anchor":"middle","font-size":10.5,fill:"#ECE8DF"})});for(let g of[400,500,600,700])_s(x,C(g),74,`${g}`,{"text-anchor":"middle","font-size":11,fill:"#8B949C"});_s(x,b/2,89,"Wavelength (nm)",{"text-anchor":"middle","font-size":11.5,fill:"#A7AFB6"});let S=h.querySelector("#lt-lines");d.forEach((g,w)=>{let R=document.createElement("li"),P=`line-${w}`;R.innerHTML=`<label for="${P}">${Ue(q.light.line_prompt,{n:w+1,nm:`${g.nm.toFixed(1)} nm`})}</label>
        <select id="${P}"><option value="">Choose</option>${u.map(B=>`<option value="${B}">${oe($t[B].name)}</option>`).join("")}</select>
        <span class="feedback" aria-live="polite"></span>`;let I=R.querySelector("select"),k=R.querySelector(".feedback"),L=0;I.addEventListener("change",()=>{if(I.value){if(I.value===g.element){k.innerHTML=`<b class="ok">${oe(Ue(q.light.right,{element:$t[g.element].name,nm:`${g.nm.toFixed(1)} nm`}))}</b>`,I.disabled=!0;return}if(L++,L>=_a){I.value=g.element,I.disabled=!0,k.innerHTML=`<b class="no">${oe(q.tries.revealed)}</b> ${oe(Ue(q.light.right,{element:$t[g.element].name,nm:`${g.nm.toFixed(1)} nm`}))}`;return}k.textContent=`${Ue(q.light.wrong,{element:$t[I.value].name})} ${Ue(q.tries.tries_left,{n:L})}`}}),S.appendChild(R)})}return{setRun(h){t=h,i=-1,s=null,r(),a()},update(h){if(h.beat===i)return;i=h.beat;let d=h.current,u=d.kind==="stage"?d.stage:t.lastStage.stage;u.id!==s&&(s=u.id,l(u))}}}var Yy=[["m25",5,.6],["m15","supernova",.3],["m1","nebula",.5],["m25","blackhole",.6]],lr=["low","medium","high"],Up=n=>{let e=[...n].sort((t,i)=>t-i);return e.length?e[Math.floor(e.length/2)]:NaN},Fp=(n,e)=>{let t=[...n].sort((i,s)=>i-s);return t.length?t[Math.min(t.length-1,Math.floor(t.length*e))]:NaN},ya=n=>Number.isFinite(n)?n.toFixed(1):"\u2013",Ol=n=>Number.isFinite(n)&&n>0?Math.round(1e3/n):"\u2013",Jy=n=>new Promise(e=>setTimeout(e,n)),kl=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Op(n){let{renderer:e}=n,t=e.getContext(),i="",s="";try{let S=t.getExtension("WEBGL_debug_renderer_info");i=String(t.getParameter(S?S.UNMASKED_RENDERER_WEBGL:t.RENDERER)),s=String(t.getParameter(S?S.UNMASKED_VENDOR_WEBGL:t.VENDOR))}catch{i="not reported"}let r=e.capabilities,a=[],l=0,o=null,c=S=>{if(requestAnimationFrame(c),l&&!document.hidden){let g=S-l;g<500&&(a.push(g),a.length>120&&a.shift(),o&&o(g))}l=S};requestAnimationFrame(c);let h=document.createElement("section");h.className="perf",h.setAttribute("aria-labelledby","perf-title"),h.innerHTML=`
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
    </div>`,document.body.appendChild(h);let d=S=>h.querySelector("#"+S),u=d("perf-fold"),p=d("perf-body");u.addEventListener("click",()=>{let S=p.hidden;p.hidden=!S,u.textContent=S?"Hide":"Show",u.setAttribute("aria-expanded",String(S))});let _=null,b=[];function m(){let S=n.state(),g=e.domElement,w=e.info.render,R=Up(a),P=Fp(a,.95);return[["Frame rate",`${Ol(a.length?a.reduce((I,k)=>I+k,0)/a.length:NaN)} frames per second`],["Frame time",`median ${ya(R)} ms \xB7 slowest 5 %: ${ya(P)} ms`],["Graphics",`${n.tiers[S.tier].label}${S.auto?" (Auto)":""} \xB7 render scale ${S.scale.toFixed(2)}`],["Drawn",`${g.width} \xD7 ${g.height} pixels for a ${g.clientWidth} \xD7 ${g.clientHeight} view \xB7 device pixel ratio ${window.devicePixelRatio||1}`],["Per frame",`${w.calls} draw calls \xB7 ${w.triangles.toLocaleString("en-US")} triangles \xB7 ${w.points.toLocaleString("en-US")} points`],["Start check",S.benchMs?`${ya(S.benchMs)} ms per frame (${Ol(S.benchMs)} frames per second)`:"not run (setting chosen by hand or in the address)"],["Graphics chip",`${i}${s&&!i.includes(s)?` (${s})`:""}`],["WebGL",`${r.isWebGL2?"2":"1"} \xB7 largest texture ${r.maxTextureSize} pixels \xB7 shader precision ${r.precision}`],["Device",`${navigator.hardwareConcurrency||"?"} processor threads \xB7 ${navigator.deviceMemory?navigator.deviceMemory+" GB memory":"memory not reported"} \xB7 screen ${screen.width} \xD7 ${screen.height}`]]}function f(){p.hidden||(d("perf-live").innerHTML=m().map(([S,g])=>`<dt>${kl(S)}</dt><dd>${kl(g)}</dd>`).join(""))}setInterval(f,500),f();function E(){if(!_)return"";let S=`<tr><th scope="col">View</th>${lr.map(w=>`<th scope="col">${kl(n.tiers[w].label)}</th>`).join("")}</tr>`,g=b.map(w=>`<tr><th scope="row">${kl(w)}</th>${lr.map(R=>{let P=_[R]&&_[R][w];return`<td>${P?`${ya(P.med)} ms <span class="muted">(${Ol(P.med)} per second)</span>`:"\u2013"}</td>`}).join("")}</tr>`).join("");return`<table class="perf-table"><caption class="small">Median time per frame in each view</caption><thead>${S}</thead><tbody>${g}</tbody></table>
      <p class="small muted">A display that refreshes 60 times a second never shows a frame faster than 16.7 ms, so a setting at that figure has time to spare. The tool lowers its setting by itself in Auto when it stays below 30 frames per second.</p>`}function C(){let S=n.state(),g=[`${n.title}: device check, ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC`,location.href,navigator.userAgent,""];for(let[w,R]of m())g.push(`${w}: ${R}`);if(_){g.push("","Median time per frame (frames per second)"),g.push(["View".padEnd(34),...lr.map(w=>n.tiers[w].label.padEnd(16))].join(""));for(let w of b)g.push([w.padEnd(34),...lr.map(R=>{let P=_[R]&&_[R][w];return(P?`${ya(P.med)} ms (${Ol(P.med)})`:"\u2013").padEnd(16)})].join(""));g.push(`Afterwards: ${n.tiers[S.tier].label}${S.auto?" (Auto)":""}`)}return g.join(`
`)}function v(S,g){return new Promise(w=>{let R=[],P=performance.now(),I=()=>{o=null,clearTimeout(k),w(R)},k=setTimeout(I,g);o=L=>{performance.now()-P>0&&R.push(L),R.length>=S&&I()}})}let x=!1;async function M(S={}){if(x||n.busy())return null;let g=S.frames||60,w=S.settle||500,R=S.limit||6e3;x=!0;let P=d("perf-test"),I=d("perf-status");P.disabled=!0,_={};let k=n.begin(),L=Yy.map(([j,K,N])=>n.makePose(j,K,N));b=L.map(j=>j.label);let B=0;try{for(let j of lr){n.setTier(j),_[j]={};for(let K=0;K<L.length;K++){B++,I.textContent=`Timing ${n.tiers[j].label}: ${b[K]} (${B} of ${lr.length*L.length})\u2026`,n.pose(L[K]),await Jy(K===0?w*2:w);let N=await v(g,R);_[j][b[K]]={med:Up(N),p95:Fp(N,.95),n:N.length}}}}finally{n.pose(null),k(),x=!1,P.disabled=!1}return d("perf-results").innerHTML=E(),d("perf-text").value=C(),I.textContent="Done. The table is below; the setting is back to what it was.",_}return d("perf-test").addEventListener("click",()=>M()),d("perf-copy").addEventListener("click",async()=>{let S=C(),g=d("perf-text");g.value=S;let w=d("perf-status");try{await navigator.clipboard.writeText(S),w.textContent="Copied. Paste it into an email or a document."}catch{g.closest("details").open=!0,g.focus(),g.select(),w.textContent="This browser would not copy it. The text below is selected: copy it with the keyboard or the menu."}}),{runTest:M,reportText:C,get results(){return _}}}var Ve=n=>document.getElementById(n),ys=new URLSearchParams(location.search),$p=Object.keys(bn.modes),Ft=$p.includes(ys.get("mode"))?ys.get("mode"):null,qn=$n.some(n=>n.id===ys.get("star"))?ys.get("star"):$n[0].id;ip(ys.get("review")==="1");var Ki=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};Ki.addEventListener&&Ki.addEventListener("change",()=>{fe&&(fe.reduceMotion=Ki.matches)});var Ky=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`,Aa={get(n,e){try{let t=localStorage.getItem(n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}},qp="s2bh.prefs",Zp="s2bh.progress",Et=Object.assign({pause:!0,sound:!1,tier:"auto"},Aa.get(qp,{})),gr=Object.assign({elements:[],nuclear:[],genchem:[]},Aa.get(Zp,{})),Vu=()=>Aa.set(qp,Et),jy=()=>Aa.set(Zp,gr);if(document.fonts&&document.fonts.load)for(let n of['400 16px "Barlow Semi Condensed"','500 16px "Barlow Semi Condensed"','600 16px "Barlow Semi Condensed"','400 16px "IBM Plex Mono"','500 16px "IBM Plex Mono"',"16px KaTeX_Main","italic 16px KaTeX_Math","16px KaTeX_Size1","16px KaTeX_Size2"])document.fonts.load(n).catch(()=>{});document.title=bn.title;for(let n of document.querySelectorAll("[data-title]"))n.textContent=bn.title;if(!Vd())throw document.body.classList.add("no-webgl"),Ve("nowebgl").hidden=!1,new Error("WebGL is not available");var Qy=Ve("gl"),on=Ve("viewport"),ji=Hd(Qy),Hu=ys.get("perf")==="1";ji.info.autoReset=!Hu;var Ht=Xd(ji),Mi=Ht.camera,Pn="medium",In=!0,vs=1;function Ln(n){Pn=n,vs=nn[n].scale,Ht.setTier(nn[n]),_r(),Qi()}function _r(){let n=Math.max(1,on.clientWidth),e=Math.max(1,on.clientHeight),t=nn[Pn];ji.setPixelRatio(Math.min(window.devicePixelRatio||1,t.maxDpr)*vs),ji.setSize(n,e,!1),Ht.resize(n,e,ji.getPixelRatio()),Mi.aspect=n/e,Mi.fov=Math.max(40,Wn.radToDeg(2*Math.atan(Math.tan(Wn.degToRad(26))/Mi.aspect))),Mi.updateProjectionMatrix()}new ResizeObserver(()=>_r()).observe(on);var wi="";function Qi(){for(let n of document.querySelectorAll(".tierbar")){if(!n.childElementCount)for(let e of["auto","high","medium","low"]){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.tier=e,t.textContent=e==="auto"?"Auto":nn[e].label,t.addEventListener("click",()=>ex(e)),n.appendChild(t)}n.querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.tier===(In?"auto":Pn))))}for(let n of document.querySelectorAll(".tier-status"))n.textContent=wi}function ex(n){if(Et.tier=n,Vu(),n==="auto"){In=!0,Ln("medium"),Yp(!1);return}In=!1,Ln(n),wi=`Graphics: ${nn[n].label} (chosen by hand)`,Qi()}var Ma=[],pr=!1,Xp=0,zl=n=>new Promise(e=>setTimeout(e,n));async function Pu(n){Ma.length=0,pr=!0;let e=performance.now();for(;Ma.length<n;){if(performance.now()-e>qi.timeout){if(pr=!1,Ma.length<15)return null;break}await zl(50)}pr=!1;let t=[...Ma].sort((i,s)=>i-s);return t[Math.floor(t.length*.5)]*.5+t.reduce((i,s)=>i+s,0)/t.length*.5}async function Yp(n){Fu(!1),wi="Checking graphics\u2026",Qi(),await zl(n?700:300);let e=await Pu(qi.frames);if(e!==null&&In){if(e<qi.fast){Ln("high"),await zl(600);let t=await Pu(qi.frames);t===null||t>qi.keepHigh?Ln("medium"):e=t}else if(e>qi.slow){Ln("low"),await zl(600);let t=await Pu(qi.frames);t!==null&&(e=t)}}Xp=e||0,wi=e===null?`Graphics: ${nn[Pn].label} (could not measure the frame rate)`:`Graphics: ${nn[Pn].label} (${Math.round(1e3/e)} frames per second measured)`,Qi(),Fu(!0)}var Gu=Ve("start");function tx(){let n=Ve("start-modes");n.innerHTML=$p.map(t=>{let i=bn.modes[t],s=yi.filter(a=>gr[t].includes(a.id)).length,r=bn.features.completion_code?` \xB7 ${i.extra_credit_points} ${i.extra_credit_points===1?"point":"points"} of extra credit`:"";return`<div class="mode-card${Ft===t?" chosen":""}">
      <button type="button" class="btn mode-btn${!Ft||Ft===t?" primary":""}" data-mode="${t}" disabled><span class="mode-name">${oe(i.label)}</span><span class="mode-for">${oe(i.for)}</span></button>
      <p class="small muted">${s} of ${yi.length} stars finished${r} \xB7 <a href="prelab/?mode=${t}">Pre-lab for this mode</a></p>
      ${wa.enabled&&wa.allDone(t)?`<button type="button" class="btn small-btn" data-code="${t}">Get your completion code</button>`:""}
    </div>`}).join(""),n.querySelectorAll(".mode-btn").forEach(t=>t.addEventListener("click",()=>Wu(t.dataset.mode,qn))),n.querySelectorAll("[data-code]").forEach(t=>t.addEventListener("click",()=>wa.open(t.dataset.code)));let e=Ve("start-stars");e.innerHTML=$n.map(t=>`<button type="button" class="chip" data-star="${t.id}" aria-pressed="${t.id===qn}">${oe(t.label)} <small>${oe(t.like)}${t.optional?" \xB7 extra":""}</small></button>`).join(""),e.querySelectorAll("button").forEach(t=>t.addEventListener("click",()=>{qn=t.dataset.star,e.querySelectorAll("button").forEach(i=>i.setAttribute("aria-pressed",String(i===t)))})),Ve("start-prelab").href=Ft?`prelab/?mode=${Ft}`:"prelab/"}var nx=!1;function Fu(n){if(nx=n,document.querySelectorAll(".mode-btn").forEach(e=>{e.disabled=!n;let t=e.querySelector(".mode-name");t.textContent=n?bn.modes[e.dataset.mode].label:"Checking graphics\u2026"}),n&&Ft){let e=document.querySelector(`.mode-btn[data-mode="${Ft}"]`);e&&Gu.contains(document.activeElement)===!1&&e.focus({preventScroll:!0})}}var gt=null,fe=null,an=null,Sa=null,Jp=Cp(Ve("timeline"),{onPick:n=>{fe.goto(n,0),fe.playing=!0,Sn()}}),pn=Pp(),wa=Np({progress:gr,store:Aa});function Wu(n,e){Ft=n,qn=e;let t=new URL(location.href);t.searchParams.set("mode",Ft),t.searchParams.set("star",qn),history.replaceState(null,"",t),gt=wu(qn,Ft),fe=new ga(gt),fe.pauseAtEquations=Et.pause,fe.reduceMotion=Ki.matches,fe.onHold=ix,fe.onBeatChange=()=>{an&&an.beatChanged(),pn.beat(fe.current.kind)},an||(an=Ap({mode:Ft,onGoto:rx,onChange:sx,reachedEnd:()=>!!gt&&fr>=gt.beats.length-1}),Ft==="genchem"&&(Sa=Dp({host:Ve("panel-energy"),light:Ve("panel-light")}))),an.setRun(gt,fe),Sa&&Sa.setRun(gt),Jp.build(gt),document.body.classList.remove("starting"),Gu.hidden=!0,Ve("mode-label").textContent=bn.modes[Ft].label,Ve("prelab-link").href=`prelab/?mode=${Ft}`,document.querySelectorAll("#star-pick button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.star===qn))),fr=0,ur="",ku="",Bu="",fe.playing=!0,Sn(),_r(),Ve("btn-play").focus({preventScroll:!0})}var fr=0,kp=-1,ql="pointer";window.addEventListener("keydown",()=>{ql="key"},!0);window.addEventListener("pointerdown",()=>{ql="pointer"},!0);function ix(n){Sn(),pn.hold(),ql==="key"&&n.needs&&(document.activeElement===Ve("btn-play")||document.activeElement===document.body)&&setTimeout(()=>an.focusAnswer(),30)}function sx(n,e){e.done&&n.needs?(pn[e.revealed?"reveal":"right"](),fe.held&&fe.item===n&&ql==="key"&&setTimeout(()=>(document.querySelector("#eq-now .after-actions button")||Ve("btn-play")).focus({preventScroll:!0}),60)):n.needs&&e.tries&&pn.wrong(),Kp(),Sn()}function rx(n){fe.gotoItem(n),an.showItem(n),Sn()}function Kp(){if(!gt)return;let n=gt.beats.length-1;if(fr<n||!an.allDone()){wa.note(gt,!1);return}let e=gr[Ft];e.includes(qn)||(e.push(qn),jy()),wa.note(gt,!0,Ft)}var Ta=Ve("btn-play"),jp=' <button type="button" class="linkbtn narrow-only" data-goto-now>Go to the card</button>',ax="Paused on a new item. Work it in the panel card marked <b>Now</b>, then press <b>Continue</b>."+jp,ox="Answer the card marked <b>Now</b> to go on. After three tries the worked answer is shown."+jp;document.addEventListener("click",n=>{if(!n.target.closest("[data-goto-now]"))return;an.showTab("eq");let e=document.querySelector("#eq-now .card");if(e){e.scrollIntoView({block:"start",behavior:Ki.matches?"auto":"smooth"});let t=e.querySelector("input:not([readonly]), .opt:not([disabled])");t&&t.focus({preventScroll:!0})}});var Gl=!1;function Qp(){if(fe){if(fe.playing){fe.playing=!1,Sn();return}if(fe.held&&!an.currentDone()){Gl=!0,an.focusAnswer(),Sn();return}Gl=!1,!(fe.p>=1&&fe.beat===gt.beats.length-1)&&(fe.held=!1,fe.playing=!0,Sn())}}function mr(n){fe&&(n>0?fe.next():fe.prev(),fe.playing=!0,Gl=!1,Sn())}Ta.addEventListener("click",Qp);Ve("btn-back").addEventListener("click",()=>mr(-1));Ve("btn-fwd").addEventListener("click",()=>mr(1));Ve("btn-prev-stage").addEventListener("click",()=>mr(-1));Ve("btn-next-stage").addEventListener("click",()=>mr(1));Ve("btn-cut").addEventListener("click",()=>{fe&&(fe.cutaway=!fe.cutaway,Sn())});function Sn(){if(!fe)return;let n=fe.held&&!fe.playing;Ve("ico-play").toggleAttribute("hidden",fe.playing),Ve("ico-pause").toggleAttribute("hidden",!fe.playing),Ta.classList.toggle("held",n),Ta.setAttribute("aria-label",fe.playing?"Pause":n?"Continue":"Play"),Ta.querySelector(".label").textContent=fe.playing?"Pause":n?"Continue":"Play",Ve("btn-cut").setAttribute("aria-pressed",String(fe.cutaway));let e=fe.current;Ve("beat-count").textContent=e.kind==="stage"?`Stage ${e.stageIndex+1} of ${gt.beats.filter(t=>t.kind==="stage").length}`:"The ending",Ve("beat-name").textContent=e.name,Ve("btn-holds").setAttribute("aria-pressed",String(fe.pauseAtEquations))}var ef=Ve("btn-holds");function tf(){ef.setAttribute("aria-pressed",String(Et.pause)),Ve("ico-hold-on").toggleAttribute("hidden",!Et.pause),Ve("ico-hold-off").toggleAttribute("hidden",Et.pause)}ef.addEventListener("click",()=>{Et.pause=!Et.pause,Vu(),tf(),fe&&(fe.pauseAtEquations=Et.pause)});tf();Ve("star-pick").innerHTML=$n.map(n=>`<button type="button" class="chip" data-star="${n.id}" aria-pressed="false" title="${oe(xi(n.like))}">${oe(n.label)}</button>`).join("");for(let n of document.querySelectorAll("#star-pick button"))n.addEventListener("click",()=>{!Ft||gt&&n.dataset.star===qn||gt&&gt.beats.flatMap(t=>t.items).some(t=>{let i=gt.state.get(t.key)||{};return t.needs&&(i.done||i.tries)})&&!gr[Ft].includes(qn)&&!window.confirm("Start this star? Your answers for the current star are not kept.")||Wu(Ft,n.dataset.star)});var Ou=Ve("btn-sound"),nf=0;function sf(){Ou.setAttribute("aria-pressed",String(Et.sound)),Ou.querySelector("span").textContent=Et.sound?"Sound on":"Sound off"}Ou.addEventListener("click",async()=>{Et.sound=!Et.sound,Vu(),sf(),Et.sound&&(await pn.enable(),nf=performance.now()+7e3),pn.on=Et.sound});pn.on=!1;sf();window.addEventListener("pointerdown",()=>{Et.sound&&!pn.ready&&pn.enable().then(()=>{pn.on=Et.sound})},{once:!0});window.addEventListener("keydown",()=>{Et.sound&&!pn.ready&&pn.enable().then(()=>{pn.on=Et.sound})},{once:!0});var $u=n=>{n.showModal?n.showModal():n.setAttribute("open","");let e=n.querySelector("h2");e&&(e.tabIndex=-1,e.focus({preventScroll:!0})),n.scrollTop=0;let t=n.querySelector("form");t&&(t.scrollTop=0)};Ve("btn-about").addEventListener("click",()=>$u(Ve("about")));Ve("btn-graphics").addEventListener("click",()=>$u(Ve("graphics")));Ve("start-about").addEventListener("click",()=>$u(Ve("about")));yx();document.addEventListener("keydown",n=>{if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey||!fe||!Gu.hidden)return;let e=n.target;e.closest&&e.closest("input, textarea, select, button, dialog, [role=tab], a, svg, .pt-grid")||(n.key===" "||n.key==="k"?(Qp(),n.preventDefault()):n.key==="n"?mr(1):n.key==="p"?mr(-1):n.key==="c"&&Ve("btn-cut").click())});var dn=Ve("val-pop"),Vl=null;document.addEventListener("click",n=>{let e=n.target.closest(".val");if(e){lx(e),n.preventDefault();return}!dn.hidden&&!dn.contains(n.target)&&Zl(!1)});function lx(n){let e=lp(Number(n.dataset.vref));if(!e)return;Vl=n;let t={sourced:"sourced: taken from the source named",calculated:"calculated from other values in the data","to-verify":"to verify: a typical figure waiting for a check against its source",draft:"draft: a placeholder or a first version, not yet checked"}[e.status]||e.status;dn.innerHTML=`<div class="pop-head"><b>About this value</b><button type="button" class="pop-close" aria-label="Close">\xD7</button></div>
    <p class="pop-val">${n.innerHTML.replace(/<span class="rv-mark".*?<\/span>/,"")}</p>
    <p><span class="muted">Source:</span> ${oe(e.source||"not given")}</p>
    <p><span class="muted">Status:</span> ${oe(t)}</p>${e.note?`<p class="muted small">${oe(e.note)}</p>`:""}`,dn.hidden=!1;let i=n.getBoundingClientRect(),s=Math.min(340,window.innerWidth-24);dn.style.width=`${s}px`,dn.style.left=`${Math.max(12,Math.min(window.innerWidth-s-12,i.left))}px`;let r=i.bottom+8+dn.offsetHeight<window.innerHeight;dn.style.top=`${r?i.bottom+8:Math.max(8,i.top-dn.offsetHeight-8)}px`,dn.querySelector(".pop-close").addEventListener("click",()=>Zl(!0)),dn.querySelector(".pop-close").focus()}function Zl(n){dn.hidden=!0,n&&Vl&&Vl.focus(),Vl=null}dn.addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),Zl(!0))});window.addEventListener("scroll",()=>{dn.hidden||Zl(!1)},!0);var rf={yaw:0,pitch:0,zoom:1},Si=new Map,Ea=0,Hl=(n,e,t)=>Math.min(t,Math.max(e,n)),qu=()=>fe?fe.look:rf;on.addEventListener("pointerdown",n=>{if(!n.target.closest("button, a, .hud-controls")&&(Si.set(n.pointerId,{x:n.clientX,y:n.clientY}),on.setPointerCapture(n.pointerId),on.classList.add("dragging"),Si.size===2)){let[e,t]=[...Si.values()];Ea=Math.hypot(e.x-t.x,e.y-t.y)}});on.addEventListener("pointermove",n=>{let e=Si.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;e.x=n.clientX,e.y=n.clientY;let s=qu();if(Si.size===1)s.yaw=Hl(s.yaw-t*.006,-3,3),s.pitch=Hl(s.pitch+i*.004,-.8,.8);else if(Si.size===2){let[r,a]=[...Si.values()],l=Math.hypot(r.x-a.x,r.y-a.y);Ea>0&&(s.zoom=Hl(s.zoom*(Ea/Math.max(l,1)),.6,1.8)),Ea=l}});var af=n=>{Si.delete(n.pointerId),Ea=0,Si.size||on.classList.remove("dragging")};on.addEventListener("pointerup",af);on.addEventListener("pointercancel",af);on.addEventListener("wheel",n=>{if(!fe)return;n.preventDefault();let e=qu();e.zoom=Hl(e.zoom*Math.exp(n.deltaY*.0012),.6,1.8)},{passive:!1});on.addEventListener("dblclick",()=>{let n=qu();n.yaw=0,n.pitch=0,n.zoom=1});function Iu(n,e){let t=Ki.matches?0:Math.sin(e*.05)*.12,i=Math.PI/4+n.yaw+t,s=.32+n.pitch,r=5.2*n.zoom;Mi.position.set(Math.sin(i)*Math.cos(s)*r,Math.sin(s)*r,Math.cos(i)*Math.cos(s)*r),Mi.lookAt(0,0,0)}var of=Ve("labels"),Lu=Ve("badges"),Bp=Ve("scalebar"),Nu=Ve("flash"),dr=new Map,Wl=document.createElement("div");Wl.className="sun-marker";of.appendChild(Wl);var Xl=document.createElementNS("http://www.w3.org/2000/svg","svg");Xl.setAttribute("class","leaders");Xl.setAttribute("aria-hidden","true");Ve("labels").appendChild(Xl);var zp="";function cx(n){let e=n.map(t=>t.map(i=>i.toFixed(0)).join(",")).join(";");e!==zp&&(zp=e,Xl.innerHTML=n.map(([t,i,s,r])=>`<circle cx="${t.toFixed(1)}" cy="${i.toFixed(1)}" r="2.6"/><polyline points="${t.toFixed(1)},${i.toFixed(1)} ${(s-10).toFixed(1)},${r.toFixed(1)} ${s.toFixed(1)},${r.toFixed(1)}"/>`).join(""))}function cr(n,e){let t=dr.get(n);return t||(t=document.createElement("div"),t.className="tag",of.appendChild(t),dr.set(n,t),t._text=""),t._text!==e&&(t._text=e,t.textContent=e,t._w=0),t._used=!0,t}var ai=new z;function Vp(n){let e=Math.floor(Math.log10(n)),t=n/10**e;return(t>=5?5:t>=2?2:1)*10**e}var $l="";function ux(n,e,t){let i=Ht.pixelsPerUnit(t),s=n.kmPerUnit/i,r=Me.solar_radius.value,a=s*120,l,o="";if(a>=r){let v=Vp(a/r);a=v*r,l=`${$e(v)} ${v===1?"solar radius":"solar radii"}`,o=` (${Xi(a)} km)`}else a=Vp(a),l=`${Xi(a)} km`;let c=a/s;Bp.querySelector(".bar").style.width=`${c.toFixed(1)}px`;let h=l+o;h!==$l&&($l=h,Bp.querySelector(".lbl").textContent=h,an&&an.setScale(`bar = ${h}`));let d=[];if(n.zoom){let v=n.zoom.factor,x=v>1,M=x?v:1/v,S=M>=1e6?Xi(Number(M.toPrecision(2))):$e(Number(M.toPrecision(2)));d.push(`<span class="badge zoom">${oe(Ue(x?q.view.zoom_in:q.view.zoom_out,{factor:"\xD7"+S}))}</span>`)}n.notToScale&&d.push(`<span class="badge">${oe(q.view.not_to_scale)}</span>`),n.illustration&&d.push(`<span class="badge">${oe(q.view.illustration)}</span>`),performance.now()<nf&&d.push(`<span class="badge">${oe(q.view.sound_note)}</span>`);let u=d.join("");Lu._html!==u&&(Lu._html=u,Lu.innerHTML=u);let p=Math.round(n.flash*100)/100;Nu._f!==p&&(Nu._f=p,Nu.style.opacity=String(p));for(let v of dr.values())v._used=!1,v._fixed=null;let _=[];if(gt&&n.cut>.5&&n.layers&&n.layers.length&&n.starVisible){let v=[];n.layers.forEach((S,g)=>{if(S.outer<.02)return;let w=S.role==="envelope"?q.view.layer_envelope:S.role==="iron"?q.view.layer_iron:Ue(S.role==="core"?q.view.layer_core:q.view.layer_shell,{fuel:xi(Cn(S.fuel))}),R=Ht.project(Ht.layerAnchor(g,S.inner,S.outer,ai),e,t);R&&v.push({key:"layer"+g,name:w,anchor:R,order:S.role==="iron"?1e3:g})}),v.sort((S,g)=>S.order-g.order);let x=Ht.project(Ht.starCenter(ai),e,t),M=n.starRadius/n.kmPerUnit*i;if(x&&e>=520){let S=v.map(I=>{let k=cr(I.key,I.name);return k._w||(k._w=k.offsetWidth,k._h=k.offsetHeight),k}),g=Math.max(...S.map(I=>I._w)),w=(S[0]?S[0]._h:24)+5,R=x.x+M*.98+26;R+g>e-8&&(R=Math.max(8,e-g-8));let P=x.y-(v.length-1)*w/2;P=Math.max(52,Math.min(t-70-v.length*w,P)),v.forEach((I,k)=>{let L=S[k];L._fixed={x:R,y:P+k*w},_.push([I.anchor.x,I.anchor.y,R,P+k*w+L._h/2])})}else v.forEach(S=>{let g=cr(S.key,S.name);g._x=S.anchor.x,g._y=S.anchor.y})}cx(_);let b=n.layout,m=(v,x,M,S)=>{let g=Ht.project(M,e,t);if(!g)return;let w=cr(v,x);w._w||(w._w=w.offsetWidth,w._h=w.offsetHeight),w._fixed={x:Math.max(6,Math.min(e-w._w-6,g.x-w._w/2)),y:Math.min(t-w._h-60,g.y+S+10)}};if(gt&&b&&b.twin!==null&&b.pairT>.6&&n.starVisible){let v=n.starRadius/n.kmPerUnit*i;m("twin",q.view.whole_label,Ht.twinCenter(ai),v),m("cut",q.view.cut_label,Ht.starCenter(ai),v)}let f=!1;if(gt&&b&&b.sun!==null&&n.starVisible){let v=Ht.project(Ht.sunCenter(ai),e,t);if(v){let x=cr("sun",b.sunDraw?q.view.sun_label:q.view.sun_tiny_label);x.classList.add("sun-tag"),x._w||(x._w=x.offsetWidth,x._h=x.offsetHeight);let M=b.sunDraw?b.sunR*i:7;x._fixed={x:Math.max(6,Math.min(e-x._w-6,v.x-x._w/2)),y:Math.max(56,v.y-M-10-x._h)},b.sunDraw||(f=!0,Wl.style.transform=`translate(${(v.x-7).toFixed(1)}px, ${(v.y-7).toFixed(1)}px)`)}}if(Wl.style.opacity=f?"1":"0",n.earthLabel){ai.set(1,0,0).applyQuaternion(Mi.quaternion).multiplyScalar(n.earthOffset/n.kmPerUnit),ai.addScaledVector(new z(0,1,0).applyQuaternion(Mi.quaternion),n.earthRadius/n.kmPerUnit*1.25);let v=Ht.project(ai,e,t);if(v){let x=cr("earth",q.view.earth_label);x._x=v.x,x._y=v.y-6}}if(n.remnant&&n.remnantAlpha>.5&&gt){let v=n.remnant==="wd"?q.endings.whitedwarf.name:q.endings.neutronstar.name;ai.set(0,1,0).applyQuaternion(Mi.quaternion).multiplyScalar(n.remnantRadius/n.kmPerUnit*1.6+.12);let x=Ht.project(ai,e,t);if(x){let M=cr("remnant",v);M._x=x.x,M._y=x.y-6}}let E=[];for(let v of dr.values())!v._used||!v._fixed||(E.push({x:v._fixed.x,y:v._fixed.y,w:v._w,h:v._h}),v.style.transform=`translate(${v._fixed.x.toFixed(1)}px, ${v._fixed.y.toFixed(1)}px)`,v.style.opacity="1");let C=[...dr.values()].filter(v=>v._used&&!v._fixed).sort((v,x)=>v._y-x._y);for(let v of C){v._w||(v._w=v.offsetWidth,v._h=v.offsetHeight);let x=v._x+10,M=v._y-v._h/2;x=Math.min(e-v._w-6,Math.max(6,x));for(let S=0;S<6;S++){let g=E.find(w=>x<w.x+w.w+4&&x+v._w+4>w.x&&M<w.y+w.h+2&&M+v._h+2>w.y);if(!g)break;M=g.y+g.h+3}E.push({x,y:M,w:v._w,h:v._h}),v.style.transform=`translate(${x.toFixed(1)}px, ${M.toFixed(1)}px)`,v.style.opacity="1"}for(let v of dr.values())v._used||(v.style.opacity="0")}var ku="",ur="",Bu="",Hp=0,hx=Ve("caption"),Gp=Ve("view-desc"),dx=Ve("view-desc-visible");function lf(){let n=gt.star;return{remnant_mass:n.ending.remnant_mass,white_dwarf_radius:fs(n),horizon_radius:{value:Number(Ji(n).toPrecision(3)),unit:"km",status:"calculated"}}}function px(){let n=fe.current;if(n.kind==="stage"){let e=n.stage;return fe.captionPhase===0?Ue(q.stage_caption,{stage:n.name,core_temperature:e.core_temperature,fuel:Cn(e.fuel),products:Ky(e.products.map(Cn))}):`${Ue(q.stage_duration,{duration:e.duration})} ${q.stages[e.id].remark}${e.note?" "+e.note:""}`}return Ue(fe.caption,lf())}function fx(n){let e=fe.current,t=gt.star,i=n.zoom?" "+Ue(n.zoom.factor>1?q.view.zoom_in:q.view.zoom_out,{factor:"\xD7"+$e(Number((n.zoom.factor>1?n.zoom.factor:1/n.zoom.factor).toPrecision(2)))})+".":"",s;if(e.kind==="stage"||e.kind==="collapse"){let r=e.kind==="stage"?e.stage:gt.lastStage.stage;s=Ue(q.view.star,{mass:t.label,stage:e.kind==="stage"?e.name:q.endings.collapse.name,color:cp(r.surface_temperature.value),radius:r.radius}),n.cut>.5&&(s+=" "+Ue(q.view.cutaway,{layers:n.layers.map(a=>a.role==="envelope"?q.view.layer_envelope:a.role==="iron"?q.view.layer_iron:Ue(a.role==="core"?q.view.layer_core:q.view.layer_shell,{fuel:Cn(a.fuel)})).join("; ")})),e.kind==="collapse"&&(s+=" "+q.view.collapse),n.layout&&e.kind==="stage"&&(n.layout.pairOn&&(s+=" "+q.view.pair),n.layout.sunOn&&(s+=" "+Ue(n.layout.sunDraw?q.view.sun:q.view.sun_tiny,{ratio:$e(r.radius.value)})))}else s=Ue(q.view[n.view]||q.view.summary,{...lf(),remnant:t.ending.remnant});return`${s}${i} Scale bar: ${$l}.`}var bi=0,mx=gs(Me.sun_surface_temperature.value);function gx(n,e){if(fe.current.kind!=="stage"||!n.starVisible){bi=0;return}let i=on.clientWidth,s=on.clientHeight,r=n.cut>.5&&i>=600&&i/s>=1.1,a=r?1:0;bi=Ki.matches?a:bi+(a-bi)*Math.min(1,e*5),Math.abs(bi-a)<.003&&(bi=a);let l=Ht.pixelsPerUnit(s),o=n.starRadius/n.kmPerUnit*l,c=n.starRadius/Me.solar_radius.value,h=c>=2,d=18,u=14,p=h?Math.min(1,(i/2-10-d)/(o*(1+2/c))):1,_=-(o*p+d+Math.max(u,2*o*p/c)/2),b=1.2,m=i-(i>=520?200:0)-48,f=h?(m-d)/(1+b+1/c):m/(1+b);h&&f/c<u&&(f=(m-d-u)/(1+b)),f=Math.min(f,2*o);let E=h?Math.max(u,f/c):0,C=(h?E+d:0)+(1+b)*f,v=28+(m-C)/2,x=v+(h?E+d:0)+f/2,M=P=>(P-i/2)/l,S=f/(2*o),g=(P,I)=>P+(I-P)*bi,w=g(p,S);n.kmPerUnit/=w;let R=Me.solar_radius.value/n.kmPerUnit;n.layout={main:g(0,M(x+b*f)),twin:bi>.01?g(0,M(x)):null,sun:h?g(_/l,M(v+E/2)):null,sunR:R,sunDraw:2*R*l>=3,sunRgb:mx,pairOn:r,sunOn:h,pairT:bi}}var zu=performance.now(),xa=0,Bl=0,Du=0,Wp=60,ba=0;function _x(n){if(Bl+=n,Du++,Bl>.5&&(Wp=Du/Bl,Bl=0,Du=0),!In||!fe||!fe.playing||pr){ba=0;return}if(Wp<aa.fps?ba+=n:ba=0,ba>aa.seconds){ba=0;let e=nn[Pn];vs-aa.step>=e.minScale-1e-6?(vs-=aa.step,_r()):Tl.indexOf(Pn)>0&&(Ln(Tl[Tl.indexOf(Pn)-1]),wi=`Graphics: ${nn[Pn].label} (lowered automatically)`,Qi())}}var Zu={freeze:!1},hr=null;function cf(n){requestAnimationFrame(cf);let e=Math.max(0,(n-zu)/1e3),t=Math.min(.1,e);if(zu=n,Zu.freeze)return;pr&&!document.hidden&&e<.5&&Ma.push(e*1e3),xa+=t*(Ki.matches?.35:1),!document.hidden&&e<.5&&_x(e);let i;hr?(i=hr.frame(0),Iu(hr.look,xa)):fe?(i=fe.frame(t),fe.beat>fr&&(fr=fe.beat,fr===gt.beats.length-1&&Kp()),fe.beat!==kp&&(kp=fe.beat,Sn()),Iu(fe.look,xa),gx(i,t)):(i=pp(),Iu(rf,xa)),Ht.update(t,xa,i),Hu&&ji.info.reset(),Ht.render();let s=on.clientWidth,r=on.clientHeight;if(ux(i,s,r),fe){an.update(),Jp.update(fe.beat,fe.p);let a=fe.held&&!fe.playing,l=a?Gl&&!an.currentDone()?ox:ax:px();l!==ku&&(ku=l,hx.innerHTML=a?l:oe(l));let o=hr?ur:fx(i);o!==ur&&(ur=o,dx.textContent=o,Hp=n);let c=`${fe.beat}|${fe.cutaway}|${i.view||""}`;c!==Bu&&!i.zoom&&!hr&&n-Hp>700&&(Bu=c,Gp.textContent!==o&&(Gp.textContent=o)),!fe.playing&&Ta.getAttribute("aria-label")==="Pause"&&Sn(),pn.update(fe.current.kind,fe.p,fe.playing,fe.current.kind==="stage"?fe.current.stage.id:null),Sa&&Sa.update(fe)}else{let a=`${q.view.start} Scale bar: ${$l}.`;a!==ur&&(ur=a,Ve("start-desc").textContent=a)}}tx();document.body.classList.add("starting");_r();var Uu=ys.get("tier");nn[Uu]?(In=!1,Ln(Uu),wi=`Graphics: ${nn[Uu].label} (chosen in the address)`):nn[Et.tier]?(In=!1,Ln(Et.tier),wi=`Graphics: ${nn[Et.tier].label} (chosen by hand)`):Ln("medium");Qi();requestAnimationFrame(n=>{zu=n,cf(n)});In?Yp(!0):Fu(!0);Qi();if("serviceWorker"in navigator&&(location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname))){let n=()=>navigator.serviceWorker.register("sw.js").catch(()=>{});document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}var vx=Hu?Op({renderer:ji,title:bn.title,tiers:nn,state:()=>({tier:Pn,auto:In,scale:vs,status:wi,benchMs:Xp}),busy:()=>pr,begin(){let n={tier:Pn,auto:In,scale:vs,playing:!!fe&&fe.playing};return In=!1,fe&&(fe.playing=!1),()=>{Ln(n.tier),vs=n.scale,_r(),In=n.auto,fe&&(fe.playing=n.playing,Sn()),Qi()}},setTier:Ln,pose(n){hr=n},makePose(n,e,t){let i=new ga(wu(n,"nuclear"));return i.goto(typeof e=="number"?e:i.beats.findIndex(s=>s.kind===e),t),i.playing=!1,i.label=`${$n.find(s=>s.id===n).label}: ${i.current.name}`,i}}):null;function yx(){let n=new Set,e=t=>{if(Array.isArray(t))t.forEach(e);else if(t&&typeof t=="object"){typeof t.source=="string"&&t.status&&n.add(t.source);for(let i in t)i!=="source"&&e(t[i])}};e($n),e(Me),Ve("about-list").innerHTML=q.about.map(t=>`<li>${oe(t)}</li>`).join(""),Ve("about-sources").innerHTML=[...n].sort().map(t=>`<li>${oe(t)}</li>`).join("")+`<li>Atomic masses: ${oe(ha._about.source)}</li><li>Origin of the elements: ${oe(Tt._about.source)} ${oe(Tt._about.license)}</li>`}function xx(n){if(!Yt[n.id])return null;let e=Ul(n.id,Ft);return e?e.answer:null}Object.defineProperties(Zu,Object.getOwnPropertyDescriptors({get director(){return fe},get run(){return gt},get panel(){return an},setTier:Ln,TIERS:nn,renderer:ji,view:Ht,startRun:Wu,get tier(){return Pn},get status(){return wi},progress:gr,answer:xx,perf:vx}));window.__sim=Zu;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
