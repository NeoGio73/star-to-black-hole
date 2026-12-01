var Gh=0,Fc=1,Wh=2;var Qa=1,$h=2,ta=3,Xs=0,$t=1,Cn=2,bs=0,na=1,qn=2,Oc=3,Bc=4,qh=5;var vi=100,Zh=101,Xh=102,Yh=103,Jh=104,Kh=200,jh=201,Qh=202,ed=203,zc=204,Hc=205,td=206,nd=207,sd=208,id=209,ad=210,rd=211,od=212,ld=213,cd=214,vo=0,yo=1,_o=2,$i=3,xo=4,bo=5,So=6,Mo=7,Vc=0,ud=1,hd=2,is=0,er=1,tr=2,nr=3,yi=4,sr=5,ir=6,ar=7;var Gc=300,_i=301,sa=302,Zo=303,Xo=304,wo=1e3,Qn=1001,To=1002,Ht=1003,dd=1004;var rr=1005;var dn=1006,Yo=1007;var Ss=1008;var Rn=1009,Wc=1010,$c=1011,ia=1012,Jo=1013,Zn=1014,Xn=1015,Dt=1016,Ko=1017,jo=1018,xi=1020,qc=35902,Zc=35899,Xc=1021,Yc=1022,Yn=1023,ys=1026,Ms=1027,Jc=1028,Qo=1029,Ys=1030,el=1031;var tl=1033,or=33776,lr=33777,cr=33778,ur=33779,nl=35840,sl=35841,il=35842,al=35843,rl=36196,ol=37492,ll=37496,cl=37488,ul=37489,hr=37490,hl=37491,dl=37808,pl=37809,fl=37810,ml=37811,gl=37812,vl=37813,yl=37814,_l=37815,xl=37816,bl=37817,Sl=37818,Ml=37819,wl=37820,Tl=37821,Al=36492,El=36494,Cl=36495,Rl=36283,Il=36284,dr=36285,Pl=36286;var Ua=2300,Ao=2301,mo=2302,Ic=2303,Pc=2400,Lc=2401,Nc=2402;var pd=3200;var Kc=0,fd=1,ws="",un="srgb",ka="srgb-linear",Fa="linear",it="srgb";var go=7680;var md=519,gd=512,vd=513,yd=514,jc=515,_d=516,xd=517,Qc=518,eu=519,bd=35044;var tu="300 es",kn=2e3,Oa=2001;function Wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $f(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sd(){let n=Ba("canvas");return n.style.display="block",n}var _h={},qi=null;function nu(...n){let e="THREE."+n.shift();qi?qi("log",e,...n):console.log(e,...n)}function Md(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=Md(n);let e="THREE."+n.shift();if(qi)qi("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=Md(n);let e="THREE."+n.shift();if(qi)qi("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function La(...n){let e=n.join(" ");e in _h||(_h[e]=!0,Ve(...n))}function wd(n,e,t){return new Promise(function(s,i){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:s()}}setTimeout(a,t)})}var Td={[vo]:vo,[_o]:So,[xo]:xo,[$i]:bo,[yo]:yo,[So]:_o,[Mo]:Mo,[bo]:$i},ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){let s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){let s=this._listeners;if(s===void 0)return;let i=s[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let s=t[e.type];if(s!==void 0){e.target=this;let i=s.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,Na=Math.PI/180,Zi=180/Math.PI;function aa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[s&255]+Qt[s>>8&255]+Qt[s>>16&255]+Qt[s>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function su(n,e){return(n%e+e)%e}function qf(n,e,t,s,i){return s+(n-e)*(i-s)/(t-e)}function Zf(n,e,t){return n!==e?(t-n)/(e-n):0}function Da(n,e,t){return(1-t)*n+t*e}function Xf(n,e,t,s){return Da(n,e,1-Math.exp(-t*s))}function Yf(n,e=1){return e-Math.abs(su(n,e*2)-e)}function Jf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Kf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qf(n,e){return n+Math.random()*(e-n)}function em(n){return n*(.5-Math.random())}function tm(n){n!==void 0&&(xh=n);let e=xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nm(n){return n*Na}function sm(n){return n*Zi}function im(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function am(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function iu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rm(n,e,t,s,i){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+s)/2),h=r((e+s)/2),d=a((e-s)/2),u=r((e-s)/2),p=a((s-e)/2),v=r((s-e)/2);switch(i){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*v,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*v,o*c);break;case"ZYZ":n.set(l*v,l*p,o*h,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function au(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(n,e){if(e.constructor===Float32Array)return n;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ed(n,e){if(e.constructor===Float32Array)return n;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Jn={DEG2RAD:Na,RAD2DEG:Zi,generateUUID:aa,clamp:Qe,euclideanModulo:su,mapLinear:qf,inverseLerp:Zf,lerp:Da,damp:Xf,pingpong:Yf,smoothstep:Jf,smootherstep:Kf,randInt:jf,randFloat:Qf,randFloatSpread:em,seededRandom:tm,degToRad:nm,radToDeg:sm,isPowerOfTwo:im,ceilPowerOfTwo:am,floorPowerOfTwo:iu,setQuaternionFromProperEuler:rm,normalize:Ed,denormalize:Ad},uu=class uu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,s=this.y,i=e.elements;return this.x=i[0]*t+i[3]*s+i[6],this.y=i[1]*t+i[4]*s+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Qe(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Qe(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let s=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*s-r*i+e.x,this.y=a*i+r*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uu.prototype.isVector2=!0;var Oe=uu,ns=class{constructor(e=0,t=0,s=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=i}static slerpFlat(e,t,s,i,a,r,o){let l=s[i+0],c=s[i+1],h=s[i+2],d=s[i+3],u=a[r+0],p=a[r+1],v=a[r+2],y=a[r+3];if(d!==y||l!==u||c!==p||h!==v){let f=l*u+c*p+h*v+d*y;f<0&&(u=-u,p=-p,v=-v,y=-y,f=-f);let g=1-o;if(f<.9995){let x=Math.acos(f),w=Math.sin(x);g=Math.sin(g*x)/w,o=Math.sin(o*x)/w,l=l*g+u*o,c=c*g+p*o,h=h*g+v*o,d=d*g+y*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+v*o,d=d*g+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,s,i,a,r){let o=s[i],l=s[i+1],c=s[i+2],h=s[i+3],d=a[r],u=a[r+1],p=a[r+2],v=a[r+3];return e[t]=o*v+h*d+l*p-c*u,e[t+1]=l*v+h*u+c*d-o*p,e[t+2]=c*v+h*p+o*u-l*d,e[t+3]=h*v-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,i){return this._x=e,this._y=t,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let s=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(s/2),h=o(i/2),d=o(a/2),u=l(s/2),p=l(i/2),v=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d-u*p*v;break;case"YXZ":this._x=u*h*d+c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d+u*p*v;break;case"ZXY":this._x=u*h*d-c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d-u*p*v;break;case"ZYX":this._x=u*h*d-c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d+u*p*v;break;case"YZX":this._x=u*h*d+c*p*v,this._y=c*p*d+u*h*v,this._z=c*h*v-u*p*d,this._w=c*h*d-u*p*v;break;case"XZY":this._x=u*h*d-c*p*v,this._y=c*p*d-u*h*v,this._z=c*h*v+u*p*d,this._w=c*h*d+u*p*v;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let s=t/2,i=Math.sin(s);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,s=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=s+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(s>o&&s>d){let p=2*Math.sqrt(1+s-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-s-d);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-s-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let s=this.angleTo(e);if(s===0)return this;let i=Math.min(1,t/s);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let s=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=s*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-s*c,this._z=a*h+r*c+s*l-i*o,this._w=r*h-s*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){let s=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(s=-s,i=-i,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+s*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+s*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hu=class hu{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,s=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6]*i,this.y=a[1]*t+a[4]*s+a[7]*i,this.z=a[2]*t+a[5]*s+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*s+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*s+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*s+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*s+a[10]*i+a[14])*r,this}applyQuaternion(e){let t=this.x,s=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*s),h=2*(o*t-a*i),d=2*(a*s-r*t);return this.x=t+l*c+r*d-o*h,this.y=s+l*h+o*c-a*d,this.z=i+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,s=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*s+a[8]*i,this.y=a[1]*t+a[5]*s+a[9]*i,this.z=a[2]*t+a[6]*s+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Qe(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let s=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-s*l,this.z=s*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Qe(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y,i=this.z-e.z;return t*t+s*s+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){let i=Math.sin(t)*e;return this.x=i*Math.sin(s),this.y=Math.cos(t)*e,this.z=i*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hu.prototype.isVector3=!0;var V=hu,hc=new V,bh=new ns,du=class du{constructor(e,t,s,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,i,a,r,o,l,c)}set(e,t,s,i,a,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,a=this.elements,r=s[0],o=s[3],l=s[6],c=s[1],h=s[4],d=s[7],u=s[2],p=s[5],v=s[8],y=i[0],f=i[3],g=i[6],x=i[1],w=i[4],S=i[7],M=i[2],A=i[5],m=i[8];return a[0]=r*y+o*x+l*M,a[3]=r*f+o*w+l*A,a[6]=r*g+o*S+l*m,a[1]=c*y+h*x+d*M,a[4]=c*f+h*w+d*A,a[7]=c*g+h*S+d*m,a[2]=u*y+p*x+v*M,a[5]=u*f+p*w+v*A,a[8]=u*g+p*S+v*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-s*a*h+s*o*l+i*a*c-i*r*l}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*a,p=c*a-r*l,v=t*d+s*u+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=d*y,e[1]=(i*c-h*s)*y,e[2]=(o*s-i*r)*y,e[3]=u*y,e[4]=(h*t-i*l)*y,e[5]=(i*a-o*t)*y,e[6]=p*y,e[7]=(s*l-c*t)*y,e[8]=(r*t-s*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,i,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(s*l,s*c,-s*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return La("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(e,t)),this}rotate(e){return La("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return La("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<9;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};du.prototype.isMatrix3=!0;var $e=du,dc=new $e,Sh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===it&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===it&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ws?Fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[ka]:{primaries:e,whitePoint:s,transfer:Fa,toXYZ:Sh,fromXYZ:Mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:s,transfer:it,toXYZ:Sh,fromXYZ:Mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var Je=om();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pi,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Pi===void 0&&(Pi=Ba("canvas")),Pi.width=e.width,Pi.height=e.height;let i=Pi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),s=Pi}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ba("canvas");t.width=e.width,t.height=e.height;let s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let i=s.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=vs(a[r]/255)*255;return s.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(vs(t[s]/255)*255):t[s]=vs(t[s]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lm=0,Xi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(pc(i[r].image)):a.push(pc(i[r]))}else a=pc(i);s.url=a}return t||(e.images[this.uuid]=s),s}};function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var cm=0,fc=new V,yn=class n extends ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,s=Qn,i=Qn,a=dn,r=Ss,o=Yn,l=Rn,c=n.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=aa(),this.name="",this.source=new Xi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let s=e[t];if(s===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&s&&i.isVector2&&s.isVector2||i&&s&&i.isVector3&&s.isVector3||i&&s&&i.isMatrix3&&s.isMatrix3?i.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wo:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wo:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Gc;yn.DEFAULT_ANISOTROPY=1;var pu=class pu{constructor(e=0,t=0,s=0,i=1){this.x=e,this.y=t,this.z=s,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,i){return this.x=e,this.y=t,this.z=s,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,s=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*s+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*s+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*s+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*s+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,i,a,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],v=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(v+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(p+1)/2,M=(g+1)/2,A=(h+u)/4,m=(d+y)/4,_=(v+f)/4;return w>S&&w>M?w<.01?(s=0,i=.707106781,a=.707106781):(s=Math.sqrt(w),i=A/s,a=m/s):S>M?S<.01?(s=.707106781,i=0,a=.707106781):(i=Math.sqrt(S),s=A/i,a=_/i):M<.01?(s=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),s=m/a,i=_/a),this.set(s,i,a,t),this}let x=Math.sqrt((f-v)*(f-v)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(f-v)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Qe(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pu.prototype.isVector4=!0;var St=pu,Co=class extends ts{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let i=s.count;for(let a=0;a<i;a++)this.textures[a]=new yn({width:e,height:t,depth:s.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=s,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends Co{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}},za=class extends yn{constructor(e=null,t=1,s=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends yn{constructor(e=null,t=1,s=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qo=class qo{constructor(e,t,s,i,a,r,o,l,c,h,d,u,p,v,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,i,a,r,o,l,c,h,d,u,p,v,y,f)}set(e,t,s,i,a,r,o,l,c,h,d,u,p,v,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=s,g[12]=i,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=v,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){let t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,s=e.elements,i=1/Li.setFromMatrixColumn(e,0).length(),a=1/Li.setFromMatrixColumn(e,1).length(),r=1/Li.setFromMatrixColumn(e,2).length();return t[0]=s[0]*i,t[1]=s[1]*i,t[2]=s[2]*i,t[3]=0,t[4]=s[4]*a,t[5]=s[5]*a,t[6]=s[6]*a,t[7]=0,t[8]=s[8]*r,t[9]=s[9]*r,t[10]=s[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,s=e.x,i=e.y,a=e.z,r=Math.cos(s),o=Math.sin(s),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=r*h,p=r*d,v=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+v*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=v+p*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,v=c*h,y=c*d;t[0]=u+y*o,t[4]=v*o-p,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=p*o-v,t[6]=y+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,v=c*h,y=c*d;t[0]=u-y*o,t[4]=-r*d,t[8]=v+p*o,t[1]=p+v*o,t[5]=r*h,t[9]=y-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,p=r*d,v=o*h,y=o*d;t[0]=l*h,t[4]=v*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,p=r*c,v=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=v*d+p,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+v,t[10]=u-y*d}else if(e.order==="XZY"){let u=r*l,p=r*c,v=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=r*h,t[9]=p*d-v,t[2]=v*d-p,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(um,e,hm)}lookAt(e,t,s){let i=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ds.crossVectors(s,wn),Ds.lengthSq()===0&&(Math.abs(s.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ds.crossVectors(s,wn)),Ds.normalize(),qr.crossVectors(wn,Ds),i[0]=Ds.x,i[4]=qr.x,i[8]=wn.x,i[1]=Ds.y,i[5]=qr.y,i[9]=wn.y,i[2]=Ds.z,i[6]=qr.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,i=t.elements,a=this.elements,r=s[0],o=s[4],l=s[8],c=s[12],h=s[1],d=s[5],u=s[9],p=s[13],v=s[2],y=s[6],f=s[10],g=s[14],x=s[3],w=s[7],S=s[11],M=s[15],A=i[0],m=i[4],_=i[8],C=i[12],R=i[1],I=i[5],N=i[9],G=i[13],P=i[2],z=i[6],J=i[10],X=i[14],D=i[3],k=i[7],Z=i[11],$=i[15];return a[0]=r*A+o*R+l*P+c*D,a[4]=r*m+o*I+l*z+c*k,a[8]=r*_+o*N+l*J+c*Z,a[12]=r*C+o*G+l*X+c*$,a[1]=h*A+d*R+u*P+p*D,a[5]=h*m+d*I+u*z+p*k,a[9]=h*_+d*N+u*J+p*Z,a[13]=h*C+d*G+u*X+p*$,a[2]=v*A+y*R+f*P+g*D,a[6]=v*m+y*I+f*z+g*k,a[10]=v*_+y*N+f*J+g*Z,a[14]=v*C+y*G+f*X+g*$,a[3]=x*A+w*R+S*P+M*D,a[7]=x*m+w*I+S*z+M*k,a[11]=x*_+w*N+S*J+M*Z,a[15]=x*C+w*G+S*X+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],v=e[3],y=e[7],f=e[11],g=e[15],x=l*p-c*u,w=o*p-c*d,S=o*u-l*d,M=r*p-c*h,A=r*u-l*h,m=r*d-o*h;return t*(y*x-f*w+g*S)-s*(v*x-f*M+g*A)+i*(v*w-y*M+g*m)-a*(v*S-y*A+f*m)}determinantAffine(){let e=this.elements,t=e[0],s=e[4],i=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-s*(a*h-o*l)+i*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=s),this}invert(){let e=this.elements,t=e[0],s=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],v=e[12],y=e[13],f=e[14],g=e[15],x=t*o-s*r,w=t*l-i*r,S=t*c-a*r,M=s*l-i*o,A=s*c-a*o,m=i*c-a*l,_=h*y-d*v,C=h*f-u*v,R=h*g-p*v,I=d*f-u*y,N=d*g-p*y,G=u*g-p*f,P=x*G-w*N+S*I+M*R-A*C+m*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return e[0]=(o*G-l*N+c*I)*z,e[1]=(i*N-s*G-a*I)*z,e[2]=(y*m-f*A+g*M)*z,e[3]=(u*A-d*m-p*M)*z,e[4]=(l*R-r*G-c*C)*z,e[5]=(t*G-i*R+a*C)*z,e[6]=(f*S-v*m-g*w)*z,e[7]=(h*m-u*S+p*w)*z,e[8]=(r*N-o*R+c*_)*z,e[9]=(s*R-t*N-a*_)*z,e[10]=(v*A-y*S+g*x)*z,e[11]=(d*S-h*A-p*x)*z,e[12]=(o*C-r*I-l*_)*z,e[13]=(t*I-s*C+i*_)*z,e[14]=(y*w-v*M-f*x)*z,e[15]=(h*M-d*w+u*x)*z,this}scale(e){let t=this.elements,s=e.x,i=e.y,a=e.z;return t[0]*=s,t[4]*=i,t[8]*=a,t[1]*=s,t[5]*=i,t[9]*=a,t[2]*=s,t[6]*=i,t[10]*=a,t[3]*=s,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,i))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let s=Math.cos(t),i=Math.sin(t),a=1-s,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+s,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+s,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,i,a,r){return this.set(1,s,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,s){let i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,u=a*c,p=a*h,v=a*d,y=r*h,f=r*d,g=o*d,x=l*c,w=l*h,S=l*d,M=s.x,A=s.y,m=s.z;return i[0]=(1-(y+g))*M,i[1]=(p+S)*M,i[2]=(v-w)*M,i[3]=0,i[4]=(p-S)*A,i[5]=(1-(u+g))*A,i[6]=(f+x)*A,i[7]=0,i[8]=(v+w)*m,i[9]=(f-x)*m,i[10]=(1-(u+y))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,s){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let a=this.determinantAffine();if(a===0)return s.set(1,1,1),t.identity(),this;let r=Li.set(i[0],i[1],i[2]).length(),o=Li.set(i[4],i[5],i[6]).length(),l=Li.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Vn.copy(this);let c=1/r,h=1/o,d=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,t.setFromRotationMatrix(Vn),s.x=r,s.y=o,s.z=l,this}makePerspective(e,t,s,i,a,r,o=kn,l=!1){let c=this.elements,h=2*a/(t-e),d=2*a/(s-i),u=(t+e)/(t-e),p=(s+i)/(s-i),v,y;if(l)v=a/(r-a),y=r*a/(r-a);else if(o===kn)v=-(r+a)/(r-a),y=-2*r*a/(r-a);else if(o===Oa)v=-r/(r-a),y=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,s,i,a,r,o=kn,l=!1){let c=this.elements,h=2/(t-e),d=2/(s-i),u=-(t+e)/(t-e),p=-(s+i)/(s-i),v,y;if(l)v=1/(r-a),y=r/(r-a);else if(o===kn)v=-2/(r-a),y=-(r+a)/(r-a);else if(o===Oa)v=-1/(r-a),y=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,s=e.elements;for(let i=0;i<16;i++)if(t[i]!==s[i])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};qo.prototype.isMatrix4=!0;var bt=qo,Li=new V,Vn=new bt,um=new V(0,0,0),hm=new V(1,1,1),Ds=new V,qr=new V,wn=new V,wh=new bt,Th=new ns,zs=class n{constructor(e=0,t=0,s=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,i=this._order){return this._x=e,this._y=t,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){let i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wh,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zs.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dm=0,Ah=new V,Ni=new ns,ds=new bt,Zr=new V,Ca=new V,pm=new V,fm=new ns,Eh=new V(1,0,0),Ch=new V(0,1,0),Rh=new V(0,0,1),Ih={type:"added"},mm={type:"removed"},Di={type:"childadded",child:null},mc={type:"childremoved",child:null},An=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new zs,s=new ns,i=new V(1,1,1);function a(){s.setFromEuler(t,!1)}function r(){t.setFromQuaternion(s,void 0,!1)}t._onChange(a),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new $e}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Ch,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Ah.copy(e).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Ch,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Zr.copy(e):Zr.set(e,t,s);let i=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Ca,Zr,this.up):ds.lookAt(Zr,Ca,this.up),this.quaternion.setFromRotationMatrix(ds),i&&(ds.extractRotation(i.matrixWorld),Ni.setFromRotationMatrix(ds),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ih),Di.child=e,this.dispatchEvent(Di),Di.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ih),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,i=this.children.length;s<i;s++){let r=this.children[s].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,s=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*s-a[8]*i,a[13]+=s-a[1]*t-a[5]*s-a[9]*i,a[14]+=i-a[2]*t-a[6]*s-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let s=0,i=t.length;s<i;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,s)}}toJSON(e){let t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),p=r(e.animations),v=r(e.nodes);o.length>0&&(s.geometries=o),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),d.length>0&&(s.shapes=d),u.length>0&&(s.skeletons=u),p.length>0&&(s.animations=p),v.length>0&&(s.nodes=v)}return s.object=i,s;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){let i=e.children[s];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new V(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var es=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},Yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let i=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,s),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&u>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,s),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,s),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let s=new es;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function gc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,s,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=s,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,s,i=Je.workingColorSpace){if(e=su(e,1),t=Qe(t,0,1),s=Qe(s,0,1),t===0)this.r=this.g=this.b=s;else{let a=s<=.5?s*(1+t):s+t-s*t,r=2*s-a;this.r=gc(r,a,e+1/3),this.g=gc(r,a,e),this.b=gc(r,a,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function s(a){a!==void 0&&parseFloat(a)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return s(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let s=Cd[e.toLowerCase()];return s!==void 0?this.setHex(s,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Je.workingToColorSpace(en.copy(this),e),Math.round(Qe(en.r*255,0,255))*65536+Math.round(Qe(en.g*255,0,255))*256+Math.round(Qe(en.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(en.copy(this),t);let s=en.r,i=en.g,a=en.b,r=Math.max(s,i,a),o=Math.min(s,i,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case s:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-s)/d+2;break;case a:l=(s-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=un){Je.workingToColorSpace(en.copy(this),e);let t=en.r,s=en.g,i=en.b;return e!==un?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(i*255)})`}offsetHSL(e,t,s){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(Xr);let s=Da(Us.h,Xr.h,t),i=Da(Us.s,Xr.s,t),a=Da(Us.l,Xr.l,t);return this.setHSL(s,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,s=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*s+a[6]*i,this.g=a[1]*t+a[4]*s+a[7]*i,this.b=a[2]*t+a[5]*s+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ke;ke.NAMES=Cd;var Ji=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zs,this.environmentIntensity=1,this.environmentRotation=new zs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new V,ps=new V,vc=new V,fs=new V,Ui=new V,ki=new V,Ph=new V,yc=new V,_c=new V,xc=new V,bc=new St,Sc=new St,Mc=new St,Bs=class n{constructor(e=new V,t=new V,s=new V){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,i){i.subVectors(s,t),Gn.subVectors(e,t),i.cross(Gn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,s,i,a){Gn.subVectors(i,t),ps.subVectors(s,t),vc.subVectors(e,t);let r=Gn.dot(Gn),o=Gn.dot(ps),l=Gn.dot(vc),c=ps.dot(ps),h=ps.dot(vc),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,v=(r*h-o*l)*u;return a.set(1-p-v,v,p)}static containsPoint(e,t,s,i){return this.getBarycoord(e,t,s,i,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,s,i,a,r,o,l){return this.getBarycoord(e,t,s,i,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,fs.x),l.addScaledVector(r,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(e,t,s,i,a,r){return bc.setScalar(0),Sc.setScalar(0),Mc.setScalar(0),bc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,s),Mc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(bc,a.x),r.addScaledVector(Sc,a.y),r.addScaledVector(Mc,a.z),r}static isFrontFacing(e,t,s,i){return Gn.subVectors(s,t),ps.subVectors(e,t),Gn.cross(ps).dot(i)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,i){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,s,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Gn.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,i,a){return n.getInterpolation(e,this.a,this.b,this.c,t,s,i,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let s=this.a,i=this.b,a=this.c,r,o;Ui.subVectors(i,s),ki.subVectors(a,s),yc.subVectors(e,s);let l=Ui.dot(yc),c=ki.dot(yc);if(l<=0&&c<=0)return t.copy(s);_c.subVectors(e,i);let h=Ui.dot(_c),d=ki.dot(_c);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(s).addScaledVector(Ui,r);xc.subVectors(e,a);let p=Ui.dot(xc),v=ki.dot(xc);if(v>=0&&p<=v)return t.copy(a);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(s).addScaledVector(ki,o);let f=h*v-p*d;if(f<=0&&d-h>=0&&p-v>=0)return Ph.subVectors(a,i),o=(d-h)/(d-h+(p-v)),t.copy(i).addScaledVector(Ph,o);let g=1/(f+y+u);return r=y*g,o=u*g,t.copy(s).addScaledVector(Ui,r).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let a=s.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Wn):Wn.fromBufferAttribute(a,r),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Yr.copy(s.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}let i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),Jr.subVectors(this.max,Ra),Fi.subVectors(e.a,Ra),Oi.subVectors(e.b,Ra),Bi.subVectors(e.c,Ra),ks.subVectors(Oi,Fi),Fs.subVectors(Bi,Oi),hi.subVectors(Fi,Bi);let t=[0,-ks.z,ks.y,0,-Fs.z,Fs.y,0,-hi.z,hi.y,ks.z,0,-ks.x,Fs.z,0,-Fs.x,hi.z,0,-hi.x,-ks.y,ks.x,0,-Fs.y,Fs.x,0,-hi.y,hi.x,0];return!wc(t,Fi,Oi,Bi,Jr)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,Fi,Oi,Bi,Jr))?!1:(Kr.crossVectors(ks,Fs),t=[Kr.x,Kr.y,Kr.z],wc(t,Fi,Oi,Bi,Jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new V,new V,new V,new V,new V,new V,new V,new V],Wn=new V,Yr=new Hs,Fi=new V,Oi=new V,Bi=new V,ks=new V,Fs=new V,hi=new V,Ra=new V,Jr=new V,Kr=new V,di=new V;function wc(n,e,t,s,i){for(let a=0,r=n.length-3;a<=r;a+=3){di.fromArray(n,a);let o=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),h=s.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new V,jr=new Oe,vm=0,Nt=class extends ts{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=bd,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[s+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,t,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this}setXYZW(e,t,s,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ed(e,this.array)}};var Va=class extends Nt{constructor(e,t,s){super(new Uint16Array(e),t,s)}};var Ga=class extends Nt{constructor(e,t,s){super(new Uint32Array(e),t,s)}};var yt=class extends Nt{constructor(e,t,s){super(new Float32Array(e),t,s)}},ym=new Hs,Ia=new V,Tc=new V,mi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let s=this.center;t!==void 0?s.copy(t):ym.setFromPoints(e).getCenter(s);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,s.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let s=Math.sqrt(t),i=(s-this.radius)*.5;this.center.addScaledVector(Ia,i/s),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Tc)),this.expandByPoint(Ia.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_m=0,Un=new bt,Ac=new An,zi=new V,Tn=new Hs,Pa=new Hs,zt=new V,Wt=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wf(e)?Ga:Va)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let a=new $e().getNormalMatrix(e);s.applyNormalMatrix(a),s.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,s){return Un.makeTranslation(e,t,s),this.applyMatrix4(Un),this}scale(e,t,s){return Un.makeScale(e,t,s),this.applyMatrix4(Un),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let s=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new yt(s,3))}else{let s=Math.min(e.length,t.count);for(let i=0;i<s;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,i=t.length;s<i;s++){let a=t[s];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let s=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(Tn.min,Pa.min),Tn.expandByPoint(zt),zt.addVectors(Tn.max,Pa.max),Tn.expandByPoint(zt)):(Tn.expandByPoint(Pa.min),Tn.expandByPoint(Pa.max))}Tn.getCenter(s);let i=0;for(let a=0,r=e.count;a<r;a++)zt.fromBufferAttribute(e,a),i=Math.max(i,s.distanceToSquared(zt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(e,c),zt.add(zi)),i=Math.max(i,s.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=t.position,i=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new Nt(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(s.count);for(let C=0;C<s.count;C++)o[C]=new V,l[C]=new V;let h=new V,d=new V,u=new V,p=new Oe,v=new Oe,y=new Oe,f=new V,g=new V;function x(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(s,C),d.fromBufferAttribute(s,R),u.fromBufferAttribute(s,I),p.fromBufferAttribute(a,C),v.fromBufferAttribute(a,R),y.fromBufferAttribute(a,I),d.sub(h),u.sub(h),v.sub(p),y.sub(p);let N=1/(v.x*y.y-y.x*v.y);isFinite(N)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(u,-v.y).multiplyScalar(N),g.copy(u).multiplyScalar(v.x).addScaledVector(d,-y.x).multiplyScalar(N),o[C].add(f),o[R].add(f),o[I].add(f),l[C].add(g),l[R].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,R=w.length;C<R;++C){let I=w[C],N=I.start,G=I.count;for(let P=N,z=N+G;P<z;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new V,M=new V,A=new V,m=new V;function _(C){A.fromBufferAttribute(i,C),m.copy(A);let R=o[C];S.copy(R),S.sub(A.multiplyScalar(A.dot(R))).normalize(),M.crossVectors(m,R);let N=M.dot(l[C])<0?-1:1;r.setXYZW(C,S.x,S.y,S.z,N)}for(let C=0,R=s.count;C<R;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let u=0,p=s.count;u<p;u++)s.setXYZ(u,0,0,0);let i=new V,a=new V,r=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let v=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,v),a.fromBufferAttribute(t,y),r.fromBufferAttribute(t,f),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(s,v),l.fromBufferAttribute(s,y),c.fromBufferAttribute(s,f),o.add(h),l.add(h),c.add(h),s.setXYZ(v,o.x,o.y,o.z),s.setXYZ(y,l.x,l.y,l.z),s.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),s.setXYZ(u+0,h.x,h.y,h.z),s.setXYZ(u+1,h.x,h.y,h.z),s.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,v=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let g=0;g<h;g++)u[v++]=c[p++]}return new Nt(u,h,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,s=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,s);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,s);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let s=this.attributes;for(let l in s){let c=s[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ec=new V,xm=new V,bm=new $e,$n=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,i){return this.normal.set(e,t,s),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){let i=Ec.subVectors(s,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){let i=e.delta(Ec),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return s===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let s=t||bm.getNormalMatrix(e),i=this.coplanarPoint(Ec).applyMatrix4(e),a=this.normal.applyMatrix3(s).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sm=0,Vs=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=na,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Hc,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let s=e[t];if(s===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(s):i&&i.isVector2&&s&&s.isVector2||i&&i.isEuler&&s&&s.isEuler||i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=i(e.textures),r=i(e.images);a.length>0&&(s.textures=a),r.length>0&&(s.images=r)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new $n().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Oe().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,s=null;if(t!==null){let i=t.length;s=new Array(i);for(let a=0;a!==i;++a)s[a]=t[a].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new V,Cc=new V,Qr=new V,eo=new V,Wa=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,s,i){Cc.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),eo.copy(this.origin).sub(Cc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Qr),o=eo.dot(this.direction),l=-eo.dot(Qr),c=eo.lengthSq(),h=Math.abs(1-r*r),d,u,p,v;if(h>0)if(d=r*l-o,u=r*o-l,v=a*h,d>=0)if(u>=-v)if(u<=v){let y=1/h;d*=y,u*=y,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Cc).addScaledVector(Qr,u),p}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let s=gs.dot(this.direction),i=gs.dot(gs)-s*s,a=e.radius*e.radius;if(i>a)return null;let r=Math.sqrt(a-i),o=s-r,l=s+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){let s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,i,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(s=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(s=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),s>r||a>i||((a>s||isNaN(s))&&(s=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),s>l||o>i)||((o>s||s!==s)&&(s=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(s>=0?s:i,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,s,i,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,u=e.y-r.y,p=e.z-r.z,v=t.x-r.x,y=t.y-r.y,f=t.z-r.z,g=s.x-r.x,x=s.y-r.y,w=s.z-r.z,S=Math.abs(l),M=Math.abs(c),A=Math.abs(h),m,_,C,R,I,N,G,P,z,J,X,D;if(S>=M&&S>=A?(C=l,N=d,z=v,D=g,l>=0?(m=c,_=h,R=u,I=p,G=y,P=f,J=x,X=w):(m=h,_=c,R=p,I=u,G=f,P=y,J=w,X=x)):M>=A?(C=c,N=u,z=y,D=x,c>=0?(m=h,_=l,R=p,I=d,G=f,P=v,J=w,X=g):(m=l,_=h,R=d,I=p,G=v,P=f,J=g,X=w)):(C=h,N=p,z=f,D=w,h>=0?(m=l,_=c,R=d,I=u,G=v,P=y,J=g,X=x):(m=c,_=l,R=u,I=d,G=y,P=v,J=x,X=g)),C===0)return null;let k=m/C,Z=_/C,$=1/C,ee=R-k*N,ve=I-Z*N,H=G-k*z,ae=P-Z*z,me=J-k*D,ge=X-Z*D,fe=me*ae-ge*H,He=ee*ge-ve*me,lt=H*ve-ae*ee;if(i){if(fe<0||He<0||lt<0)return null}else if((fe<0||He<0||lt<0)&&(fe>0||He>0||lt>0))return null;let Ee=fe+He+lt;if(Ee===0)return null;let tt=$*(fe*N+He*z+lt*D);return(Ee>0?tt<0:tt>0)?null:this.at(tt/Ee,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gs=class extends Vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lh=new bt,pi=new Wa,to=new mi,Nh=new V,no=new V,so=new V,io=new V,Rc=new V,ao=new V,Dh=new V,ro=new V,vt=class extends An{constructor(e=new Wt,t=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let i=t[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let s=this.geometry,i=s.attributes.position,a=s.morphAttributes.position,r=s.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){ao.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Rc.fromBufferAttribute(d,e),r?ao.addScaledVector(Rc,h):ao.addScaledVector(Rc.sub(t),h))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),to.copy(s.boundingSphere),to.applyMatrix4(a),pi.copy(e.ray).recast(e.near),!(to.containsPoint(pi.origin)===!1&&(pi.intersectSphere(to,Nh)===null||pi.origin.distanceToSquared(Nh)>(e.far-e.near)**2))&&(Lh.copy(a).invert(),pi.copy(e.ray).applyMatrix4(Lh),!(s.boundingBox!==null&&pi.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,s){let i,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,y=u.length;v<y;v++){let f=u[v],g=r[f.materialIndex],x=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=x,M=w;S<M;S+=3){let A=o.getX(S),m=o.getX(S+1),_=o.getX(S+2);i=oo(this,g,e,s,c,h,d,A,m,_),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=v,g=y;f<g;f+=3){let x=o.getX(f),w=o.getX(f+1),S=o.getX(f+2);i=oo(this,r,e,s,c,h,d,x,w,S),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,y=u.length;v<y;v++){let f=u[v],g=r[f.materialIndex],x=Math.max(f.start,p.start),w=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=x,M=w;S<M;S+=3){let A=S,m=S+1,_=S+2;i=oo(this,g,e,s,c,h,d,A,m,_),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=v,g=y;f<g;f+=3){let x=f,w=f+1,S=f+2;i=oo(this,r,e,s,c,h,d,x,w,S),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function Mm(n,e,t,s,i,a,r,o){let l;if(e.side===$t?l=s.intersectTriangle(r,a,i,!0,o):l=s.intersectTriangle(i,a,r,e.side===Xs,o),l===null)return null;ro.copy(o),ro.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:n}}function oo(n,e,t,s,i,a,r,o,l,c){n.getVertexPosition(o,no),n.getVertexPosition(l,so),n.getVertexPosition(c,io);let h=Mm(n,e,t,s,no,so,io,Dh);if(h){let d=new V;Bs.getBarycoord(Dh,no,so,io,d),i&&(h.uv=Bs.getInterpolatedAttribute(i,o,l,c,d,new Oe)),a&&(h.uv1=Bs.getInterpolatedAttribute(a,o,l,c,d,new Oe)),r&&(h.normal=Bs.getInterpolatedAttribute(r,o,l,c,d,new V),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Bs.getNormal(no,so,io,u.normal),h.face=u,h.barycoord=d}return h}var Io=class extends yn{constructor(e=null,t=1,s=1,i,a,r,o,l,c=Ht,h=Ht,d,u){super(null,r,o,l,c,h,i,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=new mi,wm=new Oe(.5,.5),lo=new V,gi=class{constructor(e=new $n,t=new $n,s=new $n,i=new $n,a=new $n,r=new $n){this.planes=[e,t,s,i,a,r]}set(e,t,s,i,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(s),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=kn,s=!1){let i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],p=a[7],v=a[8],y=a[9],f=a[10],g=a[11],x=a[12],w=a[13],S=a[14],M=a[15];if(i[0].setComponents(c-r,p-h,g-v,M-x).normalize(),i[1].setComponents(c+r,p+h,g+v,M+x).normalize(),i[2].setComponents(c+o,p+d,g+y,M+w).normalize(),i[3].setComponents(c-o,p-d,g-y,M-w).normalize(),s)i[4].setComponents(l,u,f,S).normalize(),i[5].setComponents(c-l,p-u,g-f,M-S).normalize();else if(i[4].setComponents(c-l,p-u,g-f,M-S).normalize(),t===kn)i[5].setComponents(c+l,p+u,g+f,M+S).normalize();else if(t===Oa)i[5].setComponents(l,u,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);let t=wm.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,s=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(s)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let s=0;s<6;s++){let i=t[s];if(lo.x=i.normal.x>0?e.max.x:e.min.x,lo.y=i.normal.y>0?e.max.y:e.min.y,lo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uh=new bt,Po=class n{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,s=this._frustums;for(let i=0;i<t.length;i++){let a=t[i];Uh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),s[i]===void 0&&(s[i]=new gi),s[i].setFromProjectionMatrix(Uh,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,s=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new gi),t[i].copy(s[i]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Lo=class extends Vs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kh=new bt,Dc=new Wa,co=new mi,uo=new V,Ki=class extends An{constructor(e=new Wt,t=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),co.copy(s.boundingSphere),co.applyMatrix4(i),co.radius+=a,e.ray.intersectsSphere(co)===!1)return;kh.copy(i).invert(),Dc.copy(e.ray).applyMatrix4(kh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=s.index,d=s.attributes.position;if(c!==null){let u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let v=u,y=p;v<y;v++){let f=c.getX(v);uo.fromBufferAttribute(d,f),Fh(uo,f,l,i,e,t,this)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let v=u,y=p;v<y;v++)uo.fromBufferAttribute(d,v),Fh(uo,v,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let i=t[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Fh(n,e,t,s,i,a,r){let o=Dc.distanceSqToPoint(n);if(o<t){let l=new V;Dc.closestPointToPoint(n,l),l.applyMatrix4(s);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var $a=class extends yn{constructor(e=[],t=_i,s,i,a,r,o,l,c,h){super(e,t,s,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var _s=class extends yn{constructor(e,t,s=Zn,i,a,r,o=Ht,l=Ht,c,h=ys,d=1){if(h!==ys&&h!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,a,r,o,l,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qa=class extends _s{constructor(e,t=Zn,s=_i,i,a,r=Ht,o=Ht,l,c=ys){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,s,i,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Za=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ji=class n extends Wt{constructor(e=1,t=1,s=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:i,heightSegments:a,depthSegments:r};let o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,p=0;v("z","y","x",-1,-1,s,t,e,r,a,0),v("z","y","x",1,-1,s,t,-e,r,a,1),v("x","z","y",1,1,e,s,t,i,r,2),v("x","z","y",1,-1,e,s,-t,i,r,3),v("x","y","z",1,-1,e,t,s,i,a,4),v("x","y","z",-1,-1,e,t,-s,i,a,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function v(y,f,g,x,w,S,M,A,m,_,C){let R=S/m,I=M/_,N=S/2,G=M/2,P=A/2,z=m+1,J=_+1,X=0,D=0,k=new V;for(let Z=0;Z<J;Z++){let $=Z*I-G;for(let ee=0;ee<z;ee++){let ve=ee*R-N;k[y]=ve*x,k[f]=$*w,k[g]=P,c.push(k.x,k.y,k.z),k[y]=0,k[f]=0,k[g]=A>0?1:-1,h.push(k.x,k.y,k.z),d.push(ee/m),d.push(1-Z/_),X+=1}}for(let Z=0;Z<_;Z++)for(let $=0;$<m;$++){let ee=u+$+z*Z,ve=u+$+z*(Z+1),H=u+($+1)+z*(Z+1),ae=u+($+1)+z*Z;l.push(ee,ve,ae),l.push(ve,H,ae),D+=6}o.addGroup(p,D,C),p+=D,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xa=class n extends Wt{constructor(e=1,t=32,s=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:s,thetaLength:i},t=Math.max(3,t);let a=[],r=[],o=[],l=[],c=new V,h=new Oe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=s+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var xs=class n extends Wt{constructor(e=1,t=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:i};let a=e/2,r=t/2,o=Math.floor(s),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],v=[],y=[],f=[];for(let g=0;g<h;g++){let x=g*u-r;for(let w=0;w<c;w++){let S=w*d-a;v.push(S,-x,0),y.push(0,0,1),f.push(w/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let w=x+c*g,S=x+c*(g+1),M=x+1+c*(g+1),A=x+1+c*g;p.push(w,S,A),p.push(S,M,A)}this.setIndex(p),this.setAttribute("position",new yt(v,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ya=class n extends Wt{constructor(e=.5,t=1,s=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:i,thetaStart:a,thetaLength:r},s=Math.max(3,s),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,p=new V,v=new Oe;for(let y=0;y<=i;y++){for(let f=0;f<=s;f++){let g=a+f/s*r;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}d+=u}for(let y=0;y<i;y++){let f=y*(s+1);for(let g=0;g<s;g++){let x=g+f,w=x,S=x+s+1,M=x+s+2,A=x+1;o.push(w,S,A),o.push(S,M,A)}}this.setIndex(o),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ss=class n extends Wt{constructor(e=1,t=32,s=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));let l=Math.min(r+o,Math.PI),c=0,h=[],d=new V,u=new V,p=[],v=[],y=[],f=[];for(let g=0;g<=s;g++){let x=[],w=g/s,S=r+w*o,M=e*Math.cos(S),A=Math.sqrt(e*e-M*M),m=0;g===0&&r===0?m=.5/t:g===s&&l===Math.PI&&(m=-.5/t);for(let _=0;_<=t;_++){let C=_/t,R=i+C*a;d.x=-A*Math.cos(R),d.y=M,d.z=A*Math.sin(R),v.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),f.push(C+m,1-w),x.push(c++)}h.push(x)}for(let g=0;g<s;g++)for(let x=0;x<t;x++){let w=h[g][x+1],S=h[g][x],M=h[g+1][x],A=h[g+1][x+1];(g!==0||r>0)&&p.push(w,S,A),(g!==s-1||l<Math.PI)&&p.push(S,M,A)}this.setIndex(p),this.setAttribute("position",new yt(v,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function bi(n){let e={};for(let t in n){e[t]={};for(let s in n[t]){let i=n[t][s];if(Oh(i))i.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=i.clone();else if(Array.isArray(i))if(Oh(i[0])){let a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();e[t][s]=a}else e[t][s]=i.slice();else e[t][s]=i}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let s=bi(n[t]);for(let i in s)e[i]=s[i]}return e}function Oh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ru(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Ts={clone:bi,merge:tn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends Vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let s={};for(let i in this.extensions)this.extensions[i]===!0&&(s[i]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let s in e.uniforms){let i=e.uniforms[s];switch(this.uniforms[s]={},i.type){case"t":this.uniforms[s].value=t[i.value]||null;break;case"c":this.uniforms[s].value=new ke().setHex(i.value);break;case"v2":this.uniforms[s].value=new Oe().fromArray(i.value);break;case"v3":this.uniforms[s].value=new V().fromArray(i.value);break;case"v4":this.uniforms[s].value=new St().fromArray(i.value);break;case"m3":this.uniforms[s].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[s].value=new bt().fromArray(i.value);break;default:this.uniforms[s].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qi=class extends rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var No=class extends Vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends Vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hi(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ho(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ws=class{constructor(e,t,s,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(s),this.sampleValues=t,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,s=this._cachedIndex,i=t[s],a=t[s-1];n:{e:{let r;t:{s:if(!(e<i)){for(let o=s+2;;){if(i===void 0){if(e<a)break s;return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===o)break;if(a=i,i=t[++s],e<i)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(s=2,a=o);for(let l=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(i=a,a=t[--s-1],e>=a)break e}r=s,s=0;break t}break n}for(;s<r;){let o=s+r>>>1;e<t[o]?r=o:s=o+1}if(i=t[s],a=t[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,i)}return this.interpolate_(s,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=s[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends Ws{constructor(e,t,s,i){super(e,t,s,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,s){let i=this.parameterPositions,a=e-2,r=e+1,o=i[a],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:a=e,o=2*t-s;break;case Nc:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=s}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:r=e,l=2*s-t;break;case Nc:r=1,l=s+i[1]-i[0];break;default:r=e-1,l=t}let c=(s-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-s),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(s-t)/(i-t),y=v*v,f=y*v,g=-u*f+2*u*y-u*v,x=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*v+1,w=(-1-p)*f+(1.5+p)*y+.5*v,S=p*f-p*y;for(let M=0;M!==o;++M)a[M]=g*r[h+M]+x*r[c+M]+w*r[l+M]+S*r[d+M];return a}},ko=class extends Ws{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(s-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)a[u]=r[c+u]*d+r[l+u]*h;return a}},Fo=class extends Ws{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Oo=class extends Ws{interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(s-t)/(i-t),y=1-v;for(let f=0;f!==o;++f)a[f]=r[c+f]*y+r[l+f]*v;return a}let u=o*2,p=e-1;for(let v=0;v!==o;++v){let y=r[c+v],f=r[l+v],g=p*u+v*2,x=d[g],w=d[g+1],S=e*u+v*2,M=h[S],A=h[S+1],m=Rm(s,t,x,M,i);a[v]=Rd(m,y,w,A,f)}return a}};function Rd(n,e,t,s,i){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*s+n*n*n*i}function Cm(n,e,t,s,i){let a=1-n;return 3*a*a*(t-e)+6*a*n*(s-t)+3*n*n*(i-s)}function Rm(n,e,t,s,i){let a=(n-e)/(i-e);for(let r=0;r<8;r++){let o=Rd(a,e,t,s,i)-n;if(Math.abs(o)<1e-10)break;let l=Cm(a,e,t,s,i);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var En=class{constructor(e,t,s,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hi(t,this.TimeBufferType),this.values=Hi(s,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,s;if(t.toJSON!==this.toJSON)s=t.toJSON(e);else{s={name:e.name,times:Hi(e.times,Array),values:Hi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(s.interpolation=i),ho(e.settings)&&(s.settings={inTangents:Hi(e.settings.inTangents,Array),outTangents:Hi(e.settings.outTangents,Array)})}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ua:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return Ve("KeyframeTrack:",s),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]+=e;ho(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let s=0,i=t.length;s!==i;++s)t[s]*=e;ho(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}trim(e,t){let s=this.times,i=s.length,a=0,r=i-1;for(;a!==i&&s[a]<e;)++a;for(;r!==-1&&s[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=s.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,i=this.values,a=s.length;a===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=s[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){We("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&$f(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),s=this.getValueSize(),i=this.getInterpolation()===mo,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*s,u=d-s,p=d+s;for(let v=0;v!==s;++v){let y=t[d+v];if(y!==t[u+v]||y!==t[p+v]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*s,u=r*s;for(let p=0;p!==s;++p)t[u+p]=t[d+p]}++r}}if(a>0){e[r]=e[a];for(let o=a*s,l=r*s,c=0;c!==s;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*s)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),s=this.constructor,i=new s(this.name,e,t);return i.createInterpolant=this.createInterpolant,ho(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Bh(n,e){for(let t=0,s=n.length;t!==s;t+=2)n[t]+=e}function zh(n,e){for(let t=0,s=n.length;t!==s;t+=2)n[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ao;var $s=class extends En{constructor(e,t,s){super(e,t,s)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Ua;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends En{constructor(e,t,s,i){super(e,t,s,i)}};Bo.prototype.ValueTypeName="color";var zo=class extends En{constructor(e,t,s,i){super(e,t,s,i)}};zo.prototype.ValueTypeName="number";var Ho=class extends Ws{constructor(e,t,s,i){super(e,t,s,i)}interpolate_(e,t,s,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(s-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)ns.slerpFlat(a,0,r,c-o,r,c,l);return a}},Ja=class extends En{constructor(e,t,s,i){super(e,t,s,i)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends En{constructor(e,t,s){super(e,t,s)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ua;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends En{constructor(e,t,s,i){super(e,t,s,i)}};Vo.prototype.ValueTypeName="vector";var Go=class{constructor(e,t,s){let i=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new Go,Wo=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let s=this;return new Promise(function(i,a){s.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=new V,fo=new ns,jn=new V,Ka=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(po,fo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,fo,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){super.updateWorldMatrix(e,t,s),this.matrixWorld.decompose(po,fo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,fo,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new V,Hh=new Oe,Vh=new Oe,hn=class extends Ka{constructor(e=50,t=1,s=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Vh),t.subVectors(Vh,Hh)}setViewOffset(e,t,s,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,s=2*t,i=this.aspect*s,a=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*s/c,i*=r.width/l,s*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zs=class extends Ka{constructor(e=-1,t=1,s=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=s-e,r=s+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Vi=-90,Gi=1,ea=class extends An{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(Vi,Gi,e,t);i.layers=this.layers,this.add(i);let a=new hn(Vi,Gi,e,t);a.layers=this.layers,this.add(a);let r=new hn(Vi,Gi,e,t);r.layers=this.layers,this.add(r);let o=new hn(Vi,Gi,e,t);o.layers=this.layers,this.add(o);let l=new hn(Vi,Gi,e,t);l.layers=this.layers,this.add(l);let c=new hn(Vi,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[s,i,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===kn)s.up.set(0,1,0),s.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oa)s.up.set(0,-1,0),s.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(s,0,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(s,1,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(s,2,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(s,3,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,4,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),s.texture.mipmapsAutoUpdate=y,e.setRenderTarget(s,5,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=v,s.texture.needsPMREMUpdate=!0}},$o=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ja=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Im.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Im(){this._document.hidden===!1&&this.reset()}var ou="\\[\\]\\.:\\/",Pm=new RegExp("["+ou+"]","g"),lu="[^"+ou+"]",Lm="[^"+ou.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",lu),Dm=/(WCOD+)?/.source.replace("WCOD",Lm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),Fm=new RegExp("^"+Nm+Dm+Um+km+"$"),Om=["material","materials","bones","map"],Uc=class{constructor(e,t,s){let i=s||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let s=this._targetGroup.nCachedObjects_,i=this._bindings[s];i!==void 0&&i.getValue(e,t)}setValue(e,t){let s=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=s.length;i!==a;++i)s[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].unbind()}},gt=class n{constructor(e,t,s){this.path=t,this.parsedPath=s||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,s){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,s):new n(e,t,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pm,"")}static parseTrackName(e){let t=Fm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=s.nodeName&&s.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=s.nodeName.substring(i+1);Om.indexOf(a)!==-1&&(s.nodeName=s.nodeName.substring(0,i),s.objectName=a)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(t);if(s!==void 0)return s}if(e.children){let s=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=s(o.children);if(l)return l}return null},i=s(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)e[t++]=s[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let s=this.resolvedProperty;for(let i=0,a=s.length;i!==a;++i)s[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,s=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=t.objectIndex;switch(s){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Uc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);var fu=class fu{constructor(e,t,s,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=s,a[3]=i,this}};fu.prototype.isMatrix2=!0;var kc=fu;function cu(n,e,t,s){let i=Bm(s);switch(t){case Xc:return n*e;case Jc:return n*e/i.components*i.byteLength;case Qo:return n*e/i.components*i.byteLength;case Ys:return n*e*2/i.components*i.byteLength;case el:return n*e*2/i.components*i.byteLength;case Yc:return n*e*3/i.components*i.byteLength;case Yn:return n*e*4/i.components*i.byteLength;case tl:return n*e*4/i.components*i.byteLength;case or:case lr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cr:case ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(n,16)*Math.max(e,8)/4;case nl:case il:return Math.max(n,8)*Math.max(e,8)/2;case rl:case ol:case cl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:case hr:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Al:case El:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rl:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dr:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bm(n){switch(n){case Rn:case Wc:return{byteLength:1,components:1};case ia:case $c:case Dt:return{byteLength:2,components:1};case Ko:case jo:return{byteLength:2,components:4};case Zn:case Jo:case Xn:return{byteLength:4,components:1};case qc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jd(){let n=null,e=!1,t=null,s=null;function i(a,r){s=n.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(s=n.requestAnimationFrame(i),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Hm(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function s(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<d.length;p++){let v=d[u],y=d[p];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,v=d.length;p<v;p++){let y=d[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,zg=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,pv=`#define TOON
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
}`,fv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Vm,alphahash_pars_fragment:Gm,alphamap_fragment:Wm,alphamap_pars_fragment:$m,alphatest_fragment:qm,alphatest_pars_fragment:Zm,aomap_fragment:Xm,aomap_pars_fragment:Ym,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:eg,iridescence_fragment:tg,bumpmap_pars_fragment:ng,clipping_planes_fragment:sg,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:ag,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:ug,common:hg,defaultnormal_vertex:dg,displacementmap_pars_vertex:pg,displacementmap_vertex:fg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:vg,colorspace_pars_fragment:yg,envmap_fragment:_g,envmap_common_pars_fragment:xg,envmap_pars_fragment:bg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Ng,envmap_vertex:Mg,fog_vertex:wg,fog_pars_vertex:Tg,fog_fragment:Ag,fog_pars_fragment:Eg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Pg,lights_pars_begin:Lg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ug,lights_phong_fragment:kg,lights_phong_pars_fragment:Fg,lights_physical_fragment:Og,lights_physical_pars_fragment:Bg,lights_fragment_begin:zg,lights_fragment_maps:Hg,lights_fragment_end:Vg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Zg,map_fragment:Xg,map_pars_fragment:Yg,map_particle_fragment:Jg,map_particle_pars_fragment:Kg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:e0,morphcolor_vertex:t0,morphnormal_vertex:n0,morphtarget_pars_vertex:s0,morphtarget_vertex:i0,normal_fragment_begin:a0,normal_fragment_maps:r0,normal_pars_fragment:o0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:f0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:v0,project_vertex:y0,dithering_fragment:_0,dithering_pars_fragment:x0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:w0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:E0,skinning_pars_vertex:C0,skinning_vertex:R0,skinnormal_vertex:I0,specularmap_fragment:P0,specularmap_pars_fragment:L0,tonemapping_fragment:N0,tonemapping_pars_fragment:D0,transmission_fragment:U0,transmission_pars_fragment:k0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:H0,background_frag:V0,backgroundCube_vert:G0,backgroundCube_frag:W0,cube_vert:$0,cube_frag:q0,depth_vert:Z0,depth_frag:X0,distance_vert:Y0,distance_frag:J0,equirect_vert:K0,equirect_frag:j0,linedashed_vert:Q0,linedashed_frag:ev,meshbasic_vert:tv,meshbasic_frag:nv,meshlambert_vert:sv,meshlambert_frag:iv,meshmatcap_vert:av,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:uv,meshphysical_vert:hv,meshphysical_frag:dv,meshtoon_vert:pv,meshtoon_frag:fv,points_vert:mv,points_frag:gv,shadow_vert:vv,shadow_frag:yv,sprite_vert:_v,sprite_frag:xv},Te={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},rs={basic:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:tn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:tn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:tn([Te.points,Te.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:tn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:tn([Te.common,Te.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:tn([Te.sprite,Te.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:tn([Te.common,Te.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:tn([Te.lights,Te.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};rs.physical={uniforms:tn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Ll={r:0,b:0,g:0},bv=new bt,Qd=new $e;Qd.set(-1,0,0,0,1,0,0,0,1);function Sv(n,e,t,s,i,a){let r=new ke(0),o=i===!0?0:1,l,c,h=null,d=0,u=null;function p(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let S=x.backgroundBlurriness>0;w=e.get(w,S)}return w}function v(x){let w=!1,S=p(x);S===null?f(r,o):S&&S.isColor&&(f(S,1),w=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,w){let S=p(w);S&&S.isCubeTexture?(c===void 0&&(c=new vt(new ji(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:bi(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qd),c.material.toneMapped=Je.getTransfer(S.colorSpace)!==it,(h!==S||d!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new vt(new xs(2,2),new rt({name:"BackgroundMaterial",uniforms:bi(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Je.getTransfer(S.colorSpace)!==it,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,w){x.getRGB(Ll,ru(n)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,w,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,w=1){r.set(x),o=w,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,f(r,o)},render:v,addToRenderList:y,dispose:g}}function Mv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},i=u(null),a=i,r=!1;function o(I,N,G,P,z){let J=!1,X=d(I,P,G,N);a!==X&&(a=X,c(a.object)),J=p(I,P,G,z),J&&v(I,P,G,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,S(I,N,G,P),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,N,G,P){let z=P.wireframe===!0,J=s[N.id];J===void 0&&(J={},s[N.id]=J);let X=I.isInstancedMesh===!0?I.id:0,D=J[X];D===void 0&&(D={},J[X]=D);let k=D[G.id];k===void 0&&(k={},D[G.id]=k);let Z=k[z];return Z===void 0&&(Z=u(l()),k[z]=Z),Z}function u(I){let N=[],G=[],P=[];for(let z=0;z<t;z++)N[z]=0,G[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,N,G,P){let z=a.attributes,J=N.attributes,X=0,D=G.getAttributes();for(let k in D)if(D[k].location>=0){let $=z[k],ee=J[k];if(ee===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),$===void 0||$.attribute!==ee||ee&&$.data!==ee.data)return!0;X++}return a.attributesNum!==X||a.index!==P}function v(I,N,G,P){let z={},J=N.attributes,X=0,D=G.getAttributes();for(let k in D)if(D[k].location>=0){let $=J[k];$===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let ee={};ee.attribute=$,$&&$.data&&(ee.data=$.data),z[k]=ee,X++}a.attributes=z,a.attributesNum=X,a.index=P}function y(){let I=a.newAttributes;for(let N=0,G=I.length;N<G;N++)I[N]=0}function f(I){g(I,0)}function g(I,N){let G=a.newAttributes,P=a.enabledAttributes,z=a.attributeDivisors;G[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),z[I]!==N&&(n.vertexAttribDivisor(I,N),z[I]=N)}function x(){let I=a.newAttributes,N=a.enabledAttributes;for(let G=0,P=N.length;G<P;G++)N[G]!==I[G]&&(n.disableVertexAttribArray(G),N[G]=0)}function w(I,N,G,P,z,J,X){X===!0?n.vertexAttribIPointer(I,N,G,z,J):n.vertexAttribPointer(I,N,G,P,z,J)}function S(I,N,G,P){y();let z=P.attributes,J=G.getAttributes(),X=N.defaultAttributeValues;for(let D in J){let k=J[D];if(k.location>=0){let Z=z[D];if(Z===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let $=Z.normalized,ee=Z.itemSize,ve=e.get(Z);if(ve===void 0)continue;let H=ve.buffer,ae=ve.type,me=ve.bytesPerElement,ge=ae===n.INT||ae===n.UNSIGNED_INT||Z.gpuType===Jo;if(Z.isInterleavedBufferAttribute){let fe=Z.data,He=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,lt=Z.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ee=0;Ee<k.locationSize;Ee++)g(k.location+Ee,fe.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ee=0;Ee<k.locationSize;Ee++)f(k.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,H);for(let Ee=0;Ee<k.locationSize;Ee++)w(k.location+Ee,ee/k.locationSize,ae,$,He*me,(lt+ee/k.locationSize*Ee)*me,ge)}else{if(Z.isInstancedBufferAttribute){for(let fe=0;fe<k.locationSize;fe++)g(k.location+fe,Z.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let fe=0;fe<k.locationSize;fe++)f(k.location+fe);n.bindBuffer(n.ARRAY_BUFFER,H);for(let fe=0;fe<k.locationSize;fe++)w(k.location+fe,ee/k.locationSize,ae,$,ee*me,ee/k.locationSize*fe*me,ge)}}else if(X!==void 0){let $=X[D];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(k.location,$);break;case 3:n.vertexAttrib3fv(k.location,$);break;case 4:n.vertexAttrib4fv(k.location,$);break;default:n.vertexAttrib1fv(k.location,$)}}}}x()}function M(){C();for(let I in s){let N=s[I];for(let G in N){let P=N[G];for(let z in P){let J=P[z];for(let X in J)h(J[X].object),delete J[X];delete P[z]}}delete s[I]}}function A(I){if(s[I.id]===void 0)return;let N=s[I.id];for(let G in N){let P=N[G];for(let z in P){let J=P[z];for(let X in J)h(J[X].object),delete J[X];delete P[z]}}delete s[I.id]}function m(I){for(let N in s){let G=s[N];for(let P in G){let z=G[P];if(z[I.id]===void 0)continue;let J=z[I.id];for(let X in J)h(J[X].object),delete J[X];delete z[I.id]}}}function _(I){for(let N in s){let G=s[N],P=I.isInstancedMesh===!0?I.id:0,z=G[P];if(z!==void 0){for(let J in z){let X=z[J];for(let D in X)h(X[D].object),delete X[D];delete z[J]}delete G[P],Object.keys(G).length===0&&delete s[N]}}}function C(){R(),r=!0,a!==i&&(a=i,c(a.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:f,disableUnusedAttributes:x}}function wv(n,e,t){let s;function i(l){s=l}function a(l,c){n.drawArrays(s,l,c),t.update(c,s,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(s,l,c,h),t.update(c,s,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Tv(n,e,t,s){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(m){return!(m!==Yn&&s.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let _=m===Dt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Rn&&m!==Xn&&!_&&s.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:S,maxSamples:M,samples:A}}function Av(n){let e=this,t=null,s=0,i=!1,a=!1,r=new $n,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||s!==0||i;return i=u,s=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,g=n.get(d);if(!i||v===null||v.length===0||a&&!f)a?h(null):c();else{let x=a?0:s,w=x*4,S=g.clippingState||null;l.value=S,S=h(v,u,w,p);for(let M=0;M!==w;++M)S[M]=t[M];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function h(d,u,p,v){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,v!==!0||f===null){let g=p+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<g)&&(f=new Float32Array(g));for(let w=0,S=p;w!==y;++w,S+=4)r.copy(d[w]).applyMatrix4(x,o),r.normal.toArray(f,S),f[S+3]=r.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var mr=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let s={width:e,height:e,depth:1},i=[s,s,s,s,s,s];this.texture=new $a(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ji(5,5,5),a=new rt({name:"CubemapFromEquirect",uniforms:bi(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$t,blending:bs});a.uniforms.tEquirect.value=t;let r=new vt(i,a),o=t.minFilter;return t.minFilter===Ss&&(t.minFilter=dn),new ea(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,s=!0,i=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,s,i);e.setRenderTarget(a)}},Pd=256,Ev=3,Cv=20,ep=256,tp=16,Rv=3,Iv=new V,Pv=new ke,Dl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ea(1,10,null),this._boxMesh=new vt(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,s=.1,i=100,a={}){let{size:r=256,position:o=Iv}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Pv));let f=new ea(s,i,h);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=v,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pd,iu(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===sa?this._setSize(e.image.length===0?Pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let s=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){let e=this._cubeSize,t=Ld(e,!1,!1),s=Math.log2(e)-Ev;for(let i=0;i<=s;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==t||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Ld(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,s){let i=this._boxMesh,a=this._cubeCamera;i.material=s,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_i||e.mapping===sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lv(),this._integrationMaterial=Nv());let t=this._cubeSize,s=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/tp);for(let r=0;r<=s;r++){let o=n.lodToRoughness(r,s);if(r>s-Rv)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ep*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dv());let s=this._blurMaterial,i=s.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._renderCube(e,0,s),i.envMap.value=e.texture,this._renderCube(a,0,s)}};function Ld(n,e,t){return new mr(n,{minFilter:Ss,generateMipmaps:e,type:Dt,colorSpace:ka,depthBuffer:t})}function gr(n,e,t){return new rt({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:$t,blending:bs,depthTest:!1,depthWrite:!1})}function Lv(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nv(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dv(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Nd(){return gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Dd(){return gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Uv(n){let e=new WeakMap,t=new WeakMap,s=null;function i(u,p=!1){return u==null?null:p?r(u):a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===Zo||p===Xo)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let y=new mr(v.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===Zo||p===Xo,y=p===_i||p===sa;if(v||y){let f=t.get(u),g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return s===null&&(s=new Dl(n)),f=v?s.fromEquirectangular(u,f):s.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let x=u.image;return v&&x&&x.height>0||y&&x&&l(x)?(s===null&&(s=new Dl(n)),f=v?s.fromEquirectangular(u):s.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===Zo?u.mapping=_i:p===Xo&&(u.mapping=sa),u}function l(u){let p=0,v=6;for(let y=0;y<v;y++)u[y]!==void 0&&p++;return p===v}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:i,dispose:d}}function kv(n){let e={};function t(s){if(e[s]!==void 0)return e[s];let i=n.getExtension(s);return e[s]=i,i}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){let i=t(s);return i===null&&La("WebGLRenderer: "+s+" extension not supported."),i}}}function Fv(n,e,t,s){let i={},a=new WeakMap,r=new FinalizationRegistry(v=>delete i[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let f in v.attributes)e.remove(v.attributes[f]);v.removeEventListener("dispose",o),delete i[v.id],r.unregister(v);let y=a.get(v);y&&(e.remove(y),a.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function h(v){let y=v.attributes;for(let f in y)e.update(y[f],n.ARRAY_BUFFER)}function d(v){let y=v.index,f=v.attributes.position,g=0;if(f===void 0)return;let x=y!==null?y.array.length:f.array.length/3-1,w=f.count>=65535?Ga:Va,S=new w(Math.ceil(x/3)*6,1),M=S.array;if(y!==null){let m=y.array;g=y.version;for(let _=0,C=0;_<x;_+=3){let R=m[_+0],I=m[_+1],N=m[_+2];M[C++]=R,M[C++]=I,M[C++]=I,M[C++]=N,M[C++]=N,M[C++]=R}}else{g=f.version;for(let m=0,_=0;m<x;m+=3){let C=m+0,R=m+1,I=m+2;M[_++]=C,M[_++]=R,M[_++]=R,M[_++]=I,M[_++]=I,M[_++]=C}}S.version=g;let A=a.get(v);A&&e.remove(A),a.set(v,S)}function u(v){let y=a.get(v);if(y){let f=v.index;f!==null&&y.version<f.version&&d(v)}else d(v);return a.get(v)}function p(){for(let v in i){let y=i[v].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Ov(n,e,t){let s;function i(d){s=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){n.drawElements(s,u,a,d*r),t.update(u,s,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(s,u,a,d*r,p),t.update(u,s,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,u,0,a,d,0,p);let y=0;for(let f=0;f<p;f++)y+=u[f];t.update(y,s,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:We("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:s}}function zv(n,e,t){let s=new WeakMap,i=new St;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=s.get(o);if(u===void 0||u.count!==d){let C=function(){m.dispose(),s.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;p===!0&&(w=1),v===!0&&(w=2),y===!0&&(w=3);let S=o.attributes.position.count*w,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*M*4*d),m=new za(A,S,M,d);m.type=Xn,m.needsUpdate=!0;let _=w*4;for(let R=0;R<d;R++){let I=f[R],N=g[R],G=x[R],P=S*M*4*R;for(let z=0;z<I.count;z++){let J=z*_;p===!0&&(i.fromBufferAttribute(I,z),A[P+J+0]=i.x,A[P+J+1]=i.y,A[P+J+2]=i.z,A[P+J+3]=0),v===!0&&(i.fromBufferAttribute(N,z),A[P+J+4]=i.x,A[P+J+5]=i.y,A[P+J+6]=i.z,A[P+J+7]=0),y===!0&&(i.fromBufferAttribute(G,z),A[P+J+8]=i.x,A[P+J+9]=i.y,A[P+J+10]=i.z,A[P+J+11]=G.itemSize===4?i.w:1)}}u={count:d,texture:m,size:new Oe(S,M)},s.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function Hv(n,e,t,s,i){let a=new WeakMap;function r(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),s.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Vv={[er]:"LINEAR_TONE_MAPPING",[tr]:"REINHARD_TONE_MAPPING",[nr]:"CINEON_TONE_MAPPING",[yi]:"ACES_FILMIC_TONE_MAPPING",[ir]:"AGX_TONE_MAPPING",[ar]:"NEUTRAL_TONE_MAPPING",[sr]:"CUSTOM_TONE_MAPPING"};function Gv(n,e,t,s,i,a){let r=new Tt(e,t,{type:n,depthBuffer:i,stencilBuffer:a,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let d=new Qi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,d),p=new Zs(-1,1,1,-1,0,1),v=null,y=null,f=!1,g,x=null,w=[],S=!1;this.setSize=function(M,A){r.setSize(M,A),o!==null&&o.setSize(M,A),l!==null&&l.setSize(M,A);for(let m=0;m<w.length;m++){let _=w[m];_.setSize&&_.setSize(M,A)}},this.setEffects=function(M){w=M,S=w.length>0&&w[0].isRenderPass===!0;let A=r.width,m=r.height;w.length>0&&o===null&&(o=new Tt(A,m,{type:Dt,depthBuffer:!1,stencilBuffer:!1}),l=new Tt(A,m,{type:Dt,depthBuffer:!1,stencilBuffer:!1}));let _=i===!0&&w.some(C=>C.needsDepthTexture===!0);_!==(r.depthTexture!==null)&&(_===!0&&c===null&&(c=new _s(A,m),a===!0&&(c.format=Ms,c.type=xi)),r.dispose(),r.depthTexture=_?c:null,r.resolveDepthBuffer=_,r.storeMultisampledDepthBuffer=_);for(let C=0;C<w.length;C++){let R=w[C];R.setSize&&R.setSize(A,m),_&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,A){if(f||M.toneMapping===is&&w.length===0)return!1;if(x=A,A!==null){let m=A.width,_=A.height;(r.width!==m||r.height!==_)&&this.setSize(m,_)}return S===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=is,!0},this.hasRenderPass=function(){return S},this.end=function(M,A){M.toneMapping=g,f=!0;let m=r,_=o;for(let C=0;C<w.length;C++){let R=w[C];R.enabled!==!1&&(R.render(M,_,m,A),R.needsSwap!==!1&&(m=_,_=_===o?l:o))}if(v!==M.outputColorSpace||y!==M.toneMapping){v=M.outputColorSpace,y=M.toneMapping,d.defines={},Je.getTransfer(v)===it&&(d.defines.SRGB_TRANSFER="");let C=Vv[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=m.texture,M.setRenderTarget(x),M.render(u,p),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var np=new yn,sp=new _s(1,1),ip=new qa(1),ap=new za,rp=new Ro,op=new $a,Ud=[],kd=[],Fd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function oa(n,e,t){let s=n[0];if(s<=0||s>0)return n;let i=e*t,a=Ud[i];if(a===void 0&&(a=new Float32Array(i),Ud[i]=a),e!==0){s.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,s=n.length;t<s;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,s=e.length;t<s;t++)n[t]=e[t]}function kl(n,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let s=0;s!==e;++s)t[s]=n.allocateTextureUnit();return t}function Wv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function Xv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,s))return;Bd.set(s),n.uniformMatrix2fv(this.addr,!1,Bd),kt(t,s)}}function Yv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,s))return;Od.set(s),n.uniformMatrix3fv(this.addr,!1,Od),kt(t,s)}}function Jv(n,e){let t=this.cache,s=e.elements;if(s===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ut(t,s))return;Fd.set(s),n.uniformMatrix4fv(this.addr,!1,Fd),kt(t,s)}}function Kv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function ty(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Fl(n){return n.version===0&&(n.compareFunction=eu,n.needsUpdate=!0),n}function ay(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i);let a;this.type===n.SAMPLER_2D_SHADOW?a=Fl(sp):a=np,t.setTexture2D(e||a,i)}function ry(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture3D(e||rp,i)}function oy(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Fl(ip):a=op,t.setTextureCube(e||a,i)}function ly(n,e,t){let s=this.cache,i=t.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),t.setTexture2DArray(e||ap,i)}function cy(n){switch(n){case 5126:return Wv;case 35664:return $v;case 35665:return qv;case 35666:return Zv;case 35674:return Xv;case 35675:return Yv;case 35676:return Jv;case 5124:case 35670:return Kv;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return sy;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}function uy(n,e){n.uniform1fv(this.addr,e)}function hy(n,e){let t=oa(e,this.size,2);n.uniform2fv(this.addr,t)}function dy(n,e){let t=oa(e,this.size,3);n.uniform3fv(this.addr,t)}function py(n,e){let t=oa(e,this.size,4);n.uniform4fv(this.addr,t)}function fy(n,e){let t=oa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function my(n,e){let t=oa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function gy(n,e){let t=oa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vy(n,e){n.uniform1iv(this.addr,e)}function yy(n,e){n.uniform2iv(this.addr,e)}function _y(n,e){n.uniform3iv(this.addr,e)}function xy(n,e){n.uniform4iv(this.addr,e)}function by(n,e){n.uniform1uiv(this.addr,e)}function Sy(n,e){n.uniform2uiv(this.addr,e)}function My(n,e){n.uniform3uiv(this.addr,e)}function wy(n,e){n.uniform4uiv(this.addr,e)}function Ty(n,e,t){let s=this.cache,i=e.length,a=kl(t,i);Ut(s,a)||(n.uniform1iv(this.addr,a),kt(s,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Fl(sp):r=np;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,a[o])}function Ay(n,e,t){let s=this.cache,i=e.length,a=kl(t,i);Ut(s,a)||(n.uniform1iv(this.addr,a),kt(s,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||rp,a[r])}function Ey(n,e,t){let s=this.cache,i=e.length,a=kl(t,i);Ut(s,a)||(n.uniform1iv(this.addr,a),kt(s,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Fl(ip):r=op;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||r,a[o])}function Cy(n,e,t){let s=this.cache,i=e.length,a=kl(t,i);Ut(s,a)||(n.uniform1iv(this.addr,a),kt(s,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||ap,a[r])}function Ry(n){switch(n){case 5126:return uy;case 35664:return hy;case 35665:return dy;case 35666:return py;case 35674:return fy;case 35675:return my;case 35676:return gy;case 5124:case 35670:return vy;case 35667:case 35671:return yy;case 35668:case 35672:return _y;case 35669:case 35673:return xy;case 5125:return by;case 36294:return Sy;case 36295:return My;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Cy}}var vu=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=cy(t.type)}},yu=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ry(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){let i=this.seq;for(let a=0,r=i.length;a!==r;++a){let o=i[a];o.setValue(e,t[o.id],s)}}},mu=/(\w+)(\])?(\[|\.)?/g;function zd(n,e){n.seq.push(e),n.map[e.id]=e}function Iy(n,e,t){let s=n.name,i=s.length;for(mu.lastIndex=0;;){let a=mu.exec(s),r=mu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){zd(t,c===void 0?new vu(o,n,e):new yu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new _u(o),zd(t,d)),t=d}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Iy(o,l,this)}let i=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,s,i){let a=this.map[t];a!==void 0&&a.setValue(e,s,i)}setOptional(e,t,s){let i=t[s];i!==void 0&&this.setValue(e,s,i)}static upload(e,t,s,i){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=s[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let s=[];for(let i=0,a=e.length;i!==a;++i){let r=e[i];r.id in t&&s.push(r)}return s}};function Hd(n,e,t){let s=n.createShader(e);return n.shaderSource(s,t),n.compileShader(s),s}var Py=37297,Ly=0;function Ny(n,e){let t=n.split(`
`),s=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){let o=r+1;s.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return s.join(`
`)}var Vd=new $e;function Dy(n){Je._getMatrix(Vd,Je.workingColorSpace,n);let e=`mat3( ${Vd.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case Fa:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gd(n,e,t){let s=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(s&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Ny(n.getShaderSource(e),o)}else return a}function Uy(n,e){let t=Dy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ky={[er]:"Linear",[tr]:"Reinhard",[nr]:"Cineon",[yi]:"ACESFilmic",[ir]:"AgX",[ar]:"Neutral",[sr]:"Custom"};function Fy(n,e){let t=ky[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new V;function Oy(){Je.getLuminanceCoefficients(Nl);let n=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function zy(n){let e=[];for(let t in n){let s=n[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function Hy(n,e){let t={},s=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<s;i++){let a=n.getActiveAttrib(e,i),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function fr(n){return n!==""}function Wd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $d(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(n){return n.replace(Vy,Gy)}function Gy(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xu(t)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(n){return n.replace(Wy,$y)}function $y(n,e,t,s){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Zd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var qy={[Qa]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function Zy(n){return qy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[sa]:"ENVMAP_MODE_REFRACTION"};function Yy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jy={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};function Ky(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Jy[n.combine]||"ENVMAP_BLENDING_NONE"}function jy(n,e,t,s){let i=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Zy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yy(t),d=Ky(t),u=By(t),p=zy(a),v=i.createProgram(),y,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fr).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fr).join(`
`),f.length>0&&(f+=`
`)):(y=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),f=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?Ye.tonemapping_pars_fragment:"",t.toneMapping!==is?Fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Uy("linearToOutputTexel",t.outputColorSpace),Oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fr).join(`
`)),r=xu(r),r=Wd(r,t),r=$d(r,t),o=xu(o),o=Wd(o,t),o=$d(o,t),r=qd(r),o=qd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=g+y+r,w=g+f+o,S=Hd(i,i.VERTEX_SHADER,x),M=Hd(i,i.FRAGMENT_SHADER,w);i.attachShader(v,S),i.attachShader(v,M),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(R){if(n.debug.checkShaderErrors){let I=i.getProgramInfoLog(v)||"",N=i.getShaderInfoLog(S)||"",G=i.getShaderInfoLog(M)||"",P=I.trim(),z=N.trim(),J=G.trim(),X=!0,D=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,v,S,M);else{let k=Gd(i,S,"vertex"),Z=Gd(i,M,"fragment");We("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+k+`
`+Z)}else P!==""?Ve("WebGLProgram: Program Info Log:",P):(z===""||J==="")&&(D=!1);D&&(R.diagnostics={runnable:X,programLog:P,vertexShader:{log:z,prefix:y},fragmentShader:{log:J,prefix:f}})}i.deleteShader(S),i.deleteShader(M),m=new ra(i,v),_=Hy(i,v)}let m;this.getUniforms=function(){return m===void 0&&A(this),m};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(v,Py)),C},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ly++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var Qy=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(s)===!1&&(i.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){let t=this.shaderCache,s=t.get(e);return s===void 0&&(s=new Su(e),t.set(e,s)),s}},Su=class{constructor(e){this.id=Qy++,this.code=e,this.usedTimes=0}};function e_(n){return n===Ys||n===hr||n===dr}function t_(n,e,t,s,i,a){let r=new Ha,o=new bu,l=new Set,c=[],h=new Map,d=s.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function v(m,_,C,R,I,N){let G=R.fog,P=I.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,X=e.get(m.envMap||z,J),D=u[m.type],k=s.precision;m.precision!==null&&(k=s.getMaxPrecision(m.precision),k!==m.precision&&Ve("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=Z!==void 0?Z.length:0,ee=0;P.morphAttributes.position!==void 0&&(ee=1),P.morphAttributes.normal!==void 0&&(ee=2),P.morphAttributes.color!==void 0&&(ee=3);let ve,H,ae,me;if(D){let we=rs[D];ve=we.vertexShader,H=we.fragmentShader}else{ve=m.vertexShader,H=m.fragmentShader;let we=o.getVertexShaderStage(m),ot=o.getFragmentShaderStage(m);o.update(m,we,ot),ae=we.id,me=ot.id}let ge=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),He=I.isInstancedMesh===!0,lt=I.isBatchedMesh===!0,Ee=!!m.map,tt=!!m.matcap,nt=!!X,Ge=nt&&X.isPMREMTexture===!0,Lt=!!m.aoMap,Mt=!!m.lightMap,Ce=!!m.bumpMap&&m.wireframe===!1,et=!!m.normalMap,Mn=!!m.displacementMap,Ct=!!m.emissiveMap,Jt=!!m.metalnessMap,mn=!!m.roughnessMap,gn=m.anisotropy>0,F=m.clearcoat>0,vn=m.diffuseRoughness>0,ht=m.dispersion>0,dt=m.retroreflectivity>0,be=m.iridescence>0,ze=m.sheen>0,ue=m.transmission>0,Me=gn&&!!m.anisotropyMap,E=F&&!!m.clearcoatMap,b=F&&!!m.clearcoatNormalMap,O=F&&!!m.clearcoatRoughnessMap,ie=vn&&!!m.diffuseRoughnessMap,te=be&&!!m.iridescenceMap,le=be&&!!m.iridescenceThicknessMap,pe=ze&&!!m.sheenColorMap,j=ze&&!!m.sheenRoughnessMap,Q=!!m.specularMap,he=!!m.specularColorMap,L=!!m.specularIntensityMap,ne=ue&&!!m.transmissionMap,W=ue&&!!m.thicknessMap,re=!!m.gradientMap,oe=!!m.alphaMap,de=m.alphaTest>0,De=!!m.alphaHash,Xe=!!m.extensions,ce=is;m.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ue=Ge?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ze={shaderID:D,shaderType:m.type,shaderName:m.name,vertexShader:ve,fragmentShader:H,defines:m.defines,customVertexShaderID:ae,customFragmentShaderID:me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:lt,batchingColor:lt&&I._colorsTexture!==null,instancing:He,instancingColor:He&&I.instanceColor!==null,instancingMorph:He&&I.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ee,matcap:tt,envMap:nt,envMapMode:nt&&X.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Ue.length-1:null,envMapSize:Ge?Ue[0].width:null,aoMap:Lt,lightMap:Mt,bumpMap:Ce,normalMap:et,displacementMap:Mn,emissiveMap:Ct,normalMapObjectSpace:et&&m.normalMapType===fd,normalMapTangentSpace:et&&m.normalMapType===Kc,packedNormalMap:et&&m.normalMapType===Kc&&e_(m.normalMap.format),metalnessMap:Jt,roughnessMap:mn,anisotropy:gn,anisotropyMap:Me,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:O,diffuseRoughness:vn,diffuseRoughnessMap:ie,dispersion:ht,retroreflection:dt,iridescence:be,iridescenceMap:te,iridescenceThicknessMap:le,sheen:ze,sheenColorMap:pe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:he,specularIntensityMap:L,transmission:ue,transmissionMap:ne,thicknessMap:W,gradientMap:re,opaque:m.transparent===!1&&m.blending===na&&m.alphaToCoverage===!1,alphaMap:oe,alphaTest:de,alphaHash:De,combine:m.combine,mapUv:Ee&&p(m.map.channel),aoMapUv:Lt&&p(m.aoMap.channel),lightMapUv:Mt&&p(m.lightMap.channel),bumpMapUv:Ce&&p(m.bumpMap.channel),normalMapUv:et&&p(m.normalMap.channel),displacementMapUv:Mn&&p(m.displacementMap.channel),emissiveMapUv:Ct&&p(m.emissiveMap.channel),metalnessMapUv:Jt&&p(m.metalnessMap.channel),roughnessMapUv:mn&&p(m.roughnessMap.channel),anisotropyMapUv:Me&&p(m.anisotropyMap.channel),clearcoatMapUv:E&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(m.sheenRoughnessMap.channel),specularMapUv:Q&&p(m.specularMap.channel),specularColorMapUv:he&&p(m.specularColorMap.channel),specularIntensityMapUv:L&&p(m.specularIntensityMap.channel),transmissionMapUv:ne&&p(m.transmissionMap.channel),thicknessMapUv:W&&p(m.thicknessMap.channel),alphaMapUv:oe&&p(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(et||gn),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Ee||oe),fog:!!G,useFog:m.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&et===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ee,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:N.filter(we=>we.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ee&&m.map.isVideoTexture===!0&&Je.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:Ct&&m.emissiveMap.isVideoTexture===!0&&Je.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Cn,flipSided:m.side===$t,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Xe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&m.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function y(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)_.push(C),_.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(f(_,m),g(_,m),_.push(n.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()}function f(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapPMREM),m.push(_.envMapMaxLod),m.push(_.envMapSize),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.diffuseRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.numSunLights),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numSunLightShadows),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbes),m.push(_.numLightProbeGrids),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)}function g(m,_){r.disableAll(),_.instancing&&r.enable(0),_.instancingColor&&r.enable(1),_.instancingMorph&&r.enable(2),_.matcap&&r.enable(3),_.envMap&&r.enable(4),_.normalMapObjectSpace&&r.enable(5),_.normalMapTangentSpace&&r.enable(6),_.clearcoat&&r.enable(7),_.iridescence&&r.enable(8),_.alphaTest&&r.enable(9),_.vertexColors&&r.enable(10),_.vertexAlphas&&r.enable(11),_.vertexUv1s&&r.enable(12),_.vertexUv2s&&r.enable(13),_.vertexUv3s&&r.enable(14),_.vertexTangents&&r.enable(15),_.anisotropy&&r.enable(16),_.alphaHash&&r.enable(17),_.batching&&r.enable(18),_.dispersion&&r.enable(19),_.retroreflection&&r.enable(24),_.diffuseRoughness&&r.enable(25),_.batchingColor&&r.enable(20),_.gradientMap&&r.enable(21),_.packedNormalMap&&r.enable(22),_.vertexNormals&&r.enable(23),m.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),_.numLightProbeGrids>0&&r.enable(22),_.hasPositionAttribute&&r.enable(23),m.push(r.mask)}function x(m){let _=u[m.type],C;if(_){let R=rs[_];C=Ts.clone(R.uniforms)}else C=m.uniforms;return C}function w(m,_){let C=h.get(_);return C!==void 0?++C.usedTimes:(C=new jy(n,_,m,i),c.push(C),h.set(_,C)),C}function S(m){if(--m.usedTimes===0){let _=c.indexOf(m);c[_]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function M(m){o.remove(m)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:A}}function n_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function s(r){n.delete(r)}function i(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:s,update:i,dispose:a}}function s_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yd(){let n=[],e=0,t=[],s=[],i=[];function a(){e=0,t.length=0,s.length=0,i.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,y,f,g){let x=n[e];return x===void 0?(x={id:u.id,object:u,geometry:p,material:v,materialVariant:r(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:g},n[e]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=v,x.materialVariant=r(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=f,x.group=g),e++,x}function l(u,p,v,y,f,g,x){x.reversedDepth===!0&&(f=-f);let w=o(u,p,v,y,f,g);v.transmission>0?s.push(w):v.transparent===!0?i.push(w):t.push(w)}function c(u,p,v,y,f,g){let x=o(u,p,v,y,f,g);v.transmission>0?s.unshift(x):v.transparent===!0?i.unshift(x):t.unshift(x)}function h(u,p){t.length>1&&t.sort(u||s_),s.length>1&&s.sort(p||Xd),i.length>1&&i.sort(p||Xd)}function d(){for(let u=e,p=n.length;u<p;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:s,transparent:i,init:a,push:l,unshift:c,finish:d,sort:h}}function i_(){let n=new WeakMap;function e(s,i){let a=n.get(s),r;return a===void 0?(r=new Yd,n.set(s,[r])):i>=a.length?(r=new Yd,a.push(r)):r=a[i],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function a_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ke};break;case"SpotLight":t={position:new V,direction:new V,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function r_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var o_=0;function l_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function c_(n){let e=new a_,t=r_(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new V);let i=new V,a=new bt,r=new bt;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let p=0,v=0,y=0,f=0,g=0,x=0,w=0,S=0,M=0,A=0,m=0,_=0,C=0,R=0;c.sort(l_);for(let N=0,G=c.length;N<G;N++){let P=c[N],z=P.color,J=P.intensity,X=P.distance,D=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ys?D=P.shadow.map.texture:D=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*J,d+=z.g*J,u+=z.b*J;else if(P.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(P.sh.coefficients[k],J);R++}else if(P.isSunLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,$=t.get(P);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),s.sunShadow[v]=$,s.sunShadowMap[v]=D;let ee=Z.getViewportCount();for(let ve=0;ve<ee;ve++)s.sunShadowMatrix[y+ve]=Z.getMatrix(ve),s.sunShadowCascade[y+ve]=Z._cascadeData[ve];y+=ee,v++}s.sun[p]=k,p++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,$=t.get(P);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,s.directionalShadow[f]=$,s.directionalShadowMap[f]=D,s.directionalShadowMatrix[f]=P.shadow.matrix,M++}s.directional[f]=k,f++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(z).multiplyScalar(J),k.distance=X,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,s.spot[x]=k;let Z=P.shadow;if(P.map&&(s.spotLightMap[_]=P.map,_++,Z.updateMatrices(P),P.castShadow&&C++),s.spotLightMatrix[x]=Z.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,s.spotShadow[x]=$,s.spotShadowMap[x]=D,m++}x++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(z).multiplyScalar(J),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),s.rectArea[w]=k,w++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let Z=P.shadow,$=t.get(P);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,s.pointShadow[g]=$,s.pointShadowMap[g]=D,s.pointShadowMatrix[g]=P.shadow.matrix,A++}s.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(J),k.groundColor.copy(P.groundColor).multiplyScalar(J),s.hemi[S]=k,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Te.LTC_FLOAT_1,s.rectAreaLTC2=Te.LTC_FLOAT_2):(s.rectAreaLTC1=Te.LTC_HALF_1,s.rectAreaLTC2=Te.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=d,s.ambient[2]=u;let I=s.hash;(I.sunLength!==p||I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==w||I.hemiLength!==S||I.numSunShadows!==v||I.numDirectionalShadows!==M||I.numPointShadows!==A||I.numSpotShadows!==m||I.numSpotMaps!==_||I.numLightProbes!==R)&&(s.sun.length=p,s.directional.length=f,s.spot.length=x,s.rectArea.length=w,s.point.length=g,s.hemi.length=S,s.sunShadow.length=v,s.sunShadowMap.length=v,s.sunShadowMatrix.length=y,s.sunShadowCascade.length=y,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.directionalShadowMatrix.length=M,s.pointShadow.length=A,s.pointShadowMap.length=A,s.pointShadowMatrix.length=A,s.spotShadow.length=m,s.spotShadowMap.length=m,s.spotLightMatrix.length=m+_-C,s.spotLightMap.length=_,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=R,I.sunLength=p,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=w,I.hemiLength=S,I.numSunShadows=v,I.numDirectionalShadows=M,I.numPointShadows=A,I.numSpotShadows=m,I.numSpotMaps=_,I.numLightProbes=R,s.version=o_++)}function l(c,h){let d=0,u=0,p=0,v=0,y=0,f=0,g=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let S=c[x];if(S.isSunLight){let M=s.sun[d];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let M=s.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),u++}else if(S.isSpotLight){let M=s.spot[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),v++}else if(S.isRectAreaLight){let M=s.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),r.identity(),a.copy(S.matrixWorld),a.premultiply(g),r.extractRotation(a),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),y++}else if(S.isPointLight){let M=s.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let M=s.hemi[f];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:s}}function Jd(n){let e=new c_(n),t=[],s=[],i=[];function a(d){h.camera=d,t.length=0,s.length=0,i.length=0}function r(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){s.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:s,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function u_(n){let e=new WeakMap;function t(i,a=0){let r=e.get(i),o;return r===void 0?(o=new Jd(n),e.set(i,[o])):a>=r.length?(o=new Jd(n),r.push(o)):o=r[a],o}function s(){e=new WeakMap}return{get:t,dispose:s}}var h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,p_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],f_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Kd=new bt,pr=new V,gu=new V;function m_(n,e,t){let s=new gi,i=new Oe,a=new Oe,r=new St,o=new No,l=new Do,c={},h=t.maxTextureSize,d={[Xs]:$t,[$t]:Xs,[Cn]:Cn},u=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:h_,fragmentShader:d_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Wt;v.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let g=this.type;this.render=function(A,m,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===$h&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(bs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=g!==this.type;G&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=A.length;P<z;P++){let J=A[P],X=J.shadow;if(X===void 0){Ve("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let D=X.getFrameExtents();i.multiply(D),a.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/D.x),i.x=a.x*D.x,X.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/D.y),i.y=a.y*D.y,X.mapSize.y=a.y));let k=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=k,X.map===null||G===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ta){if(J.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Tt(i.x,i.y,{format:Ys,type:Dt,minFilter:dn,magFilter:dn,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new _s(i.x,i.y,Xn),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=ys,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ht,X.map.depthTexture.magFilter=Ht}else J.isPointLight?(X.map=new mr(i.x),X.map.depthTexture=new qa(i.x,Zn)):(X.map=new Tt(i.x,i.y),X.map.depthTexture=new _s(i.x,i.y,Zn)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=ys,this.type===Qa?(X.map.depthTexture.compareFunction=k?Qc:jc,X.map.depthTexture.minFilter=dn,X.map.depthTexture.magFilter=dn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ht,X.map.depthTexture.magFilter=Ht);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let Z=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,_);let $=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:_.layers;for(let ee=0;ee<Z;ee++){let ve=X.getCamera(ee);if(J.isPointLight){let H=X.camera,ae=X.matrix,me=J.distance||H.far;me!==H.far&&(H.far=me,H.updateProjectionMatrix()),pr.setFromMatrixPosition(J.matrixWorld),H.position.copy(pr),gu.copy(H.position),gu.add(p_[ee]),H.up.copy(f_[ee]),H.lookAt(gu),H.updateMatrixWorld(),ae.makeTranslation(-pr.x,-pr.y,-pr.z),Kd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Kd,H.coordinateSystem,H.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,ee),n.clear();else{ee===0&&(n.setRenderTarget(X.map),n.clear());let H=X.getViewport(ee);r.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),N.viewport(r)}s=X.getFrustum(ee),S(m,_,ve,J,$,this.type)}X.isPointLightShadow!==!0&&this.type===ta&&x(X,_),X.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(C,R,I)};function x(A,m){let _=e.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Tt(i.x,i.y,{format:Ys,type:Dt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(m,null,_,u,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(m,null,_,p,y,null)}function w(A,m,_,C){let R=null,I=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)R=I;else if(R=_.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=R.uuid,G=m.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let z=P[G];z===void 0&&(z=R.clone(),P[G]=z,m.addEventListener("dispose",M)),R=z}if(R.visible=m.visible,R.wireframe=m.wireframe,C===ta?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=_}return R}function S(A,m,_,C,R,I){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===ta)&&(!A.frustumCulled||A.intersectsFrustum(s))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let P=e.update(A),z=A.material;if(Array.isArray(z)){let J=P.groups;for(let X=0,D=J.length;X<D;X++){let k=J[X],Z=z[k.materialIndex];if(Z&&Z.visible){let $=w(A,Z,C,I);A.onBeforeShadow(n,A,m,_,P,$,k),n.renderBufferDirect(_,null,P,$,A,k),A.onAfterShadow(n,A,m,_,P,$,k)}}}else if(z.visible){let J=w(A,z,C,I);A.onBeforeShadow(n,A,m,_,P,J,null),n.renderBufferDirect(_,null,P,J,A,null),A.onAfterShadow(n,A,m,_,P,J,null)}}let G=A.children;for(let P=0,z=G.length;P<z;P++)S(G[P],m,_,C,R,I)}function M(A){A.target.removeEventListener("dispose",M);for(let _ in c){let C=c[_],R=A.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function g_(n,e){function t(){let L=!1,ne=new St,W=null,re=new St(0,0,0,0);return{setMask:function(oe){W!==oe&&!L&&(n.colorMask(oe,oe,oe,oe),W=oe)},setLocked:function(oe){L=oe},setClear:function(oe,de,De,Xe,ce){ce===!0&&(oe*=Xe,de*=Xe,De*=Xe),ne.set(oe,de,De,Xe),re.equals(ne)===!1&&(n.clearColor(oe,de,De,Xe),re.copy(ne))},reset:function(){L=!1,W=null,re.set(-1,0,0,0)}}}function s(){let L=!1,ne=!1,W=null,re=null,oe=null;return{setReversed:function(de){if(ne!==de){let De=e.get("EXT_clip_control");de?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ne=de;let Xe=oe;oe=null,this.setClear(Xe)}},getReversed:function(){return ne},setTest:function(de){de?fe(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(de){W!==de&&!L&&(n.depthMask(de),W=de)},setFunc:function(de){if(ne&&(de=Td[de]),re!==de){switch(de){case vo:n.depthFunc(n.NEVER);break;case yo:n.depthFunc(n.ALWAYS);break;case _o:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case xo:n.depthFunc(n.EQUAL);break;case bo:n.depthFunc(n.GEQUAL);break;case So:n.depthFunc(n.GREATER);break;case Mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=de}},setLocked:function(de){L=de},setClear:function(de){oe!==de&&(oe=de,ne&&(de=1-de),n.clearDepth(de))},reset:function(){L=!1,W=null,re=null,oe=null,ne=!1}}}function i(){let L=!1,ne=null,W=null,re=null,oe=null,de=null,De=null,Xe=null,ce=null;return{setTest:function(Ue){L||(Ue?fe(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Ue){ne!==Ue&&!L&&(n.stencilMask(Ue),ne=Ue)},setFunc:function(Ue,Ze,we){(W!==Ue||re!==Ze||oe!==we)&&(n.stencilFunc(Ue,Ze,we),W=Ue,re=Ze,oe=we)},setOp:function(Ue,Ze,we){(de!==Ue||De!==Ze||Xe!==we)&&(n.stencilOp(Ue,Ze,we),de=Ue,De=Ze,Xe=we)},setLocked:function(Ue){L=Ue},setClear:function(Ue){ce!==Ue&&(n.clearStencil(Ue),ce=Ue)},reset:function(){L=!1,ne=null,W=null,re=null,oe=null,de=null,De=null,Xe=null,ce=null}}}let a=new t,r=new s,o=new i,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,v=[],y=null,f=!1,g=null,x=null,w=null,S=null,M=null,A=null,m=null,_=new ke(0,0,0),C=0,R=!1,I=null,N=null,G=null,P=null,z=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,D=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=D>=1):k.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=D>=2);let Z=null,$={},ee=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),H=new St().fromArray(ee),ae=new St().fromArray(ve);function me(L,ne,W,re){let oe=new Uint8Array(4),de=n.createTexture();n.bindTexture(L,de),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<W;De++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ne+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return de}let ge={};ge[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),r.setFunc($i),Ce(!1),et(Fc),fe(n.CULL_FACE),Lt(bs);function fe(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function He(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function lt(L,ne){return u[L]!==ne?(n.bindFramebuffer(L,ne),u[L]=ne,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ee(L,ne){let W=v,re=!1;if(L){W=p.get(ne),W===void 0&&(W=[],p.set(ne,W));let oe=L.textures;if(W.length!==oe.length||W[0]!==n.COLOR_ATTACHMENT0){for(let de=0,De=oe.length;de<De;de++)W[de]=n.COLOR_ATTACHMENT0+de;W.length=oe.length,re=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,re=!0);re&&n.drawBuffers(W)}function tt(L){return y!==L?(n.useProgram(L),y=L,!0):!1}let nt={[vi]:n.FUNC_ADD,[Zh]:n.FUNC_SUBTRACT,[Xh]:n.FUNC_REVERSE_SUBTRACT};nt[Yh]=n.MIN,nt[Jh]=n.MAX;let Ge={[Kh]:n.ZERO,[jh]:n.ONE,[Qh]:n.SRC_COLOR,[zc]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[sd]:n.DST_COLOR,[td]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[Hc]:n.ONE_MINUS_SRC_ALPHA,[id]:n.ONE_MINUS_DST_COLOR,[nd]:n.ONE_MINUS_DST_ALPHA,[rd]:n.CONSTANT_COLOR,[od]:n.ONE_MINUS_CONSTANT_COLOR,[ld]:n.CONSTANT_ALPHA,[cd]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(L,ne,W,re,oe,de,De,Xe,ce,Ue){if(L===bs){f===!0&&(He(n.BLEND),f=!1);return}if(f===!1&&(fe(n.BLEND),f=!0),L!==qh){if(L!==g||Ue!==R){if((x!==vi||M!==vi)&&(n.blendEquation(n.FUNC_ADD),x=vi,M=vi),Ue)switch(L){case na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFunc(n.ONE,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",L);break}else switch(L){case na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",L);break}w=null,S=null,A=null,m=null,_.set(0,0,0),C=0,g=L,R=Ue}return}oe=oe||ne,de=de||W,De=De||re,(ne!==x||oe!==M)&&(n.blendEquationSeparate(nt[ne],nt[oe]),x=ne,M=oe),(W!==w||re!==S||de!==A||De!==m)&&(n.blendFuncSeparate(Ge[W],Ge[re],Ge[de],Ge[De]),w=W,S=re,A=de,m=De),(Xe.equals(_)===!1||ce!==C)&&(n.blendColor(Xe.r,Xe.g,Xe.b,ce),_.copy(Xe),C=ce),g=L,R=!1}function Mt(L,ne){L.side===Cn?He(n.CULL_FACE):fe(n.CULL_FACE);let W=L.side===$t;ne&&(W=!W),Ce(W),L.blending===na&&L.transparent===!1?Lt(bs):Lt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);let re=L.stencilWrite;o.setTest(re),re&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ct(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(L){I!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),I=L)}function et(L){L!==Gh?(fe(n.CULL_FACE),L!==N&&(L===Fc?n.cullFace(n.BACK):L===Wh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),N=L}function Mn(L){L!==G&&(X&&n.lineWidth(L),G=L)}function Ct(L,ne,W){L?(fe(n.POLYGON_OFFSET_FILL),(P!==ne||z!==W)&&(P=ne,z=W,r.getReversed()&&(ne=-ne,W=-W),n.polygonOffset(ne,W))):He(n.POLYGON_OFFSET_FILL)}function Jt(L){L?fe(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function mn(L){L===void 0&&(L=n.TEXTURE0+J-1),Z!==L&&(n.activeTexture(L),Z=L)}function gn(L,ne,W){W===void 0&&(Z===null?W=n.TEXTURE0+J-1:W=Z);let re=$[W];re===void 0&&(re={type:void 0,texture:void 0},$[W]=re),(re.type!==L||re.texture!==ne)&&(Z!==W&&(n.activeTexture(W),Z=W),n.bindTexture(L,ne||ge[L]),re.type=L,re.texture=ne)}function F(){let L=$[Z];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function vn(){try{n.compressedTexImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function dt(){try{n.texSubImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function be(){try{n.texSubImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function Me(){try{n.texStorage2D(...arguments)}catch(L){We("WebGLState:",L)}}function E(){try{n.texStorage3D(...arguments)}catch(L){We("WebGLState:",L)}}function b(){try{n.texImage2D(...arguments)}catch(L){We("WebGLState:",L)}}function O(){try{n.texImage3D(...arguments)}catch(L){We("WebGLState:",L)}}function ie(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function te(L,ne){d[L]!==ne&&(n.pixelStorei(L,ne),d[L]=ne)}function le(L){H.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),H.copy(L))}function pe(L){ae.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function j(L,ne){let W=c.get(ne);W===void 0&&(W=new WeakMap,c.set(ne,W));let re=W.get(L);re===void 0&&(re=n.getUniformBlockIndex(ne,L.name),n.uniformBlockBinding(ne,re,re),W.set(L,re))}function Q(L,ne,W){let oe=c.get(ne).get(L);l[oe]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,W),l[oe]=W)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,$={},u={},l={},p=new WeakMap,v=[],y=null,f=!1,g=null,x=null,w=null,S=null,M=null,A=null,m=null,_=new ke(0,0,0),C=0,R=!1,I=null,N=null,G=null,P=null,z=null,H.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:fe,disable:He,bindFramebuffer:lt,drawBuffers:Ee,useProgram:tt,setBlending:Lt,setMaterial:Mt,setFlipSided:Ce,setCullFace:et,setLineWidth:Mn,setPolygonOffset:Ct,setScissorTest:Jt,activeTexture:mn,bindTexture:gn,unbindTexture:F,compressedTexImage2D:vn,compressedTexImage3D:ht,texImage2D:b,texImage3D:O,pixelStorei:te,getParameter:ie,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Me,texStorage3D:E,texSubImage2D:dt,texSubImage3D:be,compressedTexSubImage2D:ze,compressedTexSubImage3D:ue,scissor:le,viewport:pe,reset:he}}function v_(n,e,t,s,i,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,y=new FinalizationRegistry(E=>v.delete(E)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return f?new OffscreenCanvas(E,b):Ba("canvas")}function x(E,b,O){let ie=1,te=Me(E);if((te.width>O||te.height>O)&&(ie=O/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(ie*te.width),pe=Math.floor(ie*te.height);u===void 0&&(u=g(le,pe));let j=b?g(le,pe):u;return j.width=le,j.height=pe,j.getContext("2d").drawImage(E,0,0,le,pe),Ve("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+pe+")."),j}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function w(E){return E.generateMipmaps}function S(E){n.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(E,b,O,ie,te,le=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;ie&&(pe=e.get("EXT_texture_norm16"),pe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8),O===n.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),O===n.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),b===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8),O===n.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),O===n.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(O===n.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),O===n.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let Q=le?Fa:Je.getTransfer(te);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=Q===it?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),O===n.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(E,b){let O;return E?b===null||b===Zn||b===xi?O=n.DEPTH24_STENCIL8:b===Xn?O=n.DEPTH32F_STENCIL8:b===ia&&(O=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zn||b===xi?O=n.DEPTH_COMPONENT24:b===Xn?O=n.DEPTH_COMPONENT32F:b===ia&&(O=n.DEPTH_COMPONENT16),O}function _(E,b){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ht&&E.minFilter!==dn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function C(E){let b=new WeakRef(E);s.get(E).__ref=b,v.add(b),y.register(E,b,b)}function R(E){let b=s.get(E).__ref;b!==void 0&&(v.delete(b),y.unregister(b))}function I(E){G(E.target)}function N(E){P(E.target)}function G(E){E.removeEventListener("dispose",I),R(E),J(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function P(E){E.removeEventListener("dispose",N),R(E),D(E)}function z(){for(let E of v){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):G(b))}v.clear(),d.clear()}function J(E){let b=s.get(E);if(b.__webglInit===void 0)return;let O=E.source,ie=p.get(O);if(ie){let te=ie[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&X(E),Object.keys(ie).length===0&&p.delete(O)}s.remove(E)}function X(E){let b=s.get(E);n.deleteTexture(b.__webglTexture);let O=E.source,ie=p.get(O);delete ie[b.__cacheKey],r.memory.textures--}function D(E){let b=s.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let O=E.depthTexture;if(O&&O.renderTarget===E&&G(O),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let le=0;le<b.__webglFramebuffer[te].length;le++)n.deleteFramebuffer(b.__webglFramebuffer[te][le]);else n.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)n.deleteFramebuffer(b.__webglFramebuffer[te]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=E.textures;for(let te=0,le=ie.length;te<le;te++){let pe=s.get(ie[te]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),r.memory.textures--),s.remove(ie[te])}s.remove(E)}let k=0;function Z(){k=0}function $(){return k}function ee(E){k=E}function ve(){let E=k;return E>=i.maxTextures&&Ve("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,E}function H(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function ae(E,b){let O=s.get(E);if(E.isVideoTexture&&ze(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let ie=E.image;if(ie===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(O,E,b);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function me(E,b){let O=s.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Mt(O,E,b);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function ge(E,b){let O=s.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Mt(O,E,b);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function fe(E,b){let O=s.get(E);if(E.version>0&&O.__version!==E.version){Ce(O,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}let He={[wo]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[To]:n.MIRRORED_REPEAT},lt={[Ht]:n.NEAREST,[dd]:n.NEAREST_MIPMAP_NEAREST,[rr]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Yo]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},Ee={[gd]:n.NEVER,[eu]:n.ALWAYS,[vd]:n.LESS,[jc]:n.LEQUAL,[yd]:n.EQUAL,[Qc]:n.GEQUAL,[_d]:n.GREATER,[xd]:n.NOTEQUAL};function tt(E,b){if(b.type===Xn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===dn||b.magFilter===Yo||b.magFilter===rr||b.magFilter===Ss||b.minFilter===dn||b.minFilter===Yo||b.minFilter===rr||b.minFilter===Ss)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,He[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,He[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,He[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,lt[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,lt[b.minFilter]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ht||b.minFilter!==rr&&b.minFilter!==Ss||b.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function nt(E,b){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",I),C(b));let ie=b.source,te=p.get(ie);te===void 0&&(te={},p.set(ie,te));let le=H(b);if(le!==E.__cacheKey){te[le]===void 0&&(te[le]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),te[le].usedTimes++;let pe=te[E.__cacheKey];pe!==void 0&&(te[E.__cacheKey].usedTimes--,pe.usedTimes===0&&X(b)),E.__cacheKey=le,E.__webglTexture=te[le].texture}return O}function Ge(E,b,O){return Math.floor(Math.floor(E/O)/b)}function Lt(E,b,O,ie){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,O,ie,b.data);else{le.sort((L,ne)=>L.start-ne.start);let pe=0;for(let L=1;L<le.length;L++){let ne=le[pe],W=le[L],re=ne.start+ne.count,oe=Ge(W.start,b.width,4),de=Ge(ne.start,b.width,4);W.start<=re+1&&oe===de&&Ge(W.start+W.count-1,b.width,4)===oe?ne.count=Math.max(ne.count,W.start+W.count-ne.start):(++pe,le[pe]=W)}le.length=pe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let L=0,ne=le.length;L<ne;L++){let W=le[L],re=Math.floor(W.start/4),oe=Math.ceil(W.count/4),de=re%b.width,De=Math.floor(re/b.width),Xe=oe,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,de,De,Xe,ce,O,ie,b.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Mt(E,b,O){let ie=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=n.TEXTURE_3D);let te=nt(E,b),le=b.source;t.bindTexture(ie,E.__webglTexture,n.TEXTURE0+O);let pe=s.get(le);if(le.version!==pe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ce=Je.getPrimaries(Je.workingColorSpace),Ue=b.colorSpace===ws?null:Je.getPrimaries(b.colorSpace),Ze=b.colorSpace===ws||ce===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=x(b.image,!1,i.maxTextureSize);Q=ue(b,Q);let he=a.convert(b.format,b.colorSpace),L=a.convert(b.type),ne=A(b.internalFormat,he,L,b.normalized,b.colorSpace,b.isVideoTexture);tt(ie,b);let W,re=b.mipmaps,oe=b.isVideoTexture!==!0,de=pe.__version===void 0||te===!0,De=le.dataReady,Xe=_(b,Q);if(b.isDepthTexture)ne=m(b.format===Ms,b.type),de&&(oe?t.texStorage2D(n.TEXTURE_2D,1,ne,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,ne,Q.width,Q.height,0,he,L,null));else if(b.isDataTexture)if(re.length>0){oe&&de&&t.texStorage2D(n.TEXTURE_2D,Xe,ne,re[0].width,re[0].height);for(let ce=0,Ue=re.length;ce<Ue;ce++)W=re[ce],oe?De&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,W.width,W.height,he,L,W.data):t.texImage2D(n.TEXTURE_2D,ce,ne,W.width,W.height,0,he,L,W.data);b.generateMipmaps=!1}else oe?(de&&t.texStorage2D(n.TEXTURE_2D,Xe,ne,Q.width,Q.height),De&&Lt(b,Q,he,L)):t.texImage2D(n.TEXTURE_2D,0,ne,Q.width,Q.height,0,he,L,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){oe&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,ne,re[0].width,re[0].height,Q.depth);for(let ce=0,Ue=re.length;ce<Ue;ce++)if(W=re[ce],b.format!==Yn)if(he!==null)if(oe){if(De)if(b.layerUpdates.size>0){let Ze=cu(W.width,W.height,b.format,b.type);for(let we of b.layerUpdates){let ot=W.data.subarray(we*Ze/W.data.BYTES_PER_ELEMENT,(we+1)*Ze/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,we,W.width,W.height,1,he,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,W.width,W.height,Q.depth,he,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,W.width,W.height,Q.depth,0,W.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,W.width,W.height,Q.depth,he,L,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,W.width,W.height,Q.depth,0,he,L,W.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{oe&&de&&t.texStorage2D(n.TEXTURE_2D,Xe,ne,re[0].width,re[0].height);for(let ce=0,Ue=re.length;ce<Ue;ce++)W=re[ce],b.format!==Yn?he!==null?oe?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,W.width,W.height,he,W.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,W.width,W.height,0,W.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?De&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,W.width,W.height,he,L,W.data):t.texImage2D(n.TEXTURE_2D,ce,ne,W.width,W.height,0,he,L,W.data)}else if(b.isDataArrayTexture)if(oe){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,ne,Q.width,Q.height,Q.depth),De)if(b.layerUpdates.size>0){let ce=cu(Q.width,Q.height,b.format,b.type);for(let Ue of b.layerUpdates){let Ze=Q.data.subarray(Ue*ce/Q.data.BYTES_PER_ELEMENT,(Ue+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,Q.width,Q.height,1,he,L,Ze)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,L,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,Q.width,Q.height,Q.depth,0,he,L,Q.data);else if(b.isData3DTexture)oe?(de&&t.texStorage3D(n.TEXTURE_3D,Xe,ne,Q.width,Q.height,Q.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,L,Q.data)):t.texImage3D(n.TEXTURE_3D,0,ne,Q.width,Q.height,Q.depth,0,he,L,Q.data);else if(b.isFramebufferTexture){if(de)if(oe)t.texStorage2D(n.TEXTURE_2D,Xe,ne,Q.width,Q.height);else{let ce=Q.width,Ue=Q.height;for(let Ze=0;Ze<Xe;Ze++)t.texImage2D(n.TEXTURE_2D,Ze,ne,ce,Ue,0,he,L,null),ce>>=1,Ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),Q.parentNode!==ce){ce.appendChild(Q),d.add(b),ce.onpaint=Ue=>{let Ze=Ue.changedElements;for(let we of d)Ze.includes(we.image)&&(we.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let Ze=n.RGBA,we=n.RGBA,ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ze,we,ot,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(oe&&de){let ce=Me(re[0]);t.texStorage2D(n.TEXTURE_2D,Xe,ne,ce.width,ce.height)}for(let ce=0,Ue=re.length;ce<Ue;ce++)W=re[ce],oe?De&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,he,L,W):t.texImage2D(n.TEXTURE_2D,ce,ne,he,L,W);b.generateMipmaps=!1}else if(oe){if(de){let ce=Me(Q);t.texStorage2D(n.TEXTURE_2D,Xe,ne,ce.width,ce.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,L,Q)}else t.texImage2D(n.TEXTURE_2D,0,ne,he,L,Q);w(b)&&b.mipmapsAutoUpdate===!0&&S(ie),pe.__version=le.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ce(E,b,O){if(b.image.length!==6)return;let ie=nt(E,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);let le=s.get(te);if(te.version!==le.__version||ie===!0){t.activeTexture(n.TEXTURE0+O);let pe=Je.getPrimaries(Je.workingColorSpace),j=b.colorSpace===ws?null:Je.getPrimaries(b.colorSpace),Q=b.colorSpace===ws||pe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let he=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let we=0;we<6;we++)!he&&!L?ne[we]=x(b.image[we],!0,i.maxCubemapSize):ne[we]=L?b.image[we].image:b.image[we],ne[we]=ue(b,ne[we]);let W=ne[0],re=a.convert(b.format,b.colorSpace),oe=a.convert(b.type),de=A(b.internalFormat,re,oe,b.normalized,b.colorSpace),De=b.isVideoTexture!==!0,Xe=le.__version===void 0||ie===!0,ce=te.dataReady,Ue=_(b,W);tt(n.TEXTURE_CUBE_MAP,b);let Ze;if(b.isDepthTexture){if(de=m(b.format===Ms,b.type),Xe)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,W.width,W.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,W.width,W.height,0,re,oe,null)}else if(he){De&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,de,W.width,W.height);for(let we=0;we<6;we++){Ze=ne[we].mipmaps;for(let ot=0;ot<Ze.length;ot++){let Ot=Ze[ot];b.format!==Yn?re!==null?De?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,0,0,Ot.width,Ot.height,re,Ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,de,Ot.width,Ot.height,0,Ot.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,0,0,Ot.width,Ot.height,re,oe,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,de,Ot.width,Ot.height,0,re,oe,Ot.data)}}}else{if(Ze=b.mipmaps,De&&Xe){Ze.length>0&&Ue++;let we=Me(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,de,we.width,we.height)}for(let we=0;we<6;we++)if(L){De?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ne[we].width,ne[we].height,re,oe,ne[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,ne[we].width,ne[we].height,0,re,oe,ne[we].data);for(let ot=0;ot<Ze.length;ot++){let Ls=Ze[ot].image[we].image;De?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,0,0,Ls.width,Ls.height,re,oe,Ls.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,de,Ls.width,Ls.height,0,re,oe,Ls.data)}}else{De?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re,oe,ne[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,re,oe,ne[we]);for(let ot=0;ot<Ze.length;ot++){let Ot=Ze[ot];De?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,0,0,re,oe,Ot.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,de,re,oe,Ot.image[we])}}}w(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),le.__version=te.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function et(E,b,O,ie,te,le){let pe=a.convert(O.format,O.colorSpace),j=a.convert(O.type),Q=A(O.internalFormat,pe,j,O.normalized,O.colorSpace),he=s.get(b),L=s.get(O);if(L.__renderTarget=b,!he.__hasExternalTextures){let ne=Math.max(1,b.width>>le),W=Math.max(1,b.height>>le);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,le,Q,ne,W,b.depth,0,pe,j,null):t.texImage2D(te,le,Q,ne,W,0,pe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),be(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,te,L.__webglTexture,0,dt(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,te,L.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mn(E,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let ie=b.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,le=m(b.stencilBuffer,te),pe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(b),le,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(b),le,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,le,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,E)}else{let ie=b.textures;for(let te=0;te<ie.length;te++){let le=ie[te],pe=a.convert(le.format,le.colorSpace),j=a.convert(le.type),Q=A(le.internalFormat,pe,j,le.normalized,le.colorSpace);be(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(b),Q,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(E,b,O){let ie=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=s.get(b.depthTexture);te.__renderTarget=b;let le=ie?b.depthTexture.image[0]:b.depthTexture.image;(!te.__webglTexture||le.width!==b.width||le.height!==b.height)&&(le.width=b.width,le.height=b.height,b.depthTexture.needsUpdate=!0),ie?fe(b.depthTexture,0):ae(b.depthTexture,0);let pe=te.__webglTexture,j=dt(b),Q=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,he=b.depthTexture.format===Ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ys)be(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Q,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,Q,pe,0);else if(b.depthTexture.format===Ms)be(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Q,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,Q,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(E){let b=s.get(E),O=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ie=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=ie}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let ie=0;ie<6;ie++)Ct(b.__webglFramebuffer[ie],E,ie);else E.texture.mipmaps.length>0?Ct(b.__webglFramebuffer[0],E,0):Ct(b.__webglFramebuffer,E,0);else if(O){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=n.createRenderbuffer(),Mn(b.__webglDepthbuffer[ie],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Mn(b.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mn(E,b,O){let ie=s.get(E);b!==void 0&&et(ie.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Jt(E)}function gn(E){let b=E.texture,O=s.get(E),ie=s.get(b);E.addEventListener("dispose",N),C(E);let te=E.textures,le=E.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=b.version,r.memory.textures++),le){O.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){O.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)O.__webglFramebuffer[j][Q]=n.createFramebuffer()}else O.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){O.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)O.__webglFramebuffer[j]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(pe)for(let j=0,Q=te.length;j<Q;j++){let he=s.get(te[j]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),r.memory.textures++)}if(E.samples>0&&be(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let Q=te[j];O.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[j]);let he=a.convert(Q.format,Q.colorSpace),L=a.convert(Q.type),ne=A(Q.internalFormat,he,L,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),W=dt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,ne,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,O.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Mn(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),tt(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)et(O.__webglFramebuffer[j][Q],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else et(O.__webglFramebuffer[j],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let j=0,Q=te.length;j<Q;j++){let he=te[j],L=s.get(he),ne=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,L.__webglTexture),tt(ne,he),et(O.__webglFramebuffer,E,he,n.COLOR_ATTACHMENT0+j,ne,0),w(he)&&S(ne)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),tt(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)et(O.__webglFramebuffer[Q],E,b,n.COLOR_ATTACHMENT0,j,Q);else et(O.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,j,0);w(b)?S(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Jt(E)}function F(E){let b=E.textures;for(let O=0,ie=b.length;O<ie;O++){let te=b[O];if(w(te)&&te.mipmapsAutoUpdate===!0){let le=M(E),pe=s.get(te).__webglTexture;t.bindTexture(le,pe),S(le),t.unbindTexture()}}}let vn=[];function ht(E){if(E.samples>0){if(be(E)===!1){let b=E.textures,O=E.width,ie=E.height,te=n.COLOR_BUFFER_BIT,le=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=s.get(E),j=b.length>1;if(j)for(let he=0;he<b.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<b.length;he++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let L=s.get(b[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,O,ie,0,0,O,ie,te,n.NEAREST),l===!0&&(vn.length=0,vn.push(n.COLOR_ATTACHMENT0+he),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&vn.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<b.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let L=s.get(b[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function dt(E){return Math.min(i.maxSamples,E.samples)}function be(E){let b=s.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(E){let b=r.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function ue(E,b){let O=E.colorSpace,ie=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==ka&&O!==ws&&(Je.getTransfer(O)===it?(ie!==Yn||te!==Rn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",O)),b}function Me(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=ee,this.setTexture2D=ae,this.setTexture2DArray=me,this.setTexture3D=ge,this.setTextureCube=fe,this.rebindTextures=mn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=be,this.dispose=z}function y_(n,e){function t(s,i=ws){let a,r=Je.getTransfer(i);if(s===Rn)return n.UNSIGNED_BYTE;if(s===Ko)return n.UNSIGNED_SHORT_4_4_4_4;if(s===jo)return n.UNSIGNED_SHORT_5_5_5_1;if(s===qc)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===Zc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===Wc)return n.BYTE;if(s===$c)return n.SHORT;if(s===ia)return n.UNSIGNED_SHORT;if(s===Jo)return n.INT;if(s===Zn)return n.UNSIGNED_INT;if(s===Xn)return n.FLOAT;if(s===Dt)return n.HALF_FLOAT;if(s===Xc)return n.ALPHA;if(s===Yc)return n.RGB;if(s===Yn)return n.RGBA;if(s===ys)return n.DEPTH_COMPONENT;if(s===Ms)return n.DEPTH_STENCIL;if(s===Jc)return n.RED;if(s===Qo)return n.RED_INTEGER;if(s===Ys)return n.RG;if(s===el)return n.RG_INTEGER;if(s===tl)return n.RGBA_INTEGER;if(s===or||s===lr||s===cr||s===ur)if(r===it)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===or)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===or)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===lr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===cr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ur)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===nl||s===sl||s===il||s===al)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===nl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===il)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===al)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===rl||s===ol||s===ll||s===cl||s===ul||s===hr||s===hl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===rl||s===ol)return r===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===ll)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(s===cl)return a.COMPRESSED_R11_EAC;if(s===ul)return a.COMPRESSED_SIGNED_R11_EAC;if(s===hr)return a.COMPRESSED_RG11_EAC;if(s===hl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===dl||s===pl||s===fl||s===ml||s===gl||s===vl||s===yl||s===_l||s===xl||s===bl||s===Sl||s===Ml||s===wl||s===Tl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===dl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===pl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===fl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ml)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===gl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===vl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===_l)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===bl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Sl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ml)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===wl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Tl)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Al||s===El||s===Cl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Al)return r===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===El)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Cl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Rl||s===Il||s===dr||s===Pl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Rl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Il)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===dr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===xi?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:t}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let s=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,s=new rt({vertexShader:__,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new xs(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends ts{constructor(e,t){super();let s=this,i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,v=null,y=typeof XRWebGLBinding<"u",f=new Mu,g={},x=t.getContextAttributes(),w=null,S=null,M=[],A=[],m=new Oe,_=null,C=null,R=new hn;R.viewport=new St;let I=new hn;I.viewport=new St;let N=[R,I],G=new $o,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ae=M[H];return ae===void 0&&(ae=new Yi,M[H]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(H){let ae=M[H];return ae===void 0&&(ae=new Yi,M[H]=ae),ae.getGripSpace()},this.getHand=function(H){let ae=M[H];return ae===void 0&&(ae=new Yi,M[H]=ae),ae.getHandSpace()};function J(H){let ae=A.indexOf(H.inputSource);if(ae===-1)return;let me=M[ae];me!==void 0&&(me.update(H.inputSource,H.frame,c||r),me.dispatchEvent({type:H.type,data:H.inputSource}))}function X(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",D);for(let H=0;H<M.length;H++){let ae=A[H];ae!==null&&(A[H]=null,M[H].disconnect(ae))}P=null,z=null,f.reset();for(let H in g)delete g[H];if(e.setRenderTarget(w),p=null,u=null,d=null,i=null,S=null,ve.stop(),s.isPresenting=!1,e.setPixelRatio(_),e.setSize(m.width,m.height,!1),C!==null){let H=C.camera;H.fov=C.fov,H.zoom=C.zoom,H.updateProjectionMatrix(),C=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,s.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,s.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",X),i.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ge=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=x.stencil?Ms:ys,ge=x.stencil?xi:Zn);let He={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(He),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Tt(u.textureWidth,u.textureHeight,{format:Yn,type:Rn,depthTexture:new _s(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Tt(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),ve.setContext(i),ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function D(H){for(let ae=0;ae<H.removed.length;ae++){let me=H.removed[ae],ge=A.indexOf(me);ge>=0&&(A[ge]=null,M[ge].disconnect(me))}for(let ae=0;ae<H.added.length;ae++){let me=H.added[ae],ge=A.indexOf(me);if(ge===-1){for(let He=0;He<M.length;He++)if(He>=A.length){A.push(me),ge=He;break}else if(A[He]===null){A[He]=me,ge=He;break}if(ge===-1)break}let fe=M[ge];fe&&fe.connect(me)}}function k(H,ae){ae===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ae.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let ae=H.near,me=H.far;f.texture!==null&&(f.depthNear>0&&(ae=f.depthNear),f.depthFar>0&&(me=f.depthFar)),G.near=I.near=R.near=ae,G.far=I.far=R.far=me,(P!==G.near||z!==G.far)&&(i.updateRenderState({depthNear:G.near,depthFar:G.far}),P=G.near,z=G.far),G.layers.mask=H.layers.mask|6,R.layers.mask=G.layers.mask&-5,I.layers.mask=G.layers.mask&-3;let ge=H.parent,fe=G.cameras;k(G,ge);for(let He=0;He<fe.length;He++)k(fe[He],ge);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&H.isPerspectiveCamera&&(C={camera:H,fov:H.fov,zoom:H.zoom}),Z(H,G,ge)};function Z(H,ae,me){me===null?H.matrix.copy(ae.matrixWorld):(H.matrix.copy(me.matrixWorld),H.matrix.invert(),H.matrix.multiply(ae.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Zi*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(G)},this.getCameraTexture=function(H){return g[H]};let $=null;function ee(H,ae){if(h=ae.getViewerPose(c||r),v=ae,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ge=!1;me.length!==G.cameras.length&&(G.cameras.length=0,ge=!0);for(let Ee=0;Ee<me.length;Ee++){let tt=me[Ee],nt=null;if(p!==null)nt=p.getViewport(tt);else{let Lt=d.getViewSubImage(u,tt);nt=Lt.viewport,Ee===0&&(e.setRenderTargetTextures(S,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(S))}let Ge=N[Ee];Ge===void 0&&(Ge=new hn,Ge.layers.enable(Ee),Ge.viewport=new St,N[Ee]=Ge),Ge.matrix.fromArray(tt.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(tt.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(nt.x,nt.y,nt.width,nt.height),Ee===0&&(G.matrix.copy(Ge.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ge===!0&&G.cameras.push(Ge)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){d=s.getBinding();let Ee=d.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&f.init(Ee,i.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),d=s.getBinding();for(let Ee=0;Ee<me.length;Ee++){let tt=me[Ee].camera;if(tt){let nt=g[tt];nt||(nt=new Za,g[tt]=nt);let Ge=d.getCameraImage(tt);nt.sourceTexture=Ge}}}}for(let me=0;me<M.length;me++){let ge=A[me],fe=M[me];ge!==null&&fe!==void 0&&fe.update(ge,ae,c||r)}$&&$(H,ae),ae.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ae}),v=null}let ve=new jd;ve.setAnimationLoop(ee),this.setAnimationLoop=function(H){$=H},this.dispose=function(){}}},b_=new bt,lp=new $e;lp.set(-1,0,0,0,1,0,0,0,1);function S_(n,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function s(f,g){g.color.getRGB(f.fogColor.value,ru(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function i(f,g,x,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(f,g):g.isMeshLambertMaterial?(a(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(f,g),d(f,g)):g.isMeshPhongMaterial?(a(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(f,g),u(f,g),g.isMeshPhysicalMaterial&&p(f,g,S)):g.isMeshMatcapMaterial?(a(f,g),v(f,g)):g.isMeshDepthMaterial?a(f,g):g.isMeshDistanceMaterial?(a(f,g),y(f,g)):g.isMeshNormalMaterial?a(f,g):g.isLineBasicMaterial?(r(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,x,w):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===$t&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===$t&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let x=e.get(g),w=x.envMap,S=x.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(lp),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function r(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,x,w){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*x,f.scale.value=w*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,x){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$t&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,g){g.matcap&&(f.matcap.value=g.matcap)}function y(f,g){let x=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:i}}function M_(n,e,t,s){let i={},a={};function r(x,w){let S=w.program;s.uniformBlockBinding(x,S,i[x.id])}function o(x,w){let S=i[x.id];S===void 0&&(v(x),S=l(x),i[x.id]=S,x.addEventListener("dispose",f));let M=w.program;s.updateUBOMapping(x,M);let A=e.render.frame;a[x.id]!==A&&(c(x),a[x.id]=A)}function l(x){let w=n.createBuffer(),S=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(x){let w=i[x.id],S=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,m=S.length;A<m;A++){let _=S[A];if(Array.isArray(_))for(let C=0,R=_.length;C<R;C++)h(_[C],A,C,M);else h(_,A,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,w,S,M){if(u(x,w,S,M)===!0){let A=x.__offset,m=x.value;if(Array.isArray(m)){let _=0;for(let C=0;C<m.length;C++){let R=m[C],I=y(R,!0);d(R,x.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,x.__data)}}function d(x,w,S){typeof x=="number"||typeof x=="boolean"?w[S]=x:x.isMatrix3?(w[S]=x.elements[0],w[S+1]=x.elements[1],w[S+2]=x.elements[2],w[S+3]=0,w[S+4]=x.elements[3],w[S+5]=x.elements[4],w[S+6]=x.elements[5],w[S+7]=0,w[S+8]=x.elements[6],w[S+9]=x.elements[7],w[S+10]=x.elements[8],w[S+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-S),S):x.toArray(w,S)}function u(x,w,S,M){let A=x.value,m=w+"_"+S;if(Array.isArray(A)){M[m]===void 0&&(M[m]=[]);let _=M[m],C=!1;for(let R=0;R<A.length;R++)p(A[R],_,R)===!0&&(C=!0);return C}return p(A,M,m)}function p(x,w,S){if(w[S]===void 0)return typeof x=="number"||typeof x=="boolean"?w[S]=x:ArrayBuffer.isView(x)?w[S]=x.slice():w[S]=x.clone(),!0;{let M=w[S];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return w[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function v(x){let w=x.uniforms,S=0,M=16;for(let m=0,_=w.length;m<_;m++){let C=Array.isArray(w[m])?w[m]:[w[m]];for(let R=0,I=C.length;R<I;R++){let N=C[R],G=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(w[m])||Array.isArray(N.value),z=S;for(let X=0,D=G.length;X<D;X++){let k=G[X],Z=y(k,P),$=S%M,ee=$%Z.boundary,ve=$+ee;S+=ee,ve!==0&&M-ve<Z.storage&&(S+=M-ve),X===0&&(z=S),S+=Z.storage}let J=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new J((S-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let A=S%M;return A>0&&(S+=M-A),x.__size=S,x.__cache={},this}function y(x,w){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(x){let w=x.target;w.removeEventListener("dispose",f),n.deleteBuffer(i[w.id]),delete i[w.id],delete a[w.id]}function g(){for(let x in i)n.deleteBuffer(i[x]);i={},a={}}return{bind:r,update:o,dispose:g}}var w_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function T_(){return as===null&&(as=new Io(w_,16,16,Ys,Dt),as.name="DFG_LUT",as.minFilter=dn,as.magFilter=dn,as.wrapS=Qn,as.wrapT=Qn,as.generateMipmaps=!1,as.needsUpdate=!0),as}var Ul=class{constructor(e={}){let{canvas:t=Sd(),context:s=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let v;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=s.getContextAttributes().alpha}else v=r;let y=p,f=new Set([tl,el,Qo]),g=new Set([Rn,Zn,ia,xi,Ko,jo]),x=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},M=null,A=null,m=[],_=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,G=null,P=null,z=null;this._outputColorSpace=un;let J=0,X=0,D=null,k=-1,Z=null,$=new St,ee=new St,ve=null,H=new ke(0),ae=0,me=t.width,ge=t.height,fe=1,He=null,lt=null,Ee=new St(0,0,me,ge),tt=new St(0,0,me,ge),nt=!1,Ge=new gi,Lt=new Po,Mt=!1,Ce=!1,et=new bt,Mn=new V,Ct=new St,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function gn(){return D===null?fe:1}let F=s;function vn(T,U){return t.getContext(T,U)}let ht,dt,be,ze,ue,Me,E,b,O,ie,te,le,pe,j,Q,he,L,ne,W,re,oe,de,De;try{let T={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",we,!1),F===null){let U="webgl2";if(F=vn(U,T),F===null)throw vn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(T){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),We("WebGLRenderer: "+T.message),T}function Xe(){ht=new kv(F),ht.init(),oe=new y_(F,ht),dt=new Tv(F,ht,e,oe),be=new g_(F,ht),dt.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),G=F.createFramebuffer(),P=F.createFramebuffer(),z=F.createFramebuffer(),ze=new Bv(F),ue=new n_,Me=new v_(F,ht,be,ue,dt,oe,ze),E=new Uv(R),b=new Hm(F),de=new Mv(F,b),O=new Fv(F,b,ze,de),ie=new Hv(F,O,b,de,ze),ne=new zv(F,dt,Me),Q=new Av(ue),te=new t_(R,E,ht,dt,de,Q),le=new S_(R,ue),pe=new i_,j=new u_(ht),L=new Sv(R,E,be,ie,v,l),he=new m_(R,ie,dt),De=new M_(F,ze,dt,be),W=new wv(F,ht,ze),re=new Ov(F,ht,ze),ze.programs=te.programs,R.capabilities=dt,R.extensions=ht,R.properties=ue,R.renderLists=pe,R.shadowMap=he,R.state=be,R.info=ze}y!==Rn&&(C=new Gv(y,t.width,t.height,o,i,a));let ce=new wu(R,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(T){T!==void 0&&(fe=T,this.setSize(me,ge,!1))},this.getSize=function(T){return T.set(me,ge)},this.setSize=function(T,U,K=!0){if(ce.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}me=T,ge=U,t.width=Math.floor(T*fe),t.height=Math.floor(U*fe),K===!0&&(t.style.width=T+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(me*fe,ge*fe).floor()},this.setDrawingBufferSize=function(T,U,K){me=T,ge=U,fe=K,t.width=Math.floor(T*K),t.height=Math.floor(U*K),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(y===Rn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(Ee)},this.setViewport=function(T,U,K,q){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,U,K,q),be.viewport($.copy(Ee).multiplyScalar(gn()).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,U,K,q){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,U,K,q),be.scissor(ee.copy(tt).multiplyScalar(gn()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){be.setScissorTest(nt=T)},this.setOpaqueSort=function(T){He=T},this.setTransparentSort=function(T){lt=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,K=!0){let q=0;if(T){let Y=!1;if(D!==null){let xe=D.texture.format;Y=f.has(xe)}if(Y){let xe=D.texture.type,Re=g.has(xe),ye=L.getClearColor(),Ae=L.getClearAlpha(),Ne=ye.r,qe=ye.g,Ke=ye.b;Re?(x[0]=Ne,x[1]=qe,x[2]=Ke,x[3]=Ae,F.clearBufferuiv(F.COLOR,0,x)):(w[0]=Ne,w[1]=qe,w[2]=Ke,w[3]=Ae,F.clearBufferiv(F.COLOR,0,w))}else q|=F.COLOR_BUFFER_BIT}U&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),L.dispose(),pe.dispose(),j.dispose(),Me.dispose(),ue.dispose(),E.dispose(),ie.dispose(),O.dispose(),de.dispose(),De.dispose(),te.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ch),ce.removeEventListener("sessionend",uh),li.stop()};function Ue(T){T.preventDefault(),nu("WebGLRenderer: Context Lost."),I=!0}function Ze(){nu("WebGLRenderer: Context Restored."),I=!1;let T=ze.autoReset,U=he.enabled,K=he.autoUpdate,q=he.needsUpdate,Y=he.type;Xe(),ze.autoReset=T,he.enabled=U,he.autoUpdate=K,he.needsUpdate=q,he.type=Y}function we(T){We("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let U=T.target;U.removeEventListener("dispose",ot),Ot(U)}function Ot(T){Ls(T),ue.remove(T)}function Ls(T){let U=ue.get(T).programs;U!==void 0&&(U.forEach(function(K){te.releaseProgram(K)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,K,q,Y,xe){U===null&&(U=Jt);let Re=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ye=Hf(T,U,K,q,Y);be.setMaterial(q,Re);let Ae=K.index,Ne=1;if(q.wireframe===!0){if(Ae=O.getWireframeAttribute(K),Ae===void 0)return;Ne=2}let qe=K.drawRange,Ke=K.attributes.position,Ie=qe.start*Ne,je=(qe.start+qe.count)*Ne;xe!==null&&(Ie=Math.max(Ie,xe.start*Ne),je=Math.min(je,(xe.start+xe.count)*Ne)),Ae!==null?(Ie=Math.max(Ie,0),je=Math.min(je,Ae.count)):Ke!=null&&(Ie=Math.max(Ie,0),je=Math.min(je,Ke.count));let Rt=je-Ie;if(Rt<0||Rt===1/0)return;de.setup(Y,q,ye,K,Ae);let pt,ct=W;if(Ae!==null&&(pt=b.get(Ae),ct=re,ct.setIndex(pt)),Y.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*gn()),ct.setMode(F.LINES)):ct.setMode(F.TRIANGLES);else if(Y.isLine){let Kt=q.linewidth;Kt===void 0&&(Kt=1),be.setLineWidth(Kt*gn()),Y.isLineSegments?ct.setMode(F.LINES):Y.isLineLoop?ct.setMode(F.LINE_LOOP):ct.setMode(F.LINE_STRIP)}else Y.isPoints?ct.setMode(F.POINTS):Y.isSprite&&ct.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))ct.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Kt=Y._multiDrawStarts,Pe=Y._multiDrawCounts,cn=Y._multiDrawCount,at=Ae?b.get(Ae).bytesPerElement:1,ci=ue.get(q).currentProgram.getUniforms();for(let jt=0;jt<cn;jt++)ci.setValue(F,"_gl_DrawID",jt),ct.render(Kt[jt]/at,Pe[jt])}else if(Y.isInstancedMesh)ct.renderInstances(Ie,Rt,Y.count);else if(K.isInstancedBufferGeometry){let Kt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pe=Math.min(K.instanceCount,Kt);ct.renderInstances(Ie,Rt,Pe)}else ct.render(Ie,Rt)};function lh(T,U,K,q){N!==null&&T.isNodeMaterial&&N.setObject(q,T),Mt===!0&&Q.setState(T,K,!1),T.transparent===!0&&T.side===Cn&&T.forceSinglePass===!1?(T.side=$t,T.needsUpdate=!0,Ea(T,U,q),T.side=Xs,T.needsUpdate=!0,Ea(T,U,q),T.side=Cn):Ea(T,U,q)}this.compile=function(T,U,K=null){K===null&&(K=T),N!==null&&N.renderStart(T,U,K),A=j.get(K),A.init(U),_.push(A),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),T!==K&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),Ce=this.localClippingEnabled,Mt=Q.init(this.clippingPlanes,Ce),Mt===!0&&Q.setGlobalState(this.clippingPlanes,U),N!==null&&he.render(A.state.shadowsArray,K,U);let q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xe=Y.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let ye=xe[Re];lh(ye,K,U,Y),q.add(ye)}else lh(xe,K,U,Y),q.add(xe)}),A=_.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(T,U,K=null){let q=this.compile(T,U,K);return new Promise(Y=>{function xe(){if(q.forEach(function(Re){let Ae=ue.get(Re).currentProgram;(Ae===void 0||Ae.isReady())&&q.delete(Re)}),q.size===0){Y(T);return}setTimeout(xe,10)}ht.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let cc=null;function Bf(T){cc&&cc(T)}function ch(){li.stop()}function uh(){li.start()}let li=new jd;li.setAnimationLoop(Bf),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(T){cc=T,ce.setAnimationLoop(T),T===null?li.stop():li.start()},ce.addEventListener("sessionstart",ch),ce.addEventListener("sessionend",uh),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,U);let K=ce.enabled===!0&&ce.isPresenting===!0,q=C!==null&&(D===null||K)&&C.begin(R,D);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,D),A=j.get(T,_.length),A.init(U),A.state.textureUnits=Me.getTextureUnits(),_.push(A),et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Lt.setFromArrayCamera(U):Ge.setFromProjectionMatrix(et,kn,U.reversedDepth),Ce=this.localClippingEnabled,Mt=Q.init(this.clippingPlanes,Ce),M=pe.get(T,m.length),M.init(),m.push(M),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&uc(Re,U,-1/0,R.sortObjects)}uc(T,U,0,R.sortObjects),M.finish(),N!==null&&N.updateLights(A.state.lightsArray),R.sortObjects===!0&&M.sort(He,lt),mn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,mn&&L.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&Q.beginShadows();let Y=A.state.shadowsArray;if(he.render(Y,T,U),Mt===!0&&Q.endShadows(),(q&&C.hasRenderPass())===!1){let Re=M.opaque,ye=M.transmissive;if(A.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(ye.length>0)for(let Ne=0,qe=Ae.length;Ne<qe;Ne++){let Ke=Ae[Ne];dh(Re,ye,T,Ke)}mn&&L.render(T);for(let Ne=0,qe=Ae.length;Ne<qe;Ne++){let Ke=Ae[Ne];hh(M,T,Ke,Ke.viewport)}}else ye.length>0&&dh(Re,ye,T,U),mn&&L.render(T),hh(M,T,U)}D!==null&&X===0&&(Me.updateMultisampleRenderTarget(D),Me.updateRenderTargetMipmap(D)),q&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),de.resetDefaultState(),k=-1,Z=null,_.pop(),_.length>0?(A=_[_.length-1],Me.setTextureUnits(A.state.textureUnits),Mt===!0&&Q.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,m.pop(),m.length>0?M=m[m.length-1]:M=null,N!==null&&N.renderEnd()};function uc(T,U,K,q){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Re=U.isArrayCamera?Lt:Ge;if(!T.frustumCulled||T.intersectsFrustum(Re)){q&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(et);let ye=ie.update(T),Ae=T.material;Ae.visible&&M.push(T,ye,Ae,K,Ct.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Re=U.isArrayCamera?Lt:Ge;if(!T.frustumCulled||T.intersectsFrustum(Re)){let ye=ie.update(T),Ae=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ct.copy(ye.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(et)),Array.isArray(Ae)){let Ne=ye.groups;for(let qe=0,Ke=Ne.length;qe<Ke;qe++){let Ie=Ne[qe],je=Ae[Ie.materialIndex];je&&je.visible&&M.push(T,ye,je,K,Ct.z,Ie,U)}}else Ae.visible&&M.push(T,ye,Ae,K,Ct.z,null,U)}}}let xe=T.children;for(let Re=0,ye=xe.length;Re<ye;Re++)uc(xe[Re],U,K,q)}function hh(T,U,K,q){let{opaque:Y,transmissive:xe,transparent:Re}=T;A.setupLightsView(K),Mt===!0&&Q.setGlobalState(R.clippingPlanes,K),q&&be.viewport($.copy(q)),Y.length>0&&Wr(Y,U,K),xe.length>0&&Wr(xe,U,K),Re.length>0&&Wr(Re,U,K),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function dh(T,U,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let Ie=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Tt(1,1,{generateMipmaps:!0,type:Ie?Dt:Rn,minFilter:Ss,samples:Math.max(4,dt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let xe=A.state.transmissionRenderTarget[q.id],Re=q.viewport||$;xe.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(H),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),mn&&L.render(K);let qe=R.toneMapping;R.toneMapping=is;let Ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),Mt===!0&&Q.setGlobalState(R.clippingPlanes,q),Wr(T,K,q),Me.updateMultisampleRenderTarget(xe),Me.updateRenderTargetMipmap(xe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let je=0,Rt=U.length;je<Rt;je++){let pt=U[je],{object:ct,geometry:Kt,material:Pe,group:cn}=pt;if(Pe.side===Cn&&ct.layers.test(q.layers)){let at=Pe.side;Pe.side=$t,Pe.needsUpdate=!0,ph(ct,K,q,Kt,Pe,cn),Pe.side=at,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Me.updateMultisampleRenderTarget(xe),Me.updateRenderTargetMipmap(xe))}R.setRenderTarget(ye,Ae,Ne),R.setClearColor(H,ae),Ke!==void 0&&(q.viewport=Ke),R.toneMapping=qe}function Wr(T,U,K){let q=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,xe=T.length;Y<xe;Y++){let Re=T[Y],{object:ye,geometry:Ae,group:Ne}=Re,qe=Re.material;qe.allowOverride===!0&&q!==null&&(qe=q),ye.layers.test(K.layers)&&ph(ye,U,K,Ae,qe,Ne)}}function ph(T,U,K,q,Y,xe){N!==null&&Y.isNodeMaterial&&N.setObject(T,Y),T.onBeforeRender(R,U,K,q,Y,xe),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(R,U,K,q,T,xe),Y.transparent===!0&&Y.side===Cn&&Y.forceSinglePass===!1?(Y.side=$t,Y.needsUpdate=!0,R.renderBufferDirect(K,U,q,Y,T,xe),Y.side=Xs,Y.needsUpdate=!0,R.renderBufferDirect(K,U,q,Y,T,xe),Y.side=Cn):R.renderBufferDirect(K,U,q,Y,T,xe),T.onAfterRender(R,U,K,q,Y,xe)}function fh(T){let U=0;for(let K of T)K.texture!==null&&U++;return U}function Ea(T,U,K){U.isScene!==!0&&(U=Jt);let q=ue.get(T),Y=A.state.lights,xe=A.state.shadowsArray,Re=Y.state.version,ye=te.getParameters(T,Y.state,xe,U,K,A.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ye),Ne=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=E.get(T.envMap||q.environment,qe),q.envMapRotation=q.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",ot),Ne=new Map,q.programs=Ne,q.programVariants=new Map);let Ke=Ne.get(Ae);if(Ke!==void 0){if(q.currentProgram===Ke&&q.lightsStateVersion===Re)return gh(T,ye),Ke}else ye.uniforms=te.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,K,ye),T.onBeforeCompile(ye,R),Ke=te.acquireProgram(ye,Ae),Ne.set(Ae,Ke),q.uniforms=ye.uniforms;let Ie=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=Q.uniform),gh(T,ye),q.needsLights=Gf(T),q.lightsStateVersion=Re,q.needsLights&&(Ie.ambientLightColor.value=Y.state.ambient,Ie.lightProbe.value=Y.state.probe,Ie.sunLights.value=Y.state.sun,Ie.sunLightShadows.value=Y.state.sunShadow,Ie.directionalLights.value=Y.state.directional,Ie.directionalLightShadows.value=Y.state.directionalShadow,Ie.spotLights.value=Y.state.spot,Ie.spotLightShadows.value=Y.state.spotShadow,Ie.rectAreaLights.value=Y.state.rectArea,Ie.ltc_1.value=Y.state.rectAreaLTC1,Ie.ltc_2.value=Y.state.rectAreaLTC2,Ie.pointLights.value=Y.state.point,Ie.pointLightShadows.value=Y.state.pointShadow,Ie.hemisphereLights.value=Y.state.hemi,Ie.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ie.sunShadowCascade.value=Y.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Y.state.spotLightMatrix,Ie.spotLightMap.value=Y.state.spotLightMap,Ie.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=fh(A.state.lightProbeGridArray),q.currentProgram=Ke,q.uniformsList=null,Ke}function zf(T,U,K,q,Y){let xe=ue.get(T),Re=xe.currentProgram.id+","+q+","+Y,ye=xe.programVariants.get(Re);return ye===void 0?(ye=Ea(T,U,K),xe.programVariants.set(Re,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=q,xe.toneMapping=Y),ye}function mh(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=ra.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function gh(T,U){let K=ue.get(T);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Hf(T,U,K,q,Y){U.isScene!==!0&&(U=Jt),Me.resetTextureUnits();let xe=U.fog,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,ye=D===null?R.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Je.workingColorSpace,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ne=E.get(q.envMap||Re,Ae),qe=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ke=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!K.morphAttributes.position,je=!!K.morphAttributes.normal,Rt=!!K.morphAttributes.color,pt=is;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(pt=R.toneMapping);let ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Kt=ct!==void 0?ct.length:0,Pe=ue.get(q),cn=A.state.lights;if(Mt===!0&&(Ce===!0||T!==Z)){let xt=T===Z&&q.id===k;Q.setState(q,T,xt)}let at=!1,ci=!1;q.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==cn.state.version||Y.isBatchedMesh&&Pe.batching===!1||!Y.isBatchedMesh&&Pe.batching===!0||Y.isBatchedMesh&&Pe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pe.instancing===!1||!Y.isInstancedMesh&&Pe.instancing===!0||Y.isSkinnedMesh&&Pe.skinning===!1||!Y.isSkinnedMesh&&Pe.skinning===!0||Y.isInstancedMesh&&Pe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pe.instancingMorph===!1&&Y.morphTexture!==null||Pe.envMap!==Ne||q.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection)||Pe.vertexAlphas!==qe||Pe.vertexTangents!==Ke||Pe.morphTargets!==Ie||Pe.morphNormals!==je||Pe.morphColors!==Rt||Pe.morphTargetsCount!==Kt||Pe.numLightProbeGrids!==fh(A.state.lightProbeGridArray)?at=!0:(Pe.outputColorSpace!==ye||Pe.toneMapping!==pt)&&(ci=!0):(at=!0,Pe.__version=q.version);let jt=Pe.currentProgram;(at===!0||ci===!0)&&(jt=ci===!0?zf(q,U,Y,ye,pt):Ea(q,U,Y),N&&q.isNodeMaterial&&N.onUpdateProgram(q,jt,Pe));let $r=!1,Ns=!1,ui=!1,st=jt.getUniforms(),Gt=Pe.uniforms;if(be.useProgram(jt.program)&&($r=!0,Ns=!0,ui=!0),q.id!==k&&(k=q.id,Ns=!0),$r||Z!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),st.setValue(F,"projectionMatrix",T.projectionMatrix),st.setValue(F,"viewMatrix",T.matrixWorldInverse);let Bt=st.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,Mn.setFromMatrixPosition(T.matrixWorld)),dt.logarithmicDepthBuffer&&st.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&st.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Ns=!0,ui=!0)}if(Pe.needsLights&&(cn.state.sunShadowMap.length>0&&st.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Me),cn.state.directionalShadowMap.length>0&&st.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Me),cn.state.spotShadowMap.length>0&&st.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Me),cn.state.pointShadowMap.length>0&&st.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Me)),Y.isSkinnedMesh){st.setOptional(F,Y,"bindMatrix"),st.setOptional(F,Y,"bindMatrixInverse");let xt=Y.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),st.setValue(F,"boneTexture",xt.boneTexture,Me))}Y.isBatchedMesh&&(st.setOptional(F,Y,"batchingTexture"),st.setValue(F,"batchingTexture",Y._matricesTexture,Me),st.setOptional(F,Y,"batchingIdTexture"),st.setValue(F,"batchingIdTexture",Y._indirectTexture,Me),st.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&st.setValue(F,"batchingColorTexture",Y._colorsTexture,Me));let Hn=K.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ne.update(Y,K,jt),(Ns||Pe.receiveShadow!==Y.receiveShadow)&&(Pe.receiveShadow=Y.receiveShadow,st.setValue(F,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(Gt.envMapIntensity.value=U.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=T_()),Ns){if(st.setValue(F,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&Vf(Gt,ui),xe&&q.fog===!0&&le.refreshFogUniforms(Gt,xe),le.refreshMaterialUniforms(Gt,q,fe,ge,A.state.transmissionRenderTarget[T.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let xt=S,Bt=0;for(let hs of A.state.lightProbeGridArray)hs.texture!==null&&(xt.textures[Bt]=hs.texture,xt.min[Bt]=hs.boundingBox.min,xt.max[Bt]=hs.boundingBox.max,xt.resolution[Bt]=hs.resolution,Bt++);for(let hs in xt)xt[hs].length=Bt;Gt.probesSH.value=xt.textures,Gt.probesMin.value=xt.min,Gt.probesMax.value=xt.max,Gt.probesResolution.value=xt.resolution}ra.upload(F,mh(Pe),Gt,Me)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ra.upload(F,mh(Pe),Gt,Me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&st.setValue(F,"center",Y.center),st.setValue(F,"modelViewMatrix",Y.modelViewMatrix),st.setValue(F,"normalMatrix",Y.normalMatrix),st.setValue(F,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let xt=q.uniformsGroups;for(let Bt=0,hs=xt.length;Bt<hs;Bt++){let yh=xt[Bt];De.update(yh,jt),De.bind(yh,jt)}}return jt}function Vf(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Gf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,U,K){let q=ue.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ue.get(T.texture).__webglTexture=U,ue.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let K=ue.get(T);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,K=0){D=T,J=U,X=K;let q=null,Y=!1,xe=!1;if(T){let ye=ue.get(T);if(ye.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(F.FRAMEBUFFER,ye.__webglFramebuffer),$.copy(T.viewport),ee.copy(T.scissor),ve=T.scissorTest,be.viewport($),be.scissor(ee),be.setScissorTest(ve),k=-1;return}else if(ye.__webglFramebuffer===void 0)Me.setupRenderTarget(T);else if(ye.__hasExternalTextures)Me.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qe=T.depthTexture;if(ye.__boundDepthTexture!==qe){if(qe!==null&&ue.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(T)}}let Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);let Ne=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?q=Ne[U][K]:q=Ne[U],Y=!0):T.samples>0&&Me.useMultisampledRTT(T)===!1?q=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?q=Ne[K]:q=Ne,$.copy(T.viewport),ee.copy(T.scissor),ve=T.scissorTest}else $.copy(Ee).multiplyScalar(fe).floor(),ee.copy(tt).multiplyScalar(fe).floor(),ve=nt;if(K!==0&&(q=G),be.bindFramebuffer(F.FRAMEBUFFER,q)&&be.drawBuffers(T,q),be.viewport($),be.scissor(ee),be.setScissorTest(ve),Y){let ye=ue.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,K)}else if(xe){let ye=U;for(let Ae=0;Ae<T.textures.length;Ae++){let Ne=ue.get(T.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,K,ye)}}else if(T!==null&&K!==0){let ye=ue.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,K)}k=-1};function vh(T){let U=ue.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=dt.textureFormatReadable(T.format),U.__typeReadable=dt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,K,q,Y,xe,Re,ye=0){if(!(T&&T.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Ae=Ae[Re],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){be.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let Ne=T.textures[ye],qe=Ne.format,Ke=Ne.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);let Ie=vh(Ne);if(Ie.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-q&&K>=0&&K<=T.height-Y&&F.readPixels(U,K,q,Y,oe.convert(qe),oe.convert(Ke),xe)}finally{let Ne=D!==null?ue.get(D).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,U,K,q,Y,xe,Re,ye=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Ae=Ae[Re],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(U>=0&&U<=T.width-q&&K>=0&&K<=T.height-Y){be.bindFramebuffer(F.FRAMEBUFFER,Ae);let Ne=T.textures[ye],qe=Ne.format,Ke=Ne.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);let Ie=vh(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,je),F.bufferData(F.PIXEL_PACK_BUFFER,xe.byteLength,F.STREAM_READ),F.readPixels(U,K,q,Y,oe.convert(qe),oe.convert(Ke),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Rt=D!==null?ue.get(D).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Rt);let pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await wd(F,pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(je),F.deleteSync(pt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,K=0){let q=Math.pow(2,-K),Y=Math.floor(T.image.width*q),xe=Math.floor(T.image.height*q),Re=U!==null?U.x:0,ye=U!==null?U.y:0;Me.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Re,ye,Y,xe),be.unbindTexture()},this.copyTextureToTexture=function(T,U,K=null,q=null,Y=0,xe=0){let Re,ye,Ae,Ne,qe,Ke,Ie,je,Rt,pt=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(K!==null)Re=K.max.x-K.min.x,ye=K.max.y-K.min.y,Ae=K.isBox3?K.max.z-K.min.z:1,Ne=K.min.x,qe=K.min.y,Ke=K.isBox3?K.min.z:0;else{let st=Math.pow(2,-Y);Re=Math.floor(pt.width*st),ye=Math.floor(pt.height*st),T.isDataArrayTexture?Ae=pt.depth:T.isData3DTexture?Ae=Math.floor(pt.depth*st):Ae=1,Ne=0,qe=0,Ke=0}q!==null?(Ie=q.x,je=q.y,Rt=q.z):(Ie=0,je=0,Rt=0);let ct=oe.convert(U.format),Kt=oe.convert(U.type),Pe;U.isData3DTexture?(Me.setTexture3D(U,0),Pe=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Me.setTexture2DArray(U,0),Pe=F.TEXTURE_2D_ARRAY):(Me.setTexture2D(U,0),Pe=F.TEXTURE_2D),be.activeTexture(F.TEXTURE0),be.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),be.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),be.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let cn=be.getParameter(F.UNPACK_ROW_LENGTH),at=be.getParameter(F.UNPACK_IMAGE_HEIGHT),ci=be.getParameter(F.UNPACK_SKIP_PIXELS),jt=be.getParameter(F.UNPACK_SKIP_ROWS),$r=be.getParameter(F.UNPACK_SKIP_IMAGES);be.pixelStorei(F.UNPACK_ROW_LENGTH,pt.width),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt.height),be.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),be.pixelStorei(F.UNPACK_SKIP_ROWS,qe),be.pixelStorei(F.UNPACK_SKIP_IMAGES,Ke);let Ns=T.isDataArrayTexture||T.isData3DTexture,ui=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let st=ue.get(T),Gt=ue.get(U),Hn=ue.get(st.__renderTarget),xt=ue.get(Gt.__renderTarget);be.bindFramebuffer(F.READ_FRAMEBUFFER,Hn.__webglFramebuffer),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Bt=0;Bt<Ae;Bt++)Ns&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(T).__webglTexture,Y,Ke+Bt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(U).__webglTexture,xe,Rt+Bt)),F.blitFramebuffer(Ne,qe,Ne+Re,qe+ye,Ie,je,Ie+Re,je+ye,F.DEPTH_BUFFER_BIT,F.NEAREST);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||ue.has(T)){let st=ue.get(T),Gt=ue.get(U);be.bindFramebuffer(F.READ_FRAMEBUFFER,P),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Hn=0;Hn<Ae;Hn++)Ns?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,st.__webglTexture,Y,Ke+Hn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,st.__webglTexture,Y),ui?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.__webglTexture,xe,Rt+Hn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,xe),Y!==0?F.blitFramebuffer(Ne,qe,Ne+Re,qe+ye,Ie,je,Ie+Re,je+ye,F.COLOR_BUFFER_BIT,F.NEAREST):ui?F.copyTexSubImage3D(Pe,xe,Ie,je,Rt+Hn,Ne,qe,Re,ye):F.copyTexSubImage2D(Pe,xe,Ie,je,Ne,qe,Re,ye);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ui?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Pe,xe,Ie,je,Rt,Re,ye,Ae,ct,Kt,pt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,xe,Ie,je,Rt,Re,ye,Ae,ct,pt.data):F.texSubImage3D(Pe,xe,Ie,je,Rt,Re,ye,Ae,ct,Kt,pt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xe,Ie,je,Re,ye,ct,Kt,pt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xe,Ie,je,pt.width,pt.height,ct,pt.data):F.texSubImage2D(F.TEXTURE_2D,xe,Ie,je,Re,ye,ct,Kt,pt);be.pixelStorei(F.UNPACK_ROW_LENGTH,cn),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at),be.pixelStorei(F.UNPACK_SKIP_PIXELS,ci),be.pixelStorei(F.UNPACK_SKIP_ROWS,jt),be.pixelStorei(F.UNPACK_SKIP_IMAGES,$r),xe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Pe),be.unbindTexture()},this.initRenderTarget=function(T){ue.get(T).__webglFramebuffer===void 0&&Me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Me.setTextureCube(T,0):T.isData3DTexture?Me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Me.setTexture2DArray(T,0):Me.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){J=0,X=0,D=null,be.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var nn={high:{label:"High",scale:1,minScale:.75,maxDpr:2,surface:5,spots:!0,particles:9e3,glow:2,rays:!0,lens:{res:1,taps:4},stars:7e3,bloom:{strength:.42,radius:.32,threshold:.9,res:1},cells:!0},medium:{label:"Medium",scale:.85,minScale:.7,maxDpr:1.5,surface:3,spots:!0,particles:4e3,glow:1,rays:!1,lens:{res:.75,taps:1},stars:4e3,bloom:{strength:.35,radius:.3,threshold:.92,res:.5},cells:!1},low:{label:"Low",scale:.65,minScale:.5,maxDpr:1,surface:1,spots:!1,particles:1500,glow:1,rays:!1,lens:{res:.5,taps:1},stars:1600,bloom:null,cells:!1}},Ol=["low","medium","high"],Js={frames:90,fast:18.5,keepHigh:19.5,slow:34,timeout:6e3},vr={fps:30,seconds:4,step:.1};function cp(){try{let n=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(n.getContext("webgl2")||n.getContext("webgl")))}catch{return!1}}function up(n){let e=new Ul({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});return e.toneMapping=yi,e.toneMappingExposure=1,e.outputColorSpace=un,e.setClearColor(66055,1),e}var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},A_=new Zs(-1,1,1,-1,0,1),Au=class extends Wt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}},E_=new Au,Ks=class{constructor(e){this._mesh=new vt(E_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,A_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ca=class extends In{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ts.clone(e.uniforms),this.material=new rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ks(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yr=class extends In{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},Bl=class extends In{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var zl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let s=e.getSize(new Oe);this._width=s.width,this._height=s.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ca(la),this.copyPass.material.blending=bs,this.timer=new ja}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),s=!1;for(let i=0,a=this.passes.length;i<a;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),r.needsSwap){if(s){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yr!==void 0&&(r instanceof yr?s=!0:r instanceof Bl&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hl=class extends In{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ke}render(e,t,s){let i=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var hp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ua=class n extends In{constructor(e,t=1,s,i){super(),this.strength=t,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(a,r,{type:Dt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Tt(a,r,{type:Dt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Tt(a,r,{type:Dt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}let o=hp;this.highPassUniforms=Ts.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Oe(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ts.clone(la.uniforms),this.blendMaterial=new rt({uniforms:this.copyUniforms,vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,premultipliedAlpha:!0,blending:qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new Gs,this._fsQuad=new Ks(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Oe(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],s=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(s*s))/s);let i=[],a=[];for(let r=1;r<e;r+=2){let o=t[r],l=r+1<e?t[r+1]:0,c=o+l;i.push((r*o+(r+1)*l)/c),a.push(c)}return new rt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ua.BlurDirectionX=new Oe(1,0);ua.BlurDirectionY=new Oe(0,1);var _r={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vl=class extends In{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ts.clone(_r.uniforms),this.material=new Qi({name:_r.name,uniforms:this.uniforms,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader}),this._fsQuad=new Ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===it&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===er?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ir?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ar?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xr=`
  float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0, n = 0.0; for (int i = 0; i < OCTAVES; i++){ s += a * noise3(p); n += a; p = p * 2.03 + 19.1; a *= 0.5; } return s / n; }
`;function C_(n){let e=new Float32Array(n*3),t=new Float32Array(n),s=new Float32Array(n*3),i=12345,a=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let c=0;c<n;c++){let h=a()*2-1,d=a()*Math.PI*2,u=Math.sqrt(1-h*h);e[c*3]=u*Math.cos(d)*9e3,e[c*3+1]=h*9e3,e[c*3+2]=u*Math.sin(d)*9e3;let p=a();t[c]=.9+2.6*p*p*p+(a()<.006?2.2:0);let v=a(),y=v<.12?[.7,.8,1]:v<.3?[1,.78,.55]:v<.55?[1,.93,.82]:[.93,.95,1],f=.85+.15*a();s[c*3]=y[0]*f,s[c*3+1]=y[1]*f,s[c*3+2]=y[2]*f}let r=new Wt;r.setAttribute("position",new Nt(e,3)),r.setAttribute("aSize",new Nt(t,1)),r.setAttribute("aTint",new Nt(s,3));let o=new rt({uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a, a); }`,blending:qn,depthWrite:!1,transparent:!0}),l=new Ki(r,o);return l.frustumCulled=!1,l.renderOrder=-3,l}var R_=`
  uniform vec3 uBand; uniform float uGain; varying vec3 vDir;
  ${xr}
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
  }`,dp=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,I_=`
  float worley(vec3 p){ vec3 i = floor(p), f = fract(p); float d = 8.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 g = vec3(float(x), float(y), float(z));
      vec3 o = vec3(hash3(i + g), hash3(i + g + 17.13), hash3(i + g + 31.71));
      vec3 r = g + o - f; d = min(d, dot(r, r));
    }
    return sqrt(d); }
`,pp=`
  uniform vec3 uColor; uniform float uTime; uniform float uCut; uniform float uBright; uniform float uSpots; uniform float uCells; uniform float uConv;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${xr}
  #ifdef CELLS
  ${I_}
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
  }`,As=8,P_=`
  uniform float uOuter[${As}]; uniform vec3 uCol[${As}]; uniform float uBurn[${As}]; uniform int uN; uniform float uTime; uniform float uBright;
  varying vec3 vP;
  ${xr}
  void main(){
    float r = length(vP.xy);
    if (r > 1.0) discard;
    vec3 col = vec3(0.0); float edge = 1.0, outer = 1.0, inner = 0.0, burn = 0.0; int k = -1;
    for (int i = 0; i < ${As}; i++) {
      if (i >= uN) break;
      if (r <= uOuter[i]) { k = i; col = uCol[i]; outer = uOuter[i]; burn = uBurn[i]; }
    }
    for (int i = 0; i < ${As}; i++) { if (i == k + 1 && i < uN) inner = uOuter[i]; }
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
  }`,fp="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",mp=`
  uniform vec3 uColor; uniform float uStrength; uniform float uFall; uniform float uTime; uniform float uRays;
  varying vec2 vUv;
  void main(){
    vec2 p = (vUv - 0.5) * 2.0; float d = length(p);
    float a = exp(-max(d - 0.18, 0.0) * uFall) * smoothstep(1.0, 0.7, d);
    float ang = atan(p.y, p.x);
    a *= 1.0 + uRays * (0.35 * sin(ang * 7.0 + uTime * 0.2) * sin(ang * 3.0 - uTime * 0.13));
    gl_FragColor = vec4(uColor * a * uStrength, 1.0);
  }`,L_=`
  attribute vec3 aDir; attribute float aR; attribute vec3 aCol; attribute float aSize;
  uniform float uRadius; uniform float uPx; varying vec3 vCol;
  void main(){
    vec3 p = aDir * uRadius * aR;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vCol = aCol;
    gl_PointSize = clamp(aSize * uRadius * 0.2 * uPx / max(-mv.z, 0.1), 1.5, 14.0);
    gl_Position = projectionMatrix * mv;
  }`,N_=`
  uniform float uAlpha; varying vec3 vCol;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * uAlpha * 0.7; gl_FragColor = vec4(vCol * a, a); }`;function gp(n,e){let t=e==="nebula"?777:4242,s=()=>(t=t*16807%2147483647)/2147483647,i=new Float32Array(n*3),a=new Float32Array(n),r=new Float32Array(n*3),o=new Float32Array(n),l=new V;for(let u=0;u<n;u++){let p=s()*2-1,v=s()*Math.PI*2,y=Math.sqrt(1-p*p);l.set(y*Math.cos(v),p,y*Math.sin(v));let f;if(e==="nebula"){f=(.75+.55*l.y*l.y)*(.92+.16*s()),s()<.35&&(f*=.55+.35*s());let x=Math.min(1,Math.max(0,(f-.4)/.9));r[u*3]=.35+.65*x,r[u*3+1]=.85-.55*x,r[u*3+2]=.8-.45*x,o[u]=.05+.08*s()}else{f=(.9+.12*(Math.sin(l.x*9+1.3)*Math.sin(l.y*7+.4)*Math.sin(l.z*8+2.1)))*(.94+.12*s());let x=s();r[u*3]=1,r[u*3+1]=.55+.4*x,r[u*3+2]=.3+.5*x*x,o[u]=.05+.1*s()}i[u*3]=l.x,i[u*3+1]=l.y,i[u*3+2]=l.z,a[u]=f}let c=new Wt;c.setAttribute("position",new Nt(new Float32Array(n*3),3)),c.setAttribute("aDir",new Nt(i,3)),c.setAttribute("aR",new Nt(a,1)),c.setAttribute("aCol",new Nt(r,3)),c.setAttribute("aSize",new Nt(o,1));let h=new rt({uniforms:{uRadius:{value:1},uAlpha:{value:0},uPx:{value:400}},vertexShader:L_,fragmentShader:N_,blending:qn,depthWrite:!1,transparent:!0}),d=new Ki(c,h);return d.frustumCulled=!1,d.visible=!1,d}var D_=`
  uniform float uStretch; varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main(){ vec3 p = position * vec3(1.0, uStretch, 1.0); vObj = position; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * (normal * vec3(1.0, 1.0 / uStretch, 1.0))); gl_Position = projectionMatrix * viewMatrix * w; }`,U_=`
  uniform vec3 uIn; uniform vec3 uOut; uniform float uAlpha; uniform float uTime; uniform float uSeed; uniform float uRing;
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${xr}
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
  }`,k_=`
  uniform vec3 uColor; uniform float uBright; uniform float uTime; varying vec3 vN; varying vec3 vW; varying vec3 vObj;
  ${xr}
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    float n = fbm(vObj * 6.0 + vec3(uTime * 0.05, 0.0, 0.0));
    vec3 c = uColor * (0.5 + 0.5 * pow(mu, 0.5)) * (0.85 + 0.3 * n) * uBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,F_=`
  varying vec3 vN; varying vec3 vW;
  void main(){ vec3 V = normalize(cameraPosition - vW); float mu = max(dot(normalize(vN), V), 0.0);
    vec3 c = mix(vec3(0.05, 0.10, 0.22), vec3(0.16, 0.32, 0.6), mu);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`,vp="varying vec3 vN; varying vec3 vW; varying vec3 vObj; void main(){ vObj = normalize(position); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",O_=`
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
  }`,B_={uniforms:{tDiffuse:{value:null},uRes:{value:new Oe(1,1)},uCenter:{value:new Oe},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function yp(n){let e=new Ji,t=new hn(40,16/10,.01,4e4),s=null,i=null,a=new V(-Math.SQRT1_2,-.3,-Math.SQRT1_2).normalize(),r=new V().crossVectors(a,new V(.25,1,0)).normalize(),o=new rt({uniforms:{uBand:{value:r},uGain:{value:1}},defines:{OCTAVES:3},side:$t,depthWrite:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:R_}),l=new vt(new ss(12e3,48,24),o);l.renderOrder=-4,l.frustumCulled=!1,e.add(l);let c=new es;e.add(c);let h={uColor:{value:new ke(1,1,1)},uTime:{value:0},uCut:{value:0},uBright:{value:1.15},uSpots:{value:1},uCells:{value:12},uConv:{value:1}},d=new rt({uniforms:h,vertexShader:dp,fragmentShader:pp,defines:{OCTAVES:3}}),u=new vt(new ss(1,96,64),d);c.add(u);let p={uOuter:{value:new Array(As).fill(0)},uCol:{value:Array.from({length:As},()=>new ke)},uBurn:{value:new Array(As).fill(0)},uN:{value:0},uTime:{value:0},uBright:{value:1}},v=new rt({uniforms:p,side:Cn,defines:{OCTAVES:2},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:P_}),y=new Xa(1,96,-Math.PI/2,Math.PI),f=new vt(y,v);f.rotation.y=-Math.PI/2;let g=new vt(y,v),x=new es;x.add(f,g),x.visible=!1,c.add(x);let w=ze=>{let ue=new rt({uniforms:{uColor:{value:new ke},uStrength:{value:0},uFall:{value:ze},uTime:{value:0},uRays:{value:0}},vertexShader:fp,fragmentShader:mp,blending:qn,transparent:!0,depthWrite:!1}),Me=new vt(new xs(1,1),ue);return Me.renderOrder=2,Me.visible=!1,e.add(Me),Me},S=[w(5.5),w(2.2)],M={uColor:{value:new ke(1,1,1)},uTime:h.uTime,uCut:{value:0},uBright:{value:1.1},uSpots:{value:.5},uCells:{value:12},uConv:{value:1}},A=new rt({uniforms:M,vertexShader:dp,fragmentShader:pp,defines:{OCTAVES:2}}),m=new vt(new ss(1,32,20),A);m.visible=!1,e.add(m);let _=w(5.5),C=new V,R=new V,I=null;function N(ze,ue,Me,E){R.copy(ue).sub(t.position);let b=R.length(),O=Math.min(Me,b*.5);R.normalize().multiplyScalar(O).add(ue),Jt(ze,Me*E*((b+O)/b),R)}let G=null,P=null,z=(ze,ue,Me,E,b)=>{let O=new rt({uniforms:{uIn:{value:new ke(...ze)},uOut:{value:new ke(...ue)},uAlpha:{value:0},uTime:{value:0},uSeed:{value:E},uStretch:{value:Me},uRing:{value:b}},vertexShader:D_,fragmentShader:U_,defines:{OCTAVES:3},blending:qn,transparent:!0,depthWrite:!1,side:Cn}),ie=new vt(new ss(1,64,48),O);return ie.visible=!1,ie.renderOrder=3,e.add(ie),ie},J=z([.2,.75,.7],[.95,.25,.3],1.3,3,1),X=z([1,.85,.55],[1,.35,.12],1,11,0),D=[new ke(.85,.92,1),new ke(1,.75,.45)],k=[new ke(1,.55,.25),new ke(.85,.18,.1)],Z={uColor:{value:new ke(.85,.9,1)},uBright:{value:2.2},uTime:{value:0}},$=new rt({uniforms:Z,vertexShader:vp,fragmentShader:k_,defines:{OCTAVES:2}}),ee=new vt(new ss(1,48,32),$);ee.visible=!1,e.add(ee);let ve=new vt(new xs(1,1),new rt({uniforms:{uColor:{value:new ke(.7,.8,1)},uStrength:{value:.8},uFall:{value:4.5},uTime:{value:0},uRays:{value:0}},vertexShader:fp,fragmentShader:mp,blending:qn,transparent:!0,depthWrite:!1}));ve.visible=!1,ve.renderOrder=2,e.add(ve);let H=new vt(new ss(1,48,32),new rt({vertexShader:vp,fragmentShader:F_}));H.visible=!1,e.add(H);let ae=new vt(new Ya(1,1.03,96),new Gs({color:9416920,transparent:!0,depthWrite:!1,toneMapped:!1}));ae.visible=!1,e.add(ae);let me=null,ge=new rt({uniforms:{tScene:{value:null},uRes:{value:new Oe(1,1)},uCenter:{value:new Oe},uDisc:{value:10},uThetaE:{value:16},uTaps:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:O_,depthTest:!1,depthWrite:!1}),fe=new Ji,He=new vt(new xs(2,2),ge);He.frustumCulled=!1,fe.add(He);let lt=new Zs(-1,1,1,-1,0,1),Ee=null,tt=null,nt=null,Ge={w:1,h:1,pr:1};function Lt(){Ee&&(Ee.dispose(),Ee=null),s.bloom&&(Ee=new zl(n),Ee.addPass(new Hl(e,t)),nt=new ca(B_),nt.enabled=!1,Ee.addPass(nt),tt=new ua(new Oe(Ge.w*s.bloom.res,Ge.h*s.bloom.res),s.bloom.strength,s.bloom.radius,s.bloom.threshold),Ee.addPass(tt),Ee.addPass(new Vl),Mt(Ge.w,Ge.h,Ge.pr))}function Mt(ze,ue,Me){Ge={w:ze,h:ue,pr:Me},Ee&&(Ee.setPixelRatio(Me),Ee.setSize(ze,ue),tt.resolution.set(ze*Me*s.bloom.res,ue*Me*s.bloom.res))}let Ce={kmPerUnit:1,starRadius:1,starVisible:!0,cut:0,layers:[],temp:5772,bright:1,glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0},et=new V,Mn=new V;function Ct(ze){s=ze,i&&(e.remove(i),i.geometry.dispose(),i.material.dispose()),i=C_(s.stars),e.add(i),o.defines={OCTAVES:Math.min(4,s.surface)},s.surface<=1&&(o.defines.SKY_PLAIN=1),o.needsUpdate=!0,v.defines={OCTAVES:s.surface<=1?1:2},v.needsUpdate=!0,d.defines={OCTAVES:s.surface},s.spots&&(d.defines.SPOTS=1),s.cells&&(d.defines.CELLS=1),d.needsUpdate=!0,A.defines={OCTAVES:Math.min(2,s.surface)},s.spots&&(A.defines.SPOTS=1),A.needsUpdate=!0;for(let ue of[G,P])ue&&(e.remove(ue),ue.geometry.dispose(),ue.material.dispose());G=gp(s.particles,"nebula"),e.add(G);for(let ue of[J,X,ee])ue.material.defines={OCTAVES:Math.max(2,Math.min(4,s.surface-1))},s.surface<=1&&(ue.material.defines.NO_RIDGE=1),ue.material.needsUpdate=!0;P=gp(s.particles,"sn"),e.add(P),me&&(me.dispose(),me=null),Lt()}function Jt(ze,ue,Me){Me?ze.position.copy(Me):ze.position.set(0,0,0),ze.quaternion.copy(t.quaternion),ze.scale.set(ue,ue,ue)}function mn(ze,ue,Me){Object.assign(Ce,Me);let E=Ce.kmPerUnit,b=Ce.starRadius/E,O=Me.layout||null;I=O,C.set(1,0,0).applyQuaternion(t.quaternion),c.position.copy(C).multiplyScalar(O?O.main:0),c.visible=Ce.starVisible&&b>1e-4,c.scale.setScalar(Math.max(b,1e-4)),h.uTime.value=ue,h.uCut.value=Ce.cut>.5?1:0,h.uBright.value=(s.bloom?1:1.12)*Ce.bright,h.uSpots.value=Math.max(0,Math.min(1,(6500-(Ce.temp||6e3))/1500)),h.uConv.value=Math.max(.15,Math.min(1,(12e3-(Ce.temp||6e3))/6e3)),h.uCells.value=Ce.cellScale||12,x.visible=Ce.cut>.5&&c.visible,p.uTime.value=ue,p.uBright.value=Math.max(.4,Ce.bright);let ie=Ce.layers.slice(0,As);p.uN.value=ie.length,ie.forEach((W,re)=>{p.uOuter.value[re]=W.outer,p.uCol.value[re].setRGB(W.color[0],W.color[1],W.color[2]),p.uBurn.value[re]=W.role==="core"||W.role==="shell"?1:0});let te=Ce.rgb||[1,1,1];h.uColor.value.setRGB(te[0],te[1],te[2]);let le=Ce.glow*(c.visible?1:0);S.forEach((W,re)=>{let oe=le>.01&&re<s.glow;if(W.visible=oe,!oe)return;N(W,c.position,b,re?5.2:2.7);let de=W.material.uniforms;de.uColor.value.setRGB(te[0],te[1],te[2]),de.uStrength.value=le*(s.bloom?re?.07:.45:re?.3:.8)*Ce.bright,de.uTime.value=ue,de.uRays.value=s.rays?.55:0});let pe=O&&O.sun!==null?O.sunR:0;if(m.visible=!!(O&&O.sun!==null&&O.sunDraw)&&c.visible,_.visible=m.visible&&s.glow>1,m.visible){m.position.copy(C).multiplyScalar(O.sun),m.scale.setScalar(Math.max(pe,1e-5)),M.uColor.value.setRGB(O.sunRgb[0],O.sunRgb[1],O.sunRgb[2]),M.uBright.value=s.bloom?1:1.12,N(_,m.position,pe,2.7);let W=_.material.uniforms;W.uColor.value.setRGB(O.sunRgb[0],O.sunRgb[1],O.sunRgb[2]),W.uStrength.value=s.bloom?.45:.8,W.uTime.value=ue,W.uRays.value=0}let j=n.domElement.height/(2*Math.tan(Jn.degToRad(t.fov/2))),Q=Math.max(0,Math.min(1,Ce.snHeat===void 0?.5:Ce.snHeat));X.material.uniforms.uIn.value.copy(k[0]).lerp(D[0],Q),X.material.uniforms.uOut.value.copy(k[1]).lerp(D[1],Q);for(let[W,re,oe]of[[J,Ce.nebula,Ce.nebulaAlpha],[X,Ce.sn,Ce.snAlpha]])W.visible=oe>.005,W.scale.setScalar(Math.max(re,1e-4)*.97),W.material.uniforms.uAlpha.value=oe*(W===J?s.bloom?.42:.75:s.bloom?.55:.7),W.material.uniforms.uTime.value=ue;for(let[W,re,oe]of[[G,Ce.nebula,Ce.nebulaAlpha],[P,Ce.sn,Ce.snAlpha]])W.visible=oe>.005,W.material.uniforms.uRadius.value=re,W.material.uniforms.uAlpha.value=oe*(W===G?.45:.8),W.material.uniforms.uPx.value=j;let he=Ce.remnantRadius/E;ee.visible=!!Ce.remnant&&Ce.remnantAlpha>.01,ee.scale.setScalar(Math.max(he,1e-5)),Z.uBright.value=(Ce.remnant==="ns"?1.5:1.35)*Ce.remnantAlpha,Ce.remnant==="ns"?Z.uColor.value.setRGB(.5,.66,1):Z.uColor.value.setRGB(.88,.93,1),Z.uTime.value=ue;let L=7/(n.domElement.height/(2*Math.tan(Jn.degToRad(t.fov/2))*t.position.length())),ne=!!Ce.remnant&&Ce.remnantPoint;if(ve.visible=ee.visible||ne,ve.visible&&(Jt(ve,Math.max(he*4,L*n.getPixelRatio()*6)),ve.material.uniforms.uStrength.value=.8*Math.max(Ce.remnantAlpha,ne?1:0)),H.visible=Ce.earth,ae.visible=Ce.earth,Ce.earth){let W=Ce.earthRadius/E,re=Ce.earthOffset/E;H.scale.setScalar(W),H.position.set(0,0,0),Mn.set(1,0,0).applyQuaternion(t.quaternion),H.position.copy(Mn).multiplyScalar(re),Jt(ae,W*1.04,H.position)}i&&(i.material.uniforms.uScale.value=n.getPixelRatio()),o.uniforms.uGain.value+=((Ce.bh?4:1)-o.uniforms.uGain.value)*Math.min(1,ze*2)}function gn(ze){let ue=t.position.length();return ze/2/(Math.tan(Jn.degToRad(t.fov/2))*ue)}function F(ze,ue,Me){return et.copy(ze).project(t),et.z>-1&&et.z<1?{x:(et.x*.5+.5)*ue,y:(-et.y*.5+.5)*Me}:null}function vn(ze,ue,Me,E=new V){let b=Ce.starRadius/Ce.kmPerUnit,O=(ue+Me)/2*b,ie=Jn.degToRad(62-ze*19);return E.set(O*Math.cos(ie),O*Math.sin(ie),0).add(c.position)}let ht=(ze=new V)=>ze.copy(c.position),dt=(ze=new V)=>ze.copy(C).multiplyScalar(I&&I.sun!==null?I.sun:0);function be(){if(Ee){if(nt.enabled=!!Ce.bh,Ce.bh){let pe=Ge.w*Ge.pr,j=Ge.h*Ge.pr;et.set(0,0,0).project(t);let Q=j/2/(Math.tan(Jn.degToRad(t.fov/2))*t.position.length()),he=Ce.bhRadius/Ce.kmPerUnit*Q,L=nt.uniforms;L.uRes.value.set(pe,j),L.uCenter.value.set((et.x*.5+.5)*pe,(et.y*.5+.5)*j),L.uDisc.value=he,L.uThetaE.value=he*1.7,L.uTaps.value=s.lens.taps}Ee.render();return}if(!Ce.bh){n.setRenderTarget(null),n.render(e,t);return}let ze=n.getDrawingBufferSize(new Oe),ue=s.lens.res,Me=Math.max(2,Math.round(ze.x*ue)),E=Math.max(2,Math.round(ze.y*ue));(!me||me.width!==Me||me.height!==E)&&(me&&me.dispose(),me=new Tt(Me,E,{type:Dt,depthBuffer:!0})),n.setRenderTarget(me),n.render(e,t),n.setRenderTarget(null),et.set(0,0,0).project(t);let b=(et.x*.5+.5)*Me,O=(et.y*.5+.5)*E,ie=E/2/(Math.tan(Jn.degToRad(t.fov/2))*t.position.length()),te=Ce.bhRadius/Ce.kmPerUnit*ie,le=ge.uniforms;le.tScene.value=me.texture,le.uRes.value.set(Me,E),le.uCenter.value.set(b,O),le.uDisc.value=te,le.uThetaE.value=te*1.7,le.uTaps.value=s.lens.taps,n.render(fe,lt)}return{scene:e,camera:t,setTier:Ct,update:mn,render:be,resize:Mt,pixelsPerUnit:gn,project:F,layerAnchor:vn,starCenter:ht,sunCenter:dt,get tier(){return s}}}var _p={_about:{what:"The stars of the tool. Every duration and temperature carries its own source and status. The first build had three stars (1, 15 and 25 solar masses); the 5 solar mass star was added later, and on 30 November 2026 a 60 solar mass star took over the black-hole ending, so the 25 solar mass star now ends as a neutron star, as OpenStax Astronomy 2e gives for 10 to 40 solar masses. The 5 and 25 solar mass stars are optional: the completion code needs the 1, 15 and 60 solar mass stars.",added:"radius and surface_temperature of each stage were added during the first build (status to-verify); see REVIEW.md.",optional:'A star with "optional": true can be run like any other but is not needed for the completion code. Remove the flag to make it required.',checked:"Source check of 2026-11-30: a value marked sourced or calculated was checked against the source named in its own source field; a value still marked to-verify carries a note where a search found something but not enough. REVIEW.md, section 1, lists them."},stars:[{id:"m1",label:"1 solar mass",mass_solar:1,like:"a star like the Sun",origin_category:"lowmass",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["pp1","pp2","pp3","ppnet"],core_temperature:{value:15e6,unit:"K",source:"NASA, Sun facts (science.nasa.gov/sun/facts): the core is about 15 million degrees Celsius; OpenStax Astronomy 2e, Table 22.2: core temperature 15,000,000 K; checked 2026-11-30",status:"sourced"},duration:{value:1e10,unit:"years",source:"OpenStax Astronomy 2e, section 22.1: a star of 1 solar mass remains on the main sequence for roughly 10 billion years; NASA, Sun facts: formed 4.6 billion years ago, a little less than halfway through its life; checked 2026-11-30",status:"sourced"},radius:{value:1,unit:"solar radii",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674): radius 6.957 \xD7 10^8 m, effective temperature 5772 K; checked 2026-11-30",status:"sourced"},surface_temperature:{value:5772,unit:"K",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674): radius 6.957 \xD7 10^8 m, effective temperature 5772 K; checked 2026-11-30",status:"sourced"}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:1e8,unit:"K",source:"OpenStax Astronomy 2e, section 22.4: helium fusion begins once the core reaches a temperature of 100 million K; checked 2026-11-30",status:"sourced"},duration:{value:1e8,unit:"years",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30",status:"sourced"},note:"The star never gets hot enough to burn carbon.",radius:{value:10,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30",status:"sourced"},surface_temperature:{value:4800,unit:"K",source:"OpenStax Astronomy 2e, section 22.4, Table 22.4 (The Evolution of a Star with the Sun's Mass): helium fusion lasts 100 million years, surface temperature 4800 K, diameter 10 times the Sun's; checked 2026-11-30. The earlier figure was 4700 K.",status:"sourced"}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:.57,unit:"solar masses",source:"calculated from Cummings et al. 2018, The White Dwarf Initial-Final Mass Relation for Progenitor Stars From 0.85 to 7.5 solar masses (arXiv:1809.01673), equations 1 and 4: for a star of 1 solar mass, 0.56 solar masses (PARSEC-based fit) and 0.57 (MIST-based fit), with a scatter of 0.06 solar masses; checked 2026-11-30",status:"calculated",note:"Second source check, 30 November 2026. The earlier figure was 0.6 solar masses, the typical textbook value."},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m5",label:"5 solar masses",mass_solar:5,like:"a blue-white star",origin_category:"lowmass",optional:!0,stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:27e6,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."},duration:{value:882e5,unit:"years",source:"Ekstr\xF6m et al. 2012, Grids of stellar models with rotation I: Models from 0.8 to 120 solar masses at solar metallicity (Z = 0.014), A&A 537, A146 (arXiv:1110.5049), Table 2: the 5 solar mass model without rotation, tH = 88.193 million years (the duration of the phase); checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026. The earlier figure was 100,000,000 years."},radius:{value:3,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."},surface_temperature:{value:16e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:13e7,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."},duration:{value:194e5,unit:"years",source:"Ekstr\xF6m et al. 2012, Grids of stellar models with rotation I: Models from 0.8 to 120 solar masses at solar metallicity (Z = 0.014), A&A 537, A146 (arXiv:1110.5049), Table 2: the 5 solar mass model without rotation, tHe = 19.380 million years (the duration of the phase); checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026. The earlier figure was 20,000,000 years."},note:"Like the Sun, this star never gets hot enough to burn carbon.",radius:{value:40,unit:"solar radii",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."},surface_temperature:{value:5e3,unit:"K",source:"typical value for a star of about 5 solar masses, added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: no source giving this value for a star of about 5 solar masses was found among the sources consulted (NIST, IAU, NASA, OpenStax Astronomy 2e, Woosley and Janka 2005, Weaver and Woosley 1978). OpenStax Table 22.1 brackets it: 10 million years on the main sequence for 16 solar masses, 500 million for 3.3. Second source check, 30 November 2026: Ekstr\xF6m et al. 2012 (arXiv:1110.5049), the Geneva grid, gives this mass's lifetimes in its Table 2 but no temperatures or radii; those are in the grid's electronic tracks, which could not be reached from the build environment."}}],ending:{event:"planetary nebula",remnant:"white dwarf",remnant_mass:{value:1,unit:"solar masses",source:"calculated from Cummings et al. 2018, The White Dwarf Initial-Final Mass Relation for Progenitor Stars From 0.85 to 7.5 solar masses (arXiv:1809.01673), equations 3 and 6: for a star of 5 solar masses, 0.98 solar masses (PARSEC-based fit) and 1.01 (MIST-based fit), with a scatter of 0.06 solar masses; checked 2026-11-30",status:"calculated",note:"Checked 2026-11-30: no source found yet for the white dwarf mass left by a star of 5 solar masses. Second source check, 30 November 2026. The earlier figure was 0.9 solar masses."},remnant_radius:{value:5600,unit:"km",source:"Bond, Bergeron and B\xE9dard 2017, Astrophysical Implications of a New Dynamical Mass for the Nearby White Dwarf 40 Eridani B, ApJ 848, 16 (arXiv:1709.00478), Table 1: Sirius B, a white dwarf of 1.018 solar masses, has a radius of 0.008098 solar radii (5,630 km with the IAU nominal solar radius), rounded to 5,600 km; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: OpenStax Astronomy 2e (section 23.1) confirms that a heavier white dwarf is smaller, but gives radii only in a graph. Second source check, 30 November 2026: Sirius B has almost the mass this star leaves (1.0 solar masses). The earlier figure was 6,000 km."},status:"sourced",source:"NASA, The Lives, Times, and Deaths of Stars (stars of 8 solar masses or less leave a white dwarf)"}},{id:"m15",label:"15 solar masses",mass_solar:15,like:"a blue giant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:35e6,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:11e6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:4.5,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 15 solar mass model without rotation at solar metallicity: log Teff = 4.50, log L/L_sun = 4.27 at the start of hydrogen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 4.6 solar radii and a surface temperature of 32,600 K for this stage. Second source check, 30 November 2026: taken from the same model grid as the 60 solar mass star. The earlier figure was 6 solar radii. The stage durations and core temperatures come from a different model (Woosley and Janka 2005)."},surface_temperature:{value:32e3,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 15 solar mass model without rotation at solar metallicity: log Teff = 4.50 at the start of hydrogen burning; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: OpenStax Astronomy 2e, Table 22.1 gives 29,200 K for a B0 main-sequence star of 16 solar masses. Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 4.6 solar radii and a surface temperature of 32,600 K for this stage. Second source check, 30 November 2026: taken from the same model grid as the 60 solar mass star. The earlier figure was 30,000 K. The stage durations and core temperatures come from a different model (Woosley and Janka 2005)."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:18e7,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:2e6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:700,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 15 solar mass model without rotation at solar metallicity: log Teff = 3.56, log L/L_sun = 4.89 at the end of helium burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 32 solar radii and a surface temperature of 15,900 K for this stage. Second source check, 30 November 2026: taken from the same model grid as the 60 solar mass star. The earlier figure was 500 solar radii. The stage durations and core temperatures come from a different model (Woosley and Janka 2005)."},surface_temperature:{value:3600,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 15 solar mass model without rotation at solar metallicity: log Teff = 3.56 at the end of helium burning; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 32 solar radii and a surface temperature of 15,900 K for this stage. Second source check, 30 November 2026: taken from the same model grid as the 60 solar mass star. The earlier figure was 4,000 K. The stage durations and core temperatures come from a different model (Woosley and Janka 2005)."}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:81e7,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30. The earlier figure was 830 million K.",status:"sourced"},duration:{value:2e3,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:16e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:.7,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:19e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:2.6,unit:"years",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:33e8,unit:"K",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},duration:{value:18,unit:"days",source:"Woosley and Janka 2005, The Physics of Core-Collapse Supernovae, Nature Physics 1, 147 (arXiv:astro-ph/0601261), Table 1, Evolution of a 15-solar-mass star, checked 2026-11-30",status:"sourced"},radius:{value:720,unit:"solar radii",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30. The earlier figure was 800 solar radii.",status:"sourced"},surface_temperature:{value:3600,unit:"K",source:"OpenStax Astronomy 2e, section 22.1, Table 22.2: Betelgeuse, a red supergiant of 16 solar masses: surface temperature 3,600 K, radius 500,000,000 km (720 solar radii); checked 2026-11-30",status:"sourced"}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261): acceptable remnant neutron-star masses are about 1.4 solar masses; NICER measured 1.34 and 1.44 solar masses for PSR J0030+0451 (arXiv:1912.05702, 1912.05705); checked 2026-11-30",status:"sourced"},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses end in a supernova explosion that leaves a neutron star; checked 2026-11-30"}},{id:"m25",label:"25 solar masses",mass_solar:25,like:"a blue supergiant",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (5 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:7e6,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:8,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage."},surface_temperature:{value:37e3,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 6 solar radii and a surface temperature of 39,800 K for this stage."}},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (20 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:5e5,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:800,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage."},surface_temperature:{value:3800,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 68 solar radii and a surface temperature of 15,800 K for this stage."}},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (80 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:600,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (150 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:1,unit:"years",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (200 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:6,unit:"months",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html) (350 keV)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},duration:{value:1,unit:"days",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"Checked 2026-11-30: the same values appear in the primary paper, Weaver and Woosley 1978, Evolution and Explosion of Massive Stars, UCRL-82057 (OSTI 6060451), Table I, Nuclear burning stages, 25 solar mass star (temperatures in keV there)."},radius:{value:1100,unit:"solar radii",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."},surface_temperature:{value:3500,unit:"K",source:"typical value added during the build from general textbook ranges; no reference checked yet",status:"to-verify",note:"Checked 2026-11-30: the 1978 models of Weaver, Zimmerman and Woosley (Presupernova Evolution of Massive Stars, Lawrence Livermore Laboratory preprint UCRL-80460, OSTI 5261383, Table I, conditions just after each fuel ignites) give a radius of 960 solar radii and a surface temperature of 4,360 K for this stage."}}],ending:{event:"core-collapse supernova",remnant:"neutron star",remnant_mass:{value:1.4,unit:"solar masses",source:"the typical neutron star mass: Woosley and Janka 2005 (Nature Physics 1, 147; arXiv:astro-ph/0601261), about 1.4 solar masses; checked 2026-11-30",status:"to-verify",note:"A typical figure, as for the 15 solar mass star; a 25 solar mass star may leave a somewhat heavier neutron star."},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses end in a supernova explosion that leaves a neutron star; checked 2026-11-30",note:"Changed on 30 November 2026 from a black hole (a placeholder of 5 solar masses), so the tool agrees with the textbook; the black hole now comes from the 60 solar mass star."},optional:!0},{id:"m60",label:"60 solar masses",mass_solar:60,like:"a very massive blue star",origin_category:"massive",stages:[{id:"hydrogen",fuel:"H",products:["He"],reactions:["cno1","cno2","cno3","cno4","cno5","cno6","cnonet"],core_temperature:{value:58e6,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:382e4,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:9.7,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 4.69, log L/L_sun = 5.69 at the start of hydrogen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:49e3,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 4.69 at the start of hydrogen burning; checked 2026-11-30",status:"sourced"},note:"Near the end of this stage the star swells to about 450 solar radii and cools to about 8,100 K, and strong winds carry off much of its mass.",note_source:"Calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 3.91 and log L/L_sun = 5.90 at the end of hydrogen burning, mass 41.5 solar masses left of 60."},{id:"helium",fuel:"He",products:["C","O"],reactions:["he1","he2","henet","he3"],core_temperature:{value:23e7,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:352e3,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:.86,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.23, log L/L_sun = 5.74 at the end of helium burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:17e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.23 at the end of helium burning; checked 2026-11-30",status:"sourced"},envelope:"He",remark:"The winds have now blown away all of the star's hydrogen. What is left is a Wolf-Rayet star: a small, very hot star made mostly of helium.",remark_source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: at the end of helium burning the hydrogen-rich envelope is gone (bare helium core, 17.0 solar masses left)."},{id:"carbon",fuel:"C",products:["Ne","Na","Mg"],reactions:["c1","c2","c3"],core_temperature:{value:93e7,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:180,unit:"years",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"sourced"},radius:{value:.61,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.33, log L/L_sun = 5.84 at the end of carbon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:21e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.33 at the end of carbon burning; checked 2026-11-30",status:"sourced"},envelope:"He",note:"The star is now smaller than the Sun, yet it shines about 700,000 times as brightly.",note_source:"Calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log L/L_sun = 5.84 at the end of carbon burning."},{id:"neon",fuel:"Ne",products:["O","Mg"],reactions:["ne1","ne2"],core_temperature:{value:17e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:39,unit:"days",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 0.106 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of neon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of neon burning; checked 2026-11-30",status:"sourced"},envelope:"He"},{id:"oxygen",fuel:"O",products:["Si","P","S"],reactions:["o1","o2","o3"],core_temperature:{value:23e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:35,unit:"days",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 0.095 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of oxygen burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of oxygen burning; checked 2026-11-30",status:"sourced"},envelope:"He"},{id:"silicon",fuel:"Si",products:["S","Ar","Ca","Ti","Cr","Fe","Ni"],reactions:["si1","si2","si3","si4","si5","si6","si7"],core_temperature:{value:41e8,unit:"K",source:"Not yet sourced for 60 solar masses. The temperature each fuel needs depends only weakly on the star's mass, so this is the 25 solar mass value (LBNL Nuclear Science Wall Chart, Table 10-1; Weaver and Woosley 1978, Table I), used until a source for 60 solar masses is found.",status:"to-verify",note:"Second source check, 30 November 2026: Limongi and Chieffi 2018 and Ekstr\xF6m et al. 2012 give no central temperatures in their tables; still no source for this mass."},duration:{value:6.4,unit:"hours",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30. The table gives 7.32 \xD7 10^-4 years.",status:"sourced"},radius:{value:.56,unit:"solar radii",source:"calculated from Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35, log L/L_sun = 5.85 at the end of silicon burning, with L = 4 pi R^2 sigma T^4 and the IAU nominal solar radius and temperature; checked 2026-11-30",status:"calculated"},surface_temperature:{value:22e4,unit:"K",source:"Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity: log Teff = 5.35 at the end of silicon burning; checked 2026-11-30",status:"sourced"},envelope:"He"}],ending:{event:"core-collapse supernova",remnant:"black hole",remnant_mass:{value:17,unit:"solar masses",source:"the star's whole final mass, 17.0 solar masses, in Limongi and Chieffi 2018, Presupernova Evolution and Explosive Nucleosynthesis of Rotating Massive Stars in the Metallicity Range -3 \u2264 [Fe/H] \u2264 0, ApJS 237, 13 (arXiv:1805.09640), Table 5: the 60 solar mass model without rotation at solar metallicity; checked 2026-11-30",status:"to-verify",note:"An upper limit: Limongi and Chieffi assume stars above 25 solar masses collapse whole into a black hole. If the star explodes, as the tool shows, the black hole is lighter. The reviewer sets this."},status:"sourced",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of more than 40 solar masses end in a supernova explosion that leaves a black hole; checked 2026-11-30",note:"Models differ: Limongi and Chieffi 2018 (arXiv:1805.09640) assume that stars above 25 solar masses collapse whole into a black hole, without a supernova."}}]};var Gl={_about:{what:"Every nuclear equation the tool shows. Terms with 's' are nuclides (symbol, mass number A, atomic number Z, coefficient n); terms with 'p' are particles. 'blank' names the term and the part hidden for the student in the nuclear-equation modes.",particles:{positron:{A:0,Z:1},electron:{A:0,Z:-1},neutrino:{A:0,Z:0},antineutrino:{A:0,Z:0},gamma:{A:0,Z:0}}},reactions:[{id:"pp1",stage:"hydrogen-pp",kind:"fusion",label:"Two protons fuse; one becomes a neutron by positron emission",lhs:[{s:"H",A:1,Z:1,n:2}],rhs:[{s:"H",A:2,Z:1,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:1.442,q_kJ_per_mol:1392e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"pp2",stage:"hydrogen-pp",kind:"fusion",label:"Deuterium captures a proton",lhs:[{s:"H",A:2,Z:1,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"He",A:3,Z:2,n:1},{p:"gamma",n:1}],q_MeV:5.493,q_kJ_per_mol:53e7,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"pp3",stage:"hydrogen-pp",kind:"fusion",label:"Two helium-3 nuclei make helium-4 and return two protons",lhs:[{s:"He",A:3,Z:2,n:2}],rhs:[{s:"He",A:4,Z:2,n:1},{s:"H",A:1,Z:1,n:2}],q_MeV:12.86,q_kJ_per_mol:1241e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"ppnet",stage:"hydrogen-pp",kind:"net",label:"Net result of hydrogen burning",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to 2 x pp1 + 2 x pp2 + pp3. The check script confirms the sum."},{id:"cno1",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-12 captures a proton",lhs:[{s:"C",A:12,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:13,Z:7,n:1},{p:"gamma",n:1}],q_MeV:1.943,q_kJ_per_mol:1875e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno2",stage:"hydrogen-cno",kind:"decay",label:"Nitrogen-13 decays by positron emission",lhs:[{s:"N",A:13,Z:7,n:1}],rhs:[{s:"C",A:13,Z:6,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.22,q_kJ_per_mol:2142e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno3",stage:"hydrogen-cno",kind:"fusion",label:"Carbon-13 captures a proton",lhs:[{s:"C",A:13,Z:6,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"N",A:14,Z:7,n:1},{p:"gamma",n:1}],q_MeV:7.551,q_kJ_per_mol:7285e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"cno4",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-14 captures a proton (the slowest step)",lhs:[{s:"N",A:14,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"O",A:15,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.297,q_kJ_per_mol:704e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"cno5",stage:"hydrogen-cno",kind:"decay",label:"Oxygen-15 decays by positron emission",lhs:[{s:"O",A:15,Z:8,n:1}],rhs:[{s:"N",A:15,Z:7,n:1},{p:"positron",n:1},{p:"neutrino",n:1}],q_MeV:2.754,q_kJ_per_mol:2657e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"cno6",stage:"hydrogen-cno",kind:"fusion",label:"Nitrogen-15 captures a proton and releases helium-4; carbon-12 is returned",lhs:[{s:"N",A:15,Z:7,n:1},{s:"H",A:1,Z:1,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.965,q_kJ_per_mol:4791e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:1,hide:"symbol"}},{id:"cnonet",stage:"hydrogen-cno",kind:"net",label:"Net result of the CNO cycle: carbon is a catalyst",lhs:[{s:"H",A:1,Z:1,n:4}],rhs:[{s:"He",A:4,Z:2,n:1},{p:"positron",n:2},{p:"neutrino",n:2}],q_MeV:26.731,q_kJ_per_mol:2579e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to the sum of cno1 to cno6. The check script confirms the sum."},{id:"he1",stage:"helium",kind:"fusion",label:"Two helium-4 nuclei form beryllium-8, which is unstable",lhs:[{s:"He",A:4,Z:2,n:2}],rhs:[{s:"Be",A:8,Z:4,n:1}],q_MeV:-.092,q_kJ_per_mol:-8861e3,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Slightly endothermic: beryllium-8 falls apart again unless a third helium-4 arrives first."},{id:"he2",stage:"helium",kind:"fusion",label:"Beryllium-8 captures a third helium-4",lhs:[{s:"Be",A:8,Z:4,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.367,q_kJ_per_mol:7108e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"henet",stage:"helium",kind:"net",label:"Net result: the triple-alpha process",lhs:[{s:"He",A:4,Z:2,n:3}],rhs:[{s:"C",A:12,Z:6,n:1},{p:"gamma",n:1}],q_MeV:7.275,q_kJ_per_mol:7019e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",note:"Equal to he1 + he2."},{id:"he3",stage:"helium",kind:"fusion",label:"Carbon-12 captures helium-4",lhs:[{s:"C",A:12,Z:6,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{p:"gamma",n:1}],q_MeV:7.162,q_kJ_per_mol:691e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c1",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make neon-20 and helium-4",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:4.617,q_kJ_per_mol:4455e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"c2",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make sodium-23 and a proton",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Na",A:23,Z:11,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:2.241,q_kJ_per_mol:2162e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"c3",stage:"carbon",kind:"fusion",label:"Two carbon-12 nuclei make magnesium-23 and a neutron",lhs:[{s:"C",A:12,Z:6,n:2}],rhs:[{s:"Mg",A:23,Z:12,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:-2.598,q_kJ_per_mol:-2506e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic branch; optional in the tool."},{id:"ne1",stage:"neon",kind:"photodisintegration",label:"A gamma ray breaks neon-20 into oxygen-16 and helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{p:"gamma",n:1}],rhs:[{s:"O",A:16,Z:8,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:-4.73,q_kJ_per_mol:-4564e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Endothermic. The helium-4 released is captured by another neon-20 (ne2), and the pair together release energy."},{id:"ne2",stage:"neon",kind:"fusion",label:"Neon-20 captures helium-4",lhs:[{s:"Ne",A:20,Z:10,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Mg",A:24,Z:12,n:1},{p:"gamma",n:1}],q_MeV:9.317,q_kJ_per_mol:8989e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o1",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make silicon-28 and helium-4",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],q_MeV:9.594,q_kJ_per_mol:9257e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"o2",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make phosphorus-31 and a proton",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"P",A:31,Z:15,n:1},{s:"H",A:1,Z:1,n:1}],q_MeV:7.678,q_kJ_per_mol:7408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"o3",stage:"oxygen",kind:"fusion",label:"Two oxygen-16 nuclei make sulfur-31 and a neutron",lhs:[{s:"O",A:16,Z:8,n:2}],rhs:[{s:"S",A:31,Z:16,n:1},{s:"n",A:1,Z:0,n:1}],q_MeV:1.497,q_kJ_per_mol:1445e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si1",stage:"silicon",kind:"fusion",label:"Silicon-28 captures helium-4",lhs:[{s:"Si",A:28,Z:14,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"S",A:32,Z:16,n:1},{p:"gamma",n:1}],q_MeV:6.948,q_kJ_per_mol:6703e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Simplification: real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The ladder shows the net climb to nickel-56."},{id:"si2",stage:"silicon",kind:"fusion",label:"Sulfur-32 captures helium-4",lhs:[{s:"S",A:32,Z:16,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ar",A:36,Z:18,n:1},{p:"gamma",n:1}],q_MeV:6.641,q_kJ_per_mol:6408e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si3",stage:"silicon",kind:"fusion",label:"Argon-36 captures helium-4",lhs:[{s:"Ar",A:36,Z:18,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ca",A:40,Z:20,n:1},{p:"gamma",n:1}],q_MeV:7.04,q_kJ_per_mol:6792e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si4",stage:"silicon",kind:"fusion",label:"Calcium-40 captures helium-4",lhs:[{s:"Ca",A:40,Z:20,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ti",A:44,Z:22,n:1},{p:"gamma",n:1}],q_MeV:5.127,q_kJ_per_mol:4947e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"si5",stage:"silicon",kind:"fusion",label:"Titanium-44 captures helium-4",lhs:[{s:"Ti",A:44,Z:22,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Cr",A:48,Z:24,n:1},{p:"gamma",n:1}],q_MeV:7.698,q_kJ_per_mol:7427e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"si6",stage:"silicon",kind:"fusion",label:"Chromium-48 captures helium-4",lhs:[{s:"Cr",A:48,Z:24,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Fe",A:52,Z:26,n:1},{p:"gamma",n:1}],q_MeV:7.935,q_kJ_per_mol:7656e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"}},{id:"si7",stage:"silicon",kind:"fusion",label:"Iron-52 captures helium-4",lhs:[{s:"Fe",A:52,Z:26,n:1},{s:"He",A:4,Z:2,n:1}],rhs:[{s:"Ni",A:56,Z:28,n:1},{p:"gamma",n:1}],q_MeV:8,q_kJ_per_mol:7719e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}},{id:"ec1",stage:"collapse",kind:"electron-capture",label:"Electrons are forced into protons, making neutrons",lhs:[{s:"H",A:1,Z:1,n:1},{p:"electron",n:1}],rhs:[{s:"n",A:1,Z:0,n:1},{p:"neutrino",n:1}],q_MeV:-.782,q_kJ_per_mol:-7549e4,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Endothermic for free protons; in the collapsing core the electrons have the energy to do it."},{id:"d1",stage:"supernova",kind:"decay",label:"Nickel-56 decays to cobalt-56 by electron capture",lhs:[{s:"Ni",A:56,Z:28,n:1},{p:"electron",n:1}],rhs:[{s:"Co",A:56,Z:27,n:1},{p:"neutrino",n:1}],q_MeV:2.133,q_kJ_per_mol:2058e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"Z"},note:"Electron capture is the main channel. The atomic-number bookkeeping is the same as for positron emission. Reviewer to decide which form the tool shows."},{id:"d2",stage:"supernova",kind:"decay",label:"Cobalt-56 decays to iron-56",lhs:[{s:"Co",A:56,Z:27,n:1},{p:"electron",n:1}],rhs:[{s:"Fe",A:56,Z:26,n:1},{p:"neutrino",n:1}],q_MeV:4.567,q_kJ_per_mol:4406e5,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"},note:"Mostly electron capture, with a positron-emission branch."},{id:"n1",stage:"beyond-iron",kind:"neutron-capture",label:"Iron-58 captures a neutron",lhs:[{s:"Fe",A:58,Z:26,n:1},{s:"n",A:1,Z:0,n:1}],rhs:[{s:"Fe",A:59,Z:26,n:1},{p:"gamma",n:1}],q_MeV:6.581,q_kJ_per_mol:635e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"A"}},{id:"n2",stage:"beyond-iron",kind:"decay",label:"Iron-59 decays by beta emission to cobalt-59",lhs:[{s:"Fe",A:59,Z:26,n:1}],rhs:[{s:"Co",A:59,Z:27,n:1},{p:"electron",n:1},{p:"antineutrino",n:1}],q_MeV:1.565,q_kJ_per_mol:151e6,q_status:"calculated",q_note:"Atomic-mass difference times 931.494 MeV/u. Includes the energy from positron annihilation; neutrino losses are not subtracted.",blank:{side:"rhs",index:0,hide:"symbol"}}]};var xp={_about:{what:"Atomic masses in unified atomic mass units (u). Atomic, not nuclear: electrons are included.",source:"periodictable Python package v2.1.0 (NIST isotope mass data)",status:"sourced",u_to_MeV:931.49410372,u_to_MeV_note:"CODATA 2022 (NIST), checked 2026-11-30; was 931.49410242 (CODATA 2018)."},"H-1":{symbol:"H",A:1,Z:1,mass_u:1.0078250319},"H-2":{symbol:"H",A:2,Z:1,mass_u:2.01410177784},"He-3":{symbol:"He",A:3,Z:2,mass_u:3.01602932197},"He-4":{symbol:"He",A:4,Z:2,mass_u:4.00260325413},"Be-8":{symbol:"Be",A:8,Z:4,mass_u:8.0053051},"C-12":{symbol:"C",A:12,Z:6,mass_u:12},"C-13":{symbol:"C",A:13,Z:6,mass_u:13.00335483534},"N-13":{symbol:"N",A:13,Z:7,mass_u:13.00573861},"N-14":{symbol:"N",A:14,Z:7,mass_u:14.00307400425},"N-15":{symbol:"N",A:15,Z:7,mass_u:15.0001088983},"O-15":{symbol:"O",A:15,Z:8,mass_u:15.0030656},"O-16":{symbol:"O",A:16,Z:8,mass_u:15.9949146193},"Ne-20":{symbol:"Ne",A:20,Z:10,mass_u:19.9924401753},"Na-23":{symbol:"Na",A:23,Z:11,mass_u:22.989769282},"Mg-23":{symbol:"Mg",A:23,Z:12,mass_u:22.99412377},"Mg-24":{symbol:"Mg",A:24,Z:12,mass_u:23.985041689},"Si-28":{symbol:"Si",A:28,Z:14,mass_u:27.9769265344},"P-31":{symbol:"P",A:31,Z:15,mass_u:30.9737619977},"S-31":{symbol:"S",A:31,Z:16,mass_u:30.979557},"S-32":{symbol:"S",A:32,Z:16,mass_u:31.9720711735},"Ar-36":{symbol:"Ar",A:36,Z:18,mass_u:35.967545106},"Ca-40":{symbol:"Ca",A:40,Z:20,mass_u:39.962590851},"Ti-44":{symbol:"Ti",A:44,Z:22,mass_u:43.9596899},"Cr-48":{symbol:"Cr",A:48,Z:24,mass_u:47.954029},"Fe-52":{symbol:"Fe",A:52,Z:26,mass_u:51.94811336},"Ni-56":{symbol:"Ni",A:56,Z:28,mass_u:55.9421278},"Co-56":{symbol:"Co",A:56,Z:27,mass_u:55.939838},"Fe-56":{symbol:"Fe",A:56,Z:26,mass_u:55.93493554},"Fe-58":{symbol:"Fe",A:58,Z:26,mass_u:57.9332736},"Fe-59":{symbol:"Fe",A:59,Z:26,mass_u:58.9348735},"Co-59":{symbol:"Co",A:59,Z:27,mass_u:58.9331935},n:{symbol:"n",A:1,Z:0,mass_u:1.00866491606}};var Eu={constants:{speed_of_light:{value:299792458,unit:"m/s",source:"SI definition (exact)",status:"sourced"},gravitational_constant:{value:66743e-15,unit:"m^3 kg^-1 s^-2",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (unchanged from CODATA 2018)",status:"sourced"},solar_mass:{value:198841e25,unit:"kg",source:"IAU 2015 Resolution B3 nominal (GM)_sun = 1.3271244 \xD7 10^20 m^3 s^-2 (arXiv:1510.07674) divided by CODATA 2022 G = 6.67430 \xD7 10^-11 m^3 kg^-1 s^-2, checked 2026-11-30. The earlier value, 1.98847 \xD7 10^30 kg, used the older CODATA 2014 G.",status:"calculated"},solar_radius:{value:695700,unit:"km",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674), checked 2026-11-30: 6.957 \xD7 10^8 m",status:"sourced"},sun_surface_temperature:{value:5772,unit:"K",source:"IAU 2015 Resolution B3, nominal solar values (Mamajek et al., arXiv:1510.07674), checked 2026-11-30: effective temperature 5772 K; added during the build",status:"sourced"},earth_radius:{value:6371,unit:"km",source:"NASA Earth Fact Sheet, volumetric mean radius 6371.000 km (nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html), checked 2026-11-30",status:"sourced"},avogadro:{value:602214076e15,unit:"1/mol",source:"SI definition (exact)",status:"sourced"},MeV_to_J:{value:1602176634e-22,unit:"J/MeV",source:"SI definition (exact)",status:"sourced"},u_to_MeV:{value:931.49410372,unit:"MeV/u",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (atomic mass constant energy equivalent in MeV; CODATA 2018 gave 931.49410242)",status:"sourced"},keV_to_K:{value:116e5,unit:"K/keV",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced"},wien_constant:{value:.002897771955,unit:"m K",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact)",status:"sourced"},hydrogen_fusion_energy:{value:26.73,unit:"MeV per helium-4 nucleus formed",source:"University of Maryland ASTR 406 lecture 6; the check script recomputes it from masses",status:"sourced"},hydrogen_fusion_per_mol_he:{value:2579e6,unit:"kJ/mol of helium-4 formed",source:"calculated from 26.73 MeV",status:"calculated"},hydrogen_fusion_per_g_h:{value:6397e5,unit:"kJ/g of hydrogen fused",source:"calculated from 26.73 MeV and 1.00794 g/mol",status:"calculated"},h2_combustion_molar:{value:285.8,unit:"kJ/mol of H2 burned to liquid water",source:"NIST Chemistry WebBook, water: standard enthalpy of formation of the liquid, -285.830 \xB1 0.040 kJ/mol (CODATA review, Cox, Wagman et al. 1984), checked 2026-11-30",status:"sourced"},h2_combustion_per_g:{value:141.8,unit:"kJ/g of hydrogen burned",source:"calculated from 285.8 kJ/mol",status:"calculated"},fusion_to_combustion_ratio:{value:451e4,unit:"times (per gram of hydrogen)",source:"calculated",status:"calculated"},ni56_half_life:{value:6.1,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},co56_half_life:{value:77,unit:"days",source:"Shen and Schwab, arXiv:1610.06573",status:"sourced"},low_high_mass_boundary:{value:8,unit:"solar masses (starting mass)",source:"NASA, The Lives, Times, and Deaths of Stars",status:"sourced"},black_hole_boundary:{value:40,unit:"solar masses (starting mass)",source:"OpenStax Astronomy 2e, section 23.2, Table 23.1: stars of 10 to 40 solar masses leave a neutron star; stars of more than 40 solar masses end in a supernova explosion that leaves a black hole; checked 2026-11-30",status:"sourced",note:"A textbook rule of thumb, the one the tool follows for its stars. Models differ: Limongi and Chieffi 2018 (arXiv:1805.09640) have stars above 25 solar masses collapse whole into a black hole. Added for the pre-lab."},chandrasekhar_limit:{value:1.44,unit:"solar masses",source:"Britannica, Chandrasekhar limit",status:"sourced"},neutron_star_max_core:{value:[2,3],unit:"solar masses (range)",source:"LBNL Nuclear Science Wall Chart, ch. 10, Table 10-1 (www2.lbl.gov/abc/wallchart/chapters/10/2.html)",status:"sourced",note:"The page says a remnant core below two to three solar masses stays a neutron star."},horizon_radius_per_solar_mass:{value:2.953,unit:"km per solar mass",source:"calculated from r_s = 2GM/c^2",status:"calculated"},white_dwarf_radius:{value:8600,unit:"km",source:"Bond, Bergeron and B\xE9dard 2017, Astrophysical Implications of a New Dynamical Mass for the Nearby White Dwarf 40 Eridani B, ApJ 848, 16 (arXiv:1709.00478), Table 1: Procyon B, a white dwarf of 0.592 solar masses (the closest measured mass to the tool's 0.57), has a radius of 0.01232 solar radii (8,570 km with the IAU nominal solar radius), rounded to 8,600 km; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: OpenStax Astronomy 2e (section 23.1) confirms that a heavier white dwarf is smaller, but gives the radius only in a graph. No numeric source found yet for a white dwarf of 0.6 solar masses. Second source check, 30 November 2026: the same table gives 40 Eridani B (0.573 solar masses, hotter) 0.01308 solar radii, about 9,100 km. The earlier figure was 7,000 km."},neutron_star_radius:{value:13,unit:"km",source:"NICER radii of PSR J0030+0451, a neutron star of about 1.4 solar masses: 12.71 km (Riley et al. 2019, ApJL 887, L21; arXiv:1912.05702) and 13.02 km (Miller et al. 2019, ApJL 887, L24; arXiv:1912.05705), each about \xB11.2 km; rounded to 13 km, checked 2026-11-30. The earlier figure was 12 km.",status:"sourced"},tidal_example:{value:[2061e5,2061e-9],unit:"m/s^2 across a 2 m object at the horizon, for 10 and 1e8 solar masses",source:"Newtonian estimate 2GML/r^3, calculated",status:"calculated"},planck_constant:{value:662607015e-42,unit:"J s",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact by the SI definition); added during the build",status:"sourced"},boltzmann_constant:{value:1380649e-29,unit:"J/K",source:"CODATA 2022 recommended value, NIST (physics.nist.gov/cuu/Constants), checked 2026-11-30 (exact by the SI definition); added during the build",status:"sourced"},hydrogen_molar_mass:{value:1.00794,unit:"g/mol",source:"standard atomic weight of hydrogen as printed in general chemistry textbooks (the value tools/check.py uses); added during the build",status:"to-verify",note:"Checked 2026-11-30: 1.00794 lies inside the CIAAW standard atomic weight interval for hydrogen, [1.00784, 1.00811], in force since 2009 (ciaaw.org/hydrogen.htm). Most current textbooks print the conventional value 1.008; the owner may prefer it (DECISIONS.md)."},h2_molar_mass:{value:2.01588,unit:"g/mol",source:"calculated as 2 \xD7 hydrogen_molar_mass; added during the build",status:"calculated"},days_per_year:{value:365.25,unit:"days per year",source:"Julian year (IAU definition); added during the build",status:"to-verify",note:"The Julian year is defined as 365.25 days. The IAU page on units could not be fetched on 2026-11-30 (404), so the definition is not yet cited from a page. Second source check, 30 November 2026: the IAU pages on units have moved and the new ones were not found; still not cited from a page."},days_per_month:{value:30.4375,unit:"days per month",source:"calculated as days_per_year / 12; added during the build",status:"calculated"},visible_range:{value:[380,700],unit:"nm (range)",source:"NASA Science, Visible Light (science.nasa.gov/ems/09_visiblelight): \u201CTypically, the human eye can detect wavelengths from 380 to 700 nanometers\u201D; checked 2026-11-30",status:"sourced",note:"Checked 2026-11-30: OpenStax Chemistry 2e (section 6.1) shows the visible range only in a figure, not in the text. Still to be checked. Second source check, 30 November 2026. The earlier figure was 380 to 750 nm."},display_rgb_wavelengths:{value:[610,550,465],unit:"nm (red, green, blue)",source:"rendering choice made during the build: the star's on-screen color is its blackbody brightness at these three wavelengths. Not a measurement.",status:"draft"}},spectral_lines:{_about:{value:null,unit:"nm",source:"NIST Atomic Spectra Database, observed air wavelengths, checked 2026-11-30: H I 656.279, 486.135, 434.047 and 410.173 nm; Na I 588.995 and 589.592 nm; Ca II 393.366 and 396.847 nm; Mg I 518.360 nm (b1). Each value here rounds to these at 0.1 nm.",status:"sourced"},lines:[{element:"H",name:"H-alpha",nm:656.3},{element:"H",name:"H-beta",nm:486.1},{element:"H",name:"H-gamma",nm:434},{element:"H",name:"H-delta",nm:410.2},{element:"Na",name:"Na D2",nm:589},{element:"Na",name:"Na D1",nm:589.6},{element:"Ca",name:"Ca II K",nm:393.4},{element:"Ca",name:"Ca II H",nm:396.8},{element:"Mg",name:"Mg b",nm:518.4}]}};var bp={elements:[{Z:1,symbol:"H",name:"Hydrogen"},{Z:2,symbol:"He",name:"Helium"},{Z:3,symbol:"Li",name:"Lithium"},{Z:4,symbol:"Be",name:"Beryllium"},{Z:5,symbol:"B",name:"Boron"},{Z:6,symbol:"C",name:"Carbon"},{Z:7,symbol:"N",name:"Nitrogen"},{Z:8,symbol:"O",name:"Oxygen"},{Z:9,symbol:"F",name:"Fluorine"},{Z:10,symbol:"Ne",name:"Neon"},{Z:11,symbol:"Na",name:"Sodium"},{Z:12,symbol:"Mg",name:"Magnesium"},{Z:13,symbol:"Al",name:"Aluminum"},{Z:14,symbol:"Si",name:"Silicon"},{Z:15,symbol:"P",name:"Phosphorus"},{Z:16,symbol:"S",name:"Sulfur"},{Z:17,symbol:"Cl",name:"Chlorine"},{Z:18,symbol:"Ar",name:"Argon"},{Z:19,symbol:"K",name:"Potassium"},{Z:20,symbol:"Ca",name:"Calcium"},{Z:21,symbol:"Sc",name:"Scandium"},{Z:22,symbol:"Ti",name:"Titanium"},{Z:23,symbol:"V",name:"Vanadium"},{Z:24,symbol:"Cr",name:"Chromium"},{Z:25,symbol:"Mn",name:"Manganese"},{Z:26,symbol:"Fe",name:"Iron"},{Z:27,symbol:"Co",name:"Cobalt"},{Z:28,symbol:"Ni",name:"Nickel"},{Z:29,symbol:"Cu",name:"Copper"},{Z:30,symbol:"Zn",name:"Zinc"},{Z:31,symbol:"Ga",name:"Gallium"},{Z:32,symbol:"Ge",name:"Germanium"},{Z:33,symbol:"As",name:"Arsenic"},{Z:34,symbol:"Se",name:"Selenium"},{Z:35,symbol:"Br",name:"Bromine"},{Z:36,symbol:"Kr",name:"Krypton"},{Z:37,symbol:"Rb",name:"Rubidium"},{Z:38,symbol:"Sr",name:"Strontium"},{Z:39,symbol:"Y",name:"Yttrium"},{Z:40,symbol:"Zr",name:"Zirconium"},{Z:41,symbol:"Nb",name:"Niobium"},{Z:42,symbol:"Mo",name:"Molybdenum"},{Z:43,symbol:"Tc",name:"Technetium"},{Z:44,symbol:"Ru",name:"Ruthenium"},{Z:45,symbol:"Rh",name:"Rhodium"},{Z:46,symbol:"Pd",name:"Palladium"},{Z:47,symbol:"Ag",name:"Silver"},{Z:48,symbol:"Cd",name:"Cadmium"},{Z:49,symbol:"In",name:"Indium"},{Z:50,symbol:"Sn",name:"Tin"},{Z:51,symbol:"Sb",name:"Antimony"},{Z:52,symbol:"Te",name:"Tellurium"},{Z:53,symbol:"I",name:"Iodine"},{Z:54,symbol:"Xe",name:"Xenon"},{Z:55,symbol:"Cs",name:"Cesium"},{Z:56,symbol:"Ba",name:"Barium"},{Z:57,symbol:"La",name:"Lanthanum"},{Z:58,symbol:"Ce",name:"Cerium"},{Z:59,symbol:"Pr",name:"Praseodymium"},{Z:60,symbol:"Nd",name:"Neodymium"},{Z:61,symbol:"Pm",name:"Promethium"},{Z:62,symbol:"Sm",name:"Samarium"},{Z:63,symbol:"Eu",name:"Europium"},{Z:64,symbol:"Gd",name:"Gadolinium"},{Z:65,symbol:"Tb",name:"Terbium"},{Z:66,symbol:"Dy",name:"Dysprosium"},{Z:67,symbol:"Ho",name:"Holmium"},{Z:68,symbol:"Er",name:"Erbium"},{Z:69,symbol:"Tm",name:"Thulium"},{Z:70,symbol:"Yb",name:"Ytterbium"},{Z:71,symbol:"Lu",name:"Lutetium"},{Z:72,symbol:"Hf",name:"Hafnium"},{Z:73,symbol:"Ta",name:"Tantalum"},{Z:74,symbol:"W",name:"Tungsten"},{Z:75,symbol:"Re",name:"Rhenium"},{Z:76,symbol:"Os",name:"Osmium"},{Z:77,symbol:"Ir",name:"Iridium"},{Z:78,symbol:"Pt",name:"Platinum"},{Z:79,symbol:"Au",name:"Gold"},{Z:80,symbol:"Hg",name:"Mercury"},{Z:81,symbol:"Tl",name:"Thallium"},{Z:82,symbol:"Pb",name:"Lead"},{Z:83,symbol:"Bi",name:"Bismuth"},{Z:84,symbol:"Po",name:"Polonium"},{Z:85,symbol:"At",name:"Astatine"},{Z:86,symbol:"Rn",name:"Radon"},{Z:87,symbol:"Fr",name:"Francium"},{Z:88,symbol:"Ra",name:"Radium"},{Z:89,symbol:"Ac",name:"Actinium"},{Z:90,symbol:"Th",name:"Thorium"},{Z:91,symbol:"Pa",name:"Protactinium"},{Z:92,symbol:"U",name:"Uranium"},{Z:93,symbol:"Np",name:"Neptunium"},{Z:94,symbol:"Pu",name:"Plutonium"},{Z:95,symbol:"Am",name:"Americium"},{Z:96,symbol:"Cm",name:"Curium"},{Z:97,symbol:"Bk",name:"Berkelium"},{Z:98,symbol:"Cf",name:"Californium"},{Z:99,symbol:"Es",name:"Einsteinium"},{Z:100,symbol:"Fm",name:"Fermium"},{Z:101,symbol:"Md",name:"Mendelevium"},{Z:102,symbol:"No",name:"Nobelium"},{Z:103,symbol:"Lr",name:"Lawrencium"},{Z:104,symbol:"Rf",name:"Rutherfordium"},{Z:105,symbol:"Db",name:"Dubnium"},{Z:106,symbol:"Sg",name:"Seaborgium"},{Z:107,symbol:"Bh",name:"Bohrium"},{Z:108,symbol:"Hs",name:"Hassium"},{Z:109,symbol:"Mt",name:"Meitnerium"},{Z:110,symbol:"Ds",name:"Darmstadtium"},{Z:111,symbol:"Rg",name:"Roentgenium"},{Z:112,symbol:"Cn",name:"Copernicium"},{Z:113,symbol:"Nh",name:"Nihonium"},{Z:114,symbol:"Fl",name:"Flerovium"},{Z:115,symbol:"Mc",name:"Moscovium"},{Z:116,symbol:"Lv",name:"Livermorium"},{Z:117,symbol:"Ts",name:"Tennessine"},{Z:118,symbol:"Og",name:"Oganesson"}]};var Sp={_about:{status:"sourced",what:"Cosmic source or sources of each element, the largest share first, with the share of each as measured from the chart.",source:"Transcribed on 30 November 2026 from Jennifer Johnson's chart The Origin of the Solar System Elements, in her post Origin of the Elements in the Solar System, SDSS blog, 9 January 2017 (blog.sdss.org/2017/01/09/origin-of-the-elements-in-the-solar-system/), full-size image of 3000 x 2100 pixels. The chart shows each source's approximate share as the area of its color in the element's cell; each share here is that measured area (tools/measure-origin-chart.py). Elements 93 to 118 are not on the chart.",license:"CC BY-SA 4.0 (this folder only); see LICENSE and CREDITS.md here.",accept_share:.25,accept_note:"In the Elements mode's closing questions, the main source is always right, and so is any other source with at least this share of the element. A source with a smaller share is listed but not accepted as the answer.",label_note:"In the comments on the post, Johnson writes that the color for merging neutron stars would most correctly be labeled r-process, since the site of the r-process is still debated; the chart labels it merging neutron stars, and so does the tool.",letter_share:.05,letter_note:"In the periodic table, a cell's letters mark each source with at least this share of the element; the element's card lists every source with its approximate share."},categories:{bigbang:"Big Bang fusion",cosmicray:"Cosmic ray fission",lowmass:"Dying low-mass stars",massive:"Exploding massive stars",whitedwarf:"Exploding white dwarfs",merger:"Merging neutron stars",none:"No stable isotopes (made by radioactive decay or in the laboratory)"},elements:[{Z:1,symbol:"H",sources:["bigbang"],shares:{bigbang:1}},{Z:2,symbol:"He",sources:["bigbang","lowmass","massive"],shares:{bigbang:.902,lowmass:.049,massive:.048}},{Z:3,symbol:"Li",sources:["lowmass","cosmicray","bigbang"],shares:{lowmass:.755,cosmicray:.148,bigbang:.097}},{Z:4,symbol:"Be",sources:["cosmicray"],shares:{cosmicray:1}},{Z:5,symbol:"B",sources:["cosmicray"],shares:{cosmicray:1}},{Z:6,symbol:"C",sources:["lowmass","massive"],shares:{lowmass:.769,massive:.231}},{Z:7,symbol:"N",sources:["lowmass","massive"],shares:{lowmass:.735,massive:.265}},{Z:8,symbol:"O",sources:["massive"],shares:{massive:1}},{Z:9,symbol:"F",sources:["massive"],shares:{massive:1}},{Z:10,symbol:"Ne",sources:["massive"],shares:{massive:1}},{Z:11,symbol:"Na",sources:["massive"],shares:{massive:1}},{Z:12,symbol:"Mg",sources:["massive","whitedwarf"],shares:{massive:.995,whitedwarf:.005}},{Z:13,symbol:"Al",sources:["massive","whitedwarf"],shares:{massive:.997,whitedwarf:.003}},{Z:14,symbol:"Si",sources:["massive","whitedwarf"],shares:{massive:.708,whitedwarf:.292}},{Z:15,symbol:"P",sources:["massive","whitedwarf"],shares:{massive:.975,whitedwarf:.025}},{Z:16,symbol:"S",sources:["massive","whitedwarf"],shares:{massive:.576,whitedwarf:.424}},{Z:17,symbol:"Cl",sources:["massive","whitedwarf"],shares:{massive:.843,whitedwarf:.157}},{Z:18,symbol:"Ar",sources:["massive","whitedwarf"],shares:{massive:.562,whitedwarf:.438}},{Z:19,symbol:"K",sources:["massive","whitedwarf"],shares:{massive:.824,whitedwarf:.176}},{Z:20,symbol:"Ca",sources:["massive","whitedwarf"],shares:{massive:.509,whitedwarf:.491},note:"About equal shares on the chart (exploding massive stars 51%, exploding white dwarfs 49% by area), so the order of the first two is uncertain."},{Z:21,symbol:"Sc",sources:["massive","whitedwarf"],shares:{massive:.813,whitedwarf:.187}},{Z:22,symbol:"Ti",sources:["whitedwarf","massive"],shares:{whitedwarf:.67,massive:.33}},{Z:23,symbol:"V",sources:["whitedwarf","massive"],shares:{whitedwarf:.76,massive:.24}},{Z:24,symbol:"Cr",sources:["whitedwarf","massive"],shares:{whitedwarf:.788,massive:.212}},{Z:25,symbol:"Mn",sources:["whitedwarf","massive"],shares:{whitedwarf:.831,massive:.169}},{Z:26,symbol:"Fe",sources:["whitedwarf","massive"],shares:{whitedwarf:.673,massive:.327}},{Z:27,symbol:"Co",sources:["whitedwarf","massive"],shares:{whitedwarf:.698,massive:.302}},{Z:28,symbol:"Ni",sources:["whitedwarf","massive"],shares:{whitedwarf:.719,massive:.281}},{Z:29,symbol:"Cu",sources:["whitedwarf","massive"],shares:{whitedwarf:.561,massive:.439}},{Z:30,symbol:"Zn",sources:["whitedwarf","massive"],shares:{whitedwarf:.55,massive:.45}},{Z:31,symbol:"Ga",sources:["massive"],shares:{massive:1}},{Z:32,symbol:"Ge",sources:["massive"],shares:{massive:1}},{Z:33,symbol:"As",sources:["massive"],shares:{massive:1}},{Z:34,symbol:"Se",sources:["massive"],shares:{massive:1}},{Z:35,symbol:"Br",sources:["massive"],shares:{massive:1}},{Z:36,symbol:"Kr",sources:["massive"],shares:{massive:1}},{Z:37,symbol:"Rb",sources:["massive"],shares:{massive:1}},{Z:38,symbol:"Sr",sources:["lowmass","massive"],shares:{lowmass:.909,massive:.091}},{Z:39,symbol:"Y",sources:["lowmass","massive"],shares:{lowmass:.935,massive:.065}},{Z:40,symbol:"Zr",sources:["lowmass","massive"],shares:{lowmass:.821,massive:.179}},{Z:41,symbol:"Nb",sources:["lowmass","merger"],shares:{lowmass:.881,merger:.119}},{Z:42,symbol:"Mo",sources:["lowmass","merger"],shares:{lowmass:.646,merger:.354}},{Z:43,symbol:"Tc",sources:["none"],shares:{none:1}},{Z:44,symbol:"Ru",sources:["merger","lowmass"],shares:{merger:.669,lowmass:.331}},{Z:45,symbol:"Rh",sources:["merger","lowmass"],shares:{merger:.86,lowmass:.14}},{Z:46,symbol:"Pd",sources:["merger","lowmass"],shares:{merger:.562,lowmass:.438}},{Z:47,symbol:"Ag",sources:["merger","lowmass"],shares:{merger:.811,lowmass:.189}},{Z:48,symbol:"Cd",sources:["lowmass","merger"],shares:{lowmass:.522,merger:.478},note:"About equal shares on the chart (dying low-mass stars 52%, merging neutron stars 48% by area), so the order of the first two is uncertain."},{Z:49,symbol:"In",sources:["merger","lowmass"],shares:{merger:.642,lowmass:.358}},{Z:50,symbol:"Sn",sources:["lowmass","merger"],shares:{lowmass:.728,merger:.272}},{Z:51,symbol:"Sb",sources:["merger","lowmass"],shares:{merger:.739,lowmass:.261}},{Z:52,symbol:"Te",sources:["lowmass","merger"],shares:{lowmass:.58,merger:.42}},{Z:53,symbol:"I",sources:["merger","lowmass"],shares:{merger:.964,lowmass:.036}},{Z:54,symbol:"Xe",sources:["merger","lowmass"],shares:{merger:.837,lowmass:.163}},{Z:55,symbol:"Cs",sources:["merger","lowmass"],shares:{merger:.84,lowmass:.16}},{Z:56,symbol:"Ba",sources:["lowmass","merger"],shares:{lowmass:.843,merger:.157}},{Z:57,symbol:"La",sources:["lowmass","merger"],shares:{lowmass:.606,merger:.394}},{Z:58,symbol:"Ce",sources:["lowmass","merger"],shares:{lowmass:.77,merger:.23}},{Z:59,symbol:"Pr",sources:["merger","lowmass"],shares:{merger:.507,lowmass:.493},note:"About equal shares on the chart (merging neutron stars 51%, dying low-mass stars 49% by area), so the order of the first two is uncertain."},{Z:60,symbol:"Nd",sources:["lowmass","merger"],shares:{lowmass:.601,merger:.399}},{Z:61,symbol:"Pm",sources:["none"],shares:{none:1}},{Z:62,symbol:"Sm",sources:["merger","lowmass"],shares:{merger:.714,lowmass:.286}},{Z:63,symbol:"Eu",sources:["merger","lowmass"],shares:{merger:.944,lowmass:.056}},{Z:64,symbol:"Gd",sources:["merger","lowmass"],shares:{merger:.838,lowmass:.162}},{Z:65,symbol:"Tb",sources:["merger","lowmass"],shares:{merger:.926,lowmass:.074}},{Z:66,symbol:"Dy",sources:["merger","lowmass"],shares:{merger:.847,lowmass:.153}},{Z:67,symbol:"Ho",sources:["merger","lowmass"],shares:{merger:.921,lowmass:.079}},{Z:68,symbol:"Er",sources:["merger","lowmass"],shares:{merger:.827,lowmass:.173}},{Z:69,symbol:"Tm",sources:["merger","lowmass"],shares:{merger:.862,lowmass:.138}},{Z:70,symbol:"Yb",sources:["merger","lowmass"],shares:{merger:.7,lowmass:.3}},{Z:71,symbol:"Lu",sources:["merger","lowmass"],shares:{merger:.804,lowmass:.196}},{Z:72,symbol:"Hf",sources:["lowmass","merger"],shares:{lowmass:.558,merger:.442}},{Z:73,symbol:"Ta",sources:["merger","lowmass"],shares:{merger:.575,lowmass:.425}},{Z:74,symbol:"W",sources:["lowmass","merger"],shares:{lowmass:.549,merger:.451},note:"About equal shares on the chart (dying low-mass stars 55%, merging neutron stars 45% by area), so the order of the first two is uncertain."},{Z:75,symbol:"Re",sources:["merger","lowmass"],shares:{merger:.9,lowmass:.1}},{Z:76,symbol:"Os",sources:["merger","lowmass"],shares:{merger:.913,lowmass:.087}},{Z:77,symbol:"Ir",sources:["merger","lowmass"],shares:{merger:.992,lowmass:.008}},{Z:78,symbol:"Pt",sources:["merger","lowmass"],shares:{merger:.957,lowmass:.043}},{Z:79,symbol:"Au",sources:["merger","lowmass"],shares:{merger:.931,lowmass:.069}},{Z:80,symbol:"Hg",sources:["lowmass","merger"],shares:{lowmass:.636,merger:.364}},{Z:81,symbol:"Tl",sources:["lowmass","merger"],shares:{lowmass:.78,merger:.22}},{Z:82,symbol:"Pb",sources:["lowmass","merger"],shares:{lowmass:.493,merger:.507},note:"The chart splits the cell about evenly (merging neutron stars 51%, dying low-mass stars 49% by area); the post's text says dying low-mass stars make most of the lead in the solar system, so they are listed first."},{Z:83,symbol:"Bi",sources:["merger","lowmass"],shares:{merger:.998,lowmass:.002}},{Z:84,symbol:"Po",sources:["merger"],shares:{merger:1}},{Z:85,symbol:"At",sources:["merger"],shares:{merger:1}},{Z:86,symbol:"Rn",sources:["merger"],shares:{merger:1}},{Z:87,symbol:"Fr",sources:["merger"],shares:{merger:1}},{Z:88,symbol:"Ra",sources:["merger"],shares:{merger:1}},{Z:89,symbol:"Ac",sources:["merger"],shares:{merger:1}},{Z:90,symbol:"Th",sources:["merger"],shares:{merger:1}},{Z:91,symbol:"Pa",sources:["merger"],shares:{merger:1}},{Z:92,symbol:"U",sources:["merger"],shares:{merger:1}},{Z:93,symbol:"Np",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:94,symbol:"Pu",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:95,symbol:"Am",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:96,symbol:"Cm",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:97,symbol:"Bk",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:98,symbol:"Cf",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:99,symbol:"Es",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:100,symbol:"Fm",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:101,symbol:"Md",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:102,symbol:"No",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:103,symbol:"Lr",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:104,symbol:"Rf",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:105,symbol:"Db",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:106,symbol:"Sg",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:107,symbol:"Bh",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:108,symbol:"Hs",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:109,symbol:"Mt",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:110,symbol:"Ds",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:111,symbol:"Rg",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:112,symbol:"Cn",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:113,symbol:"Nh",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:114,symbol:"Fl",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:115,symbol:"Mc",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:116,symbol:"Lv",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:117,symbol:"Ts",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."},{Z:118,symbol:"Og",sources:["none"],note:"Not on the chart, which covers hydrogen to uranium: no isotope of this element lasts long enough to have survived since the solar system formed. It is made in laboratories."}]};var Mp={title:"Star to Black Hole",title_note:"Working title. Change it here only; nothing else in the repository spells it out.",modes:{elements:{label:"Elements",for:"Introductory chemistry: the periodic table",extra_credit_points:3,code_prefix:"BE",code_secret:"K1oE8E3vCARzFefNm9m9SadY"},nuclear:{label:"Nuclear equations",for:"Introductory chemistry: nuclear chemistry",extra_credit_points:3,code_prefix:"BN",code_secret:"A9davwtRhmTABaUvkrBLymnv"},genchem:{label:"Energy and light",for:"General Chemistry I",extra_credit_points:6,code_prefix:"BG",code_secret:"uSFXXxprJBqUgf4wgTZ7tEMj"}},extra_credit_note:"Owner's first figure is 6 points for the whole tool, possibly more later. Split here as 3 + 3 for the two introductory visits and 6 for General Chemistry I. The owner confirms or changes these numbers.",features:{completion_code:!0,code_registered:!1,code_note:"Same scheme as the owner's other games. The three prefixes and secrets are new and are not yet in the instructor's private checker; set code_registered to true once they are."},prelab_minutes:15,minutes_per_star:15,minutes_note:"minutes_per_star is an estimate written during the build for the pre-lab's 'Before you start' (about 30 equations and questions per massive star). The owner adjusts it."};var wp={_about:{status:"draft",source:"Written during the first build from the ideas in HANDOFF.md and the other data files. Not yet read by the owner or the physics reviewer.",what:"Every sentence of science text the tool shows: captions, cards, feedback, questions, the 3D-view description and the About box. Words in braces are filled in by the tool from the other data files (a value and its unit, or a name). Formulas are TeX for KaTeX and take no tokens."},stages:{hydrogen:{name:"Hydrogen burning",short:"Hydrogen",remark:"This is by far the longest stage of the star's life."},helium:{name:"Helium burning",short:"Helium",remark:"With no hydrogen left in the core, the core shrinks and heats until helium can fuse. The outer layers swell and cool: the star becomes a giant."},carbon:{name:"Carbon burning",short:"Carbon",remark:"From here on each stage is shorter than the one before, by a wide margin."},neon:{name:"Neon burning",short:"Neon",remark:"Neon burning begins when gamma rays in the hot core break neon nuclei apart."},oxygen:{name:"Oxygen burning",short:"Oxygen",remark:"Each new fuel needs a hotter core than the one before."},silicon:{name:"Silicon burning",short:"Silicon",remark:"This is the last fusion stage. It builds the iron group, and then the core has no fuel left."}},stage_caption:"{stage}. The core, at about {core_temperature}, fuses {fuel} into {products}.",stage_duration:"This stage lasts {duration}.",endings:{nebula:{name:"The outer layers drift away",short:"Nebula",captions:[[0,"The core has run out of helium and never gets hot enough to burn carbon. The star's outer layers drift away into space as a glowing shell, a planetary nebula."],[.55,"What is left behind is the star's small, hot core."]]},whitedwarf:{name:"White dwarf",short:"White dwarf",captions:[[0,"The core that remains is a white dwarf: {remnant_mass} packed into a ball about {white_dwarf_radius} in radius."],[.5,"That is about the size of Earth, whose radius is {earth_radius}. The white dwarf no longer fuses anything; it cools slowly."]]},collapse:{name:"The core collapses",short:"Collapse",captions:[[0,"The core is now iron-group nuclei. Fusing them would absorb energy, so nothing is left to hold the core up against gravity."],[.4,"The core collapses. Electrons are forced into protons, turning them into neutrons and releasing neutrinos."]]},supernova:{name:"Supernova",short:"Supernova",captions:[[0,"The infalling layers rebound off the collapsed core and the star explodes as a supernova."],[.4,"Nickel-56 made in the explosion decays to cobalt-56 and then to iron-56. That decay keeps the expanding cloud glowing for months."]]},neutronstar:{name:"Neutron star",short:"Neutron star",captions:[[0,"Left behind is a neutron star: {remnant_mass} packed into a ball about {neutron_star_radius} in radius."],[.5,"It is made almost entirely of neutrons, the products of the electron capture in the collapsing core."]]},blackhole:{name:"Black hole",short:"Black hole",captions:[[0,"The collapsed core keeps collapsing. It becomes a black hole of {remnant_mass}: a region whose gravity is so strong that light cannot leave it."],[.5,"For a black hole that does not spin, the horizon radius is set by the mass. The black disc is an illustration: it bends the light of the stars behind it."]]},beyond:{name:"Beyond iron",short:"Beyond iron",captions:[[0,"Fusion stops at the iron group. Heavier elements are built another way: by neutron capture followed by beta decay."]]},summary:{name:"What your star made",short:"Summary",captions:[[0,"The run is over. The periodic table now shows what this star made, and what it could not."]]}},cards:{iron_limit:{title:"The iron-group limit",text:"Fusing nuclei heavier than the iron group absorbs energy instead of releasing it. The core is now made of iron-group nuclei, so it has no fuel left that releases energy, and nothing to hold it up against gravity."},iron_chart:{title:"Reaction energies by stage",text:"Each bar is one equation from this star's stages, in the order they appear. Bars above the line release energy; bars below it absorb energy. Energies are per reaction, in MeV. Energies come from atomic masses, so they include the energy released when positrons meet electrons."},pressure:{title:"Pressure against gravity",text:"Gravity pulls every layer of the star inward. The hot gas pushes outward. The ideal gas law, PV = nRT, says that for a fixed amount of gas in a fixed volume the pressure rises with the temperature: the hotter the core, the harder its gas pushes. While fusion keeps the core hot, the two balance.",after:"When a fuel runs out, the core cannot replace the energy it loses. Gravity squeezes it smaller, the squeezing heats it, and the hotter core can fuse the next fuel."},pauli:{title:"What holds up a white dwarf",text:"A white dwarf no longer fuses anything, so hot gas does not hold it up. Electrons do. The Pauli exclusion principle says no two electrons can be in the same state, so they cannot all crowd into the lowest energy states. Squeezed this close together, they resist being pushed any closer.",after:"This electron pressure can hold up a core of at most {chandrasekhar_limit}. A heavier core collapses further."},horizon:{title:"The horizon radius",text:"Nothing that crosses the horizon can come back out, not even light. For a black hole that does not spin, the horizon's radius depends only on the mass."},clock:{title:"Clocks near a black hole",text:"Seen by a distant observer, a clock close to a black hole runs slow. The plot shows the rate of such a clock against its distance, in horizon radii. Nothing in this tool is placed near the horizon; the plot is for thinking about it."},neutronstar:{title:"A neutron star",text:"The core that survives the explosion is made almost entirely of neutrons."},lightcurve:{title:"Why the supernova keeps glowing",text:"Nickel-56 decays with a half-life of {ni56_half_life} to cobalt-56, which decays with a half-life of {co56_half_life} to stable iron-56. The energy of these decays heats the expanding cloud. The curve shows the heating from both decays together, on a log scale."},beyond:{title:"How heavier elements are built",text:"A nucleus captures a neutron and becomes a heavier isotope of the same element. If that isotope is unstable, one of its neutrons can turn into a proton by beta decay: the mass number stays the same and the atomic number goes up by one, one place along the periodic table. Repeated many times, this builds elements such as gold."},endothermic:"This step absorbs energy: the products have more mass than the nuclei that went in. The heat of the core drives it.",net:"A net equation adds up the steps above it. It has no blank: read it and check that it balances.",no_item:"Nothing to answer at this point of the run. Every item of the run is listed below."},particles:{positron:{name:"positron",plural:"positrons",symbol:"e"},electron:{name:"electron",plural:"electrons",symbol:"e",emitted_name:"beta particle",emitted_plural:"beta particles"},neutrino:{name:"neutrino",plural:"neutrinos",symbol:"\u03BD"},antineutrino:{name:"antineutrino",plural:"antineutrinos",symbol:"\u03BD\u0304"},gamma:{name:"gamma ray",plural:"gamma rays",symbol:"\u03B3"},neutron:{name:"neutron",plural:"neutrons",symbol:"n"}},conversions:{positron:"Each positron given off means a proton turned into a neutron.",electron_emitted:"The beta particle given off means a neutron turned into a proton.",electron_captured:"Each electron captured turns a proton into a neutron."},nuclear:{prompt_A:"Fill in the mass number of the missing nucleus.",prompt_Z:"Fill in the atomic number of the missing nucleus.",prompt_symbol:"Fill in the symbol of the missing nucleus.",wrong_A:"With {guess}, the mass numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal.",wrong_Z:"With {guess}, the atomic numbers on the right add up to {right}, but on the left they add up to {left}. The two sums must be equal. A positron counts as +1 and a beta particle as \u22121.",wrong_symbol:"{guess} is {name}, atomic number {z}. The missing nucleus has atomic number {needed}. Which element is that?",unknown_symbol:"\u201C{guess}\u201D is not an element symbol. Use the atomic number of the missing nucleus and the periodic table.",worked_A:"Mass numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing mass number is {left} \u2212 {others} = {answer}.",worked_Z:"Atomic numbers: the left adds up to {left}. On the right, the other terms add up to {others}, so the missing atomic number is {left} \u2212 {others} = {answer}.",worked_symbol:"The missing nucleus has atomic number {answer_z}. Element {answer_z} is {name}, symbol {answer}.",check_A:"Mass numbers",check_Z:"Atomic numbers",balanced:"balanced",not_balanced:"not balanced yet"},elements:{question_protons:"How many protons does the new {nuclide} nucleus have?",question_neutrons:"How many neutrons does the new {nuclide} nucleus have?",hint_protons:"Count the protons on the left, then take away the protons in the other products. {conversion}",hint_neutrons:"The mass number is protons plus neutrons. Subtract the protons from the mass number.",worked_protons:"Protons on the left: {left}. Protons in the other products: {others}. {conversion} So the new nucleus has {answer} protons: it is {name}, atomic number {answer}.",worked_neutrons:"{nuclide} has mass number {a} and atomic number {z}, so it has {a} \u2212 {z} = {answer} neutrons.",right_protons:"Right: {answer} protons. That is the atomic number of {name}.",right_neutrons:"Right: {a} \u2212 {z} = {answer} neutrons.",question_free_neutron:"The proton has become a neutron. How many protons does a neutron have?",worked_free_neutron:"A neutron has no charge and is not a proton: its atomic number is 0, so it has 0 protons. The captured electron's charge cancelled the proton's.",right_free_neutron:"Right: a neutron has 0 protons.",before:"Before",after:"After"},halflife:{intro:"Two questions about the decays that keep the supernova glowing.",questions:[{id:"hl1",half_life:"ni56_half_life",nuclide:"nickel-56",half_lives:2,ask:"fraction",text:"Nickel-56 has a half-life of {half_life}. What fraction of the nickel-56 made in the explosion is left after {time}?",why:"{time} is {n} half-lives. Half is left after each one, so the fraction left is (1/2) raised to the power {n}: {answer}."},{id:"hl2",half_life:"co56_half_life",nuclide:"cobalt-56",half_lives:3,ask:"time",text:"Cobalt-56 has a half-life of {half_life}. How long does it take until one eighth of the cobalt-56 is left?",why:"One eighth is (1/2) \xD7 (1/2) \xD7 (1/2): three half-lives. 3 \xD7 {half_life} = {answer}."}]},origin_prompts:{intro:"Three questions to close. Answer each from the origin coloring of the periodic table.",questions:[{id:"o1",element:"Ca",text:"Where did the calcium in your bones come from?"},{id:"o2",element:"Fe",text:"Where did the iron in your blood come from?"},{id:"o3",element:"Au",text:"Where did the gold in a ring come from?"}],right:"Right. The origin data lists these sources for {name}, main source first: {sources}.",wrong:"Not this one. Turn on the origin coloring in the periodic table and find {name}."},summary:{made:"Your star made these elements by fusion:",released:"Released or made when this star dies (the origin data lists \u201C{category}\u201D as one of their sources):",cannot:"It could not make these, which need a different source:",none_category:"Elements with no stable isotopes are left out of the lists above."},periodic:{made_at:"Made by this star in {stage}.",released_at_end:"Released or made when this star dies.",not_made:"Not made by this star.",fuel_note:"This star starts with it as fuel."},view:{star:"{stage}: the star of {mass} appears {color} and its radius is about {radius}.",cutaway:"The cutaway shows the layers inside, from the outside in: {layers}. The thickness of the layers is not to scale.",nebula:"The outer layers drift away from the star as a glowing shell. The shell is an illustration, not to scale. In the middle is the star's small, hot core.",whitedwarf:"A small white dwarf, about {white_dwarf_radius} in radius, beside an outline of Earth for size.",collapse:"The star's core is collapsing.",supernova:"A bright flash and an expanding shell of gas: the supernova. The shell is an illustration, not to scale.",neutronstar:"A tiny, very hot neutron star, about {neutron_star_radius} in radius.",blackhole:"Illustration of a black hole: a black disc whose horizon radius is about {horizon_radius}. The stars behind it appear bent around it.",summary:"The star's remnant: {remnant}.",start:"A star like the Sun, shown for decoration while the graphics are checked.",zoom_out:"Zoomed out {factor}",zoom_in:"Zoomed in {factor}",not_to_scale:"Shell thickness not to scale",illustration:"Illustration",earth_label:"Earth, for size",layer_envelope:"Outer layers, mostly hydrogen",layer_envelope_he:"Outer layers, mostly helium",layer_core:"{fuel} fusing in the core",layer_shell:"{fuel} shell",layer_iron:"Iron-group core: no fuel left",shell_label:"Glowing shell",sound_note:"Sound is added for effect: space carries no sound.",sun_label:"The Sun, same scale",sun_tiny_label:"The Sun, same scale: here smaller than a dot",sun:"The Sun is drawn to the left at the same scale: this star is about {ratio} times as wide.",sun_tiny:"At this scale the Sun would be smaller than a dot, so a small ring marks where it would be: this star is about {ratio} times as wide.",sun_bigger:"The Sun is drawn to the left at the same scale: this star is now smaller than the Sun."},colors:{_note:"Words for the star's color by surface temperature, used in the text description of the view. Lower bound of each band in kelvin.",bands:[[0,"red"],[3700,"orange-red"],[4500,"orange"],[5300,"yellow"],[6e3,"yellow-white"],[7500,"white"],[1e4,"blue-white"],[25e3,"blue"]]},energy:{intro:"Fusing hydrogen into helium against burning hydrogen with oxygen, gram for gram.",fusion_step1:"Making helium from hydrogen releases {hydrogen_fusion_energy}.",fusion_step2:"Per mole of helium-4: multiply by the joules in one MeV and by Avogadro's number, then divide by 1000 J per kJ.",fusion_step3:"Per gram of hydrogen: one mole of helium-4 is made from {n} moles of hydrogen atoms.",burn_step1:"Burning hydrogen releases {h2_combustion_molar}.",burn_step2:"Per gram of hydrogen: one mole of H\u2082 has a mass of {h2_molar_mass}.",ratio:"Divide the two energies per gram.",note:"The fusion energy comes from atomic masses, so it includes the energy from positron annihilation; the energy carried off by neutrinos is not subtracted.",fusion_title:"Fusing hydrogen",burn_title:"Burning hydrogen",ratio_title:"Fusion against burning",equation_line:"Net equation",data_says:"The data file gives"},equation_energy:{title:"Energy of this step",mass_line:"Mass before \u2212 mass after",release:"This step releases energy.",absorb:"This step absorbs energy (the value is negative)."},light:{intro:"A star's color tells its surface temperature, and its dark lines tell what it is made of.",wien:"Wien's law gives the wavelength at which a glowing body is brightest. A hotter surface is brightest at a shorter wavelength, toward the blue; a cooler one toward the red.",outside_visible:"That wavelength is outside the visible range ({visible_range}). The visible light is still brightest toward the end of the spectrum nearer the peak, which tints the star's color that way.",spectrum:"Each element in the star's outer layers absorbs light at its own wavelengths, leaving dark lines. Match each line to the element that made it, using the laboratory wavelengths in the table.",spectrum_note:"The lines drawn are the ones in the data, all at the same strength. A real spectrum of this star would show them at different strengths.",right:"Right: {element} absorbs at {nm}.",wrong:"Not {element}. Compare the wavelength of the line with the table.",spectrum_colors_note:"Colors used to draw the visible spectrum, by wavelength in nm. Drawn for effect, not a color standard.",spectrum_colors:[[380,"#3a0a5e"],[420,"#4a1dd6"],[460,"#1d5cff"],[490,"#13c6e8"],[520,"#2fd84a"],[565,"#d6e81a"],[590,"#ffb21a"],[620,"#ff5a1a"],[680,"#d31010"],[750,"#4a0606"]],planck_title:"Brightness against wavelength",planck_description:"The glow of a body at {temp}, by wavelength from {from} to {to}. It is brightest at {peak}. The shaded band is visible light.",match_title:"Which element made this line?",table_title:"Laboratory wavelengths",line_prompt:"Line {n} is at {nm}. Which element made it?"},lightcurve:{x:"Days after the explosion",y:"Heating by radioactive decay (relative, log scale)",description:"Heating of the supernova cloud by the decay of nickel-56 and cobalt-56 over the first {days}. It falls quickly at first, while nickel-56 decays, then more slowly as cobalt-56 decays."},clockplot:{x:"Distance from the black hole, in horizon radii (log scale)",y:"Clock rate seen from far away",description:"Clock rate against distance. The rate is zero at the horizon, rises steeply to about 0.71 at two horizon radii and is close to 1 far away."},formulas:{q:"Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}",molar:"E_{\\text{per mol}} = Q \\times N_{A}",horizon:"r_{s} = \\dfrac{2GM}{c^{2}}",wien:"\\lambda_{\\max} = \\dfrac{b}{T}",ideal_gas:"PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}",halflife:"\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}",clock:"\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}",luminosity:"\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^{2}\\left(\\frac{T}{T_\\odot}\\right)^{4}"},about:["The stars, their stages, core temperatures and durations come from the data files. Many of these values are still marked \u201Cto verify\u201D: they are typical textbook figures waiting for a check.","The 3D view is an illustration. The star's size and color follow the radius and surface temperature in the data; the thickness of the layers in the cutaway is not to scale, and the glowing shells at the end are drawn for effect.","Reaction energies are calculated from atomic masses. Atomic masses include the electrons, so the energies include the energy released when positrons meet electrons. The energy carried off by neutrinos is not subtracted.","Real silicon burning is a rearrangement in which gamma rays break some nuclei apart and the pieces are captured by others. The tool shows the net climb to nickel-56 as a ladder of helium-4 captures.","Which stars leave black holes depends on the model. The tool follows OpenStax Astronomy 2e: stars of 10 to 40 solar masses leave neutron stars, and heavier ones leave black holes. Some models (Limongi and Chieffi 2018) have stars above 25 solar masses collapse whole into a black hole, without a supernova.","The black hole is an illustration. The bending of starlight around it is drawn simply, and nothing is placed near its horizon.","The origin of each element is transcribed from Jennifer Johnson's chart \u201CThe Origin of the Solar System Elements\u201D (SDSS blog, 2017; CC BY-SA 4.0). The chart shows each source's approximate share as an area; the tool measured those areas."],tries:{right:"Right.",try_again:"Try again.",tries_left:"{n} of 3 tries used.",revealed:"Here is the worked answer. You can go on.",first:"Answer this one to go on. After three tries the worked answer is shown.",empty:"Type an answer first.",whole_number:"Type a whole number."},hr:{tab:"HR diagram",title:"The star on an HR diagram",intro:"An HR diagram, named after Hertzsprung and Russell, places a star by its surface temperature and its brightness. Hot stars are to the left and bright stars at the top. The line shows where this star goes as it ages; the dot shows where it is now.",how:"The brightness is worked out from the star's radius and surface temperature, in units of the Sun's:",x:"Surface temperature (K), hotter to the left",y:"Brightness, in Suns (log scale)",main_sequence:"Hydrogen burning (main sequence)",radius_line:"{r} solar radii",radius_line_one:"1 solar radius",sun:"Sun",others:"The other stars in the tool are drawn faintly for comparison. The dashed lines join stars of the same size.",gone:"The star has ended its life. What it leaves behind is far fainter and is not drawn here.",table_caption:"This star's stages on the diagram",col_stage:"Stage",col_temp:"Surface temperature",col_lum:"Brightness",col_radius:"Radius",times_sun:"{n} \xD7 the Sun",description:"HR diagram for the star of {mass}. It starts hydrogen burning at {t0}, {l0} times as bright as the Sun; its last stage, {last}, is at {t1}, {l1} times as bright as the Sun.",description_now:"Now: {stage}, at {t}, {l} times as bright as the Sun."}};var pn=_p.stars,Zt=Object.fromEntries(Gl.reactions.map(n=>[n.id,n])),Tw=Gl.reactions,Sr=xp,Se=Eu.constants,Mr=Eu.spectral_lines,Si=bp.elements,ft=Sp,Ln=Mp,B=wp,Ap=Gl._about.particles,Vt=Object.fromEntries(Si.map(n=>[n.symbol,n])),Aw=Object.fromEntries(Si.map(n=>[n.Z,n])),Mi=Object.fromEntries(ft.elements.map(n=>[n.Z,n]));var Es=pn.filter(n=>!n.optional),wi=n=>n.ending&&n.ending.remnant_radius||Se.white_dwarf_radius,os=new Set(["to-verify","draft"]),br=!1,Ep=n=>{br=!!n},js=()=>br,Cp="\u2212",X_={"-":"\u207B",0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079"},Wl=n=>String(n).split("").map(e=>X_[e]||e).join(""),qt=n=>String(n).replace(/-/g,Cp),Cu=n=>n.indexOf(".")>=0?n.replace(/0+$/,"").replace(/\.$/,""):n;function Fe(n,e=4){if(n===0)return"0";let t=Math.abs(n),s=Math.max(0,e-1-Math.floor(Math.log10(t))),i=Cu(t.toFixed(Math.min(s,10))),[a,r]=i.split(".");return i=a.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(r?"."+r:""),(n<0?Cp:"")+i}function Rp(n,e=3){let t=Math.floor(Math.log10(Math.abs(n))),s=n/Math.pow(10,t),i=Cu(s.toFixed(Math.max(0,e-1)));return Math.abs(parseFloat(i))>=10?{mant:Cu((s/10).toFixed(Math.max(0,e-1))),exp:t+1}:{mant:i,exp:t}}function At(n,e=3){let{mant:t,exp:s}=Rp(n,e);return`${qt(t)} \xD7 10<sup>${qt(s)}</sup>`}function Y_(n,e=3){let{mant:t,exp:s}=Rp(n,e);return`${qt(t)} \xD7 10${Wl(s)}`}function Pn(n,{sig:e=3,html:t=!1}={}){let s=Math.abs(n);return s!==0&&(s<.01||s>=1e12)?t?At(n,e):Y_(n,e):s>=1e9?`${Fe(n/1e9,e)} billion`:s>=1e6?`${Fe(n/1e6,e)} million`:Fe(n,Math.max(e,Math.ceil(Math.log10(s+1e-9))))}function J_(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>`<sup>${qt(t)}</sup>`).replace(/\bH2\b/g,"H<sub>2</sub>")}function K_(n){return String(n).replace(/\^(-?\d+)/g,(e,t)=>Wl(t)).replace(/\bH2\b/g,"H\u2082")}function ha(n){if(!n)return 1;let e=Math.abs(n).toExponential(12).split("e")[0].replace(".","").replace(/0+$/,"");return Math.max(1,Math.min(12,e.length))}var Tp={"solar radii":"solar radius","solar masses":"solar mass",years:"year",months:"month",days:"day",hours:"hour"},Ip=n=>n.value===1&&Tp[n.unit]?Tp[n.unit]:n.unit||"";function Ti(n,e={}){if(!n)return"";let t=K_(Ip(n));if(Array.isArray(n.value)){let s=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(i=>Pn(i,{sig:ha(i),...e})).join(" to ")} ${s}`.trim()}return`${Pn(n.value,{sig:ha(n.value),...e})} ${t}`.trim()}function Pp(n,e={}){if(!n)return"";let t=J_(Ip(n));if(Array.isArray(n.value)){let s=t.replace(/\s*\(range\)\s*$/,"");return`${n.value.map(i=>Pn(i,{sig:ha(i),...e,html:!0})).join(" to ")} ${s}`.trim()}return`${Pn(n.value,{sig:ha(n.value),...e,html:!0})} ${t}`.trim()}var Ru=[];function j_(n){return Ru.push(n),Ru.length-1}var Lp=n=>Ru[n];function ut(n,e={}){if(!n)return"";let t=j_(n),s=os.has(n.status),i=s&&br?'<span class="rv-mark" aria-hidden="true">\u2691</span>':"",a=s&&br?` <span class="rv">${n.status}: ${se(n.source||"")}</span>`:"";return`<button type="button" class="val" data-vref="${t}" aria-haspopup="dialog" title="About this value">${i}${Pp(n,e)}</button>${a}`}var se=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Le(n,e={},{html:t=!1}={}){return String(n).replace(/\{([A-Za-z0-9_]+)\}/g,(s,i)=>{let a=i in e?e[i]:Se[i];return a===void 0?s:a&&typeof a=="object"&&"value"in a?(os.has(a.status)&&br?"\u2691":"")+(t?Pp(a):Ti(a)):String(a)})}var Cs=n=>n.charAt(0).toUpperCase()+n.slice(1),Np=n=>n>=.05?`about ${Math.round(n*100/5)*5}%`:"less than 5%",Fn=n=>Vt[n]?Vt[n].name.toLowerCase():n;function wr(n,{side:e="rhs"}={}){if("p"in n){let t=B.particles[n.p];return n.p==="electron"&&e==="rhs"?n.n>1?t.emitted_plural:t.emitted_name:n.n>1?t.plural:t.name}return n.s==="n"?n.n>1?B.particles.neutron.plural:B.particles.neutron.name:`${Fn(n.s)}-${n.A}`}var da=n=>"p"in n?Ap[n.p].A:n.A,pa=n=>"p"in n?Ap[n.p].Z:n.Z,Q_=n=>"s"in n&&n.s!=="n";function Tr(n,e){let t=n.map(s=>{let i=wr(s,{side:e});return Q_(s)?`${s.n} ${i} ${s.n>1?"nuclei":"nucleus"}`:`${s.n} ${i}`});return t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`}function Iu(n){let e=0,t=0;for(let s of n)e+=da(s)*s.n,t+=pa(s)*s.n;return{a:e,z:t}}function Pu(n){if("p"in n)return 0;let e=n.s==="n"?"n":`${n.s}-${n.A}`;return Sr[e].mass_u*n.n}function Lu(n,e){let t=Se.planck_constant.value,s=Se.speed_of_light.value,i=Se.boltzmann_constant.value,a=n*1e-9;return 1/(Math.pow(a,5)*(Math.exp(t*s/(a*i*e))-1))}function Ai(n){let e=Se.display_rgb_wavelengths.value.map(s=>Lu(s,n)),t=Math.max(...e);return e.map(s=>s/t)}function Dp(n){let e=B.colors.bands[0][1];for(let[t,s]of B.colors.bands)n>=t&&(e=s);return e}function Up(n){let e=n.unit;return/^year/.test(e)?n.value*Se.days_per_year.value:/^month/.test(e)?n.value*Se.days_per_month.value:/^day/.test(e)?n.value:/^hour/.test(e)?n.value/24:n.value}var Uu=n=>Math.min(1,Math.max(0,n)),Ft=n=>(n=Uu(n),n*n*(3-2*n)),Et=(n,e,t)=>Uu((n-e)/(t-e)),ql=(n,e,t)=>n+(e-n)*t,$l=(n,e,t)=>Math.exp(ql(Math.log(n),Math.log(e),t)),Ar=[1,.56,.43,.34,.27,.21,.15,.085],Du={H:[.9,.42,.12],He:[.95,.72,.18],C:[.3,.7,.3],Ne:[.85,.25,.45],O:[.25,.5,.95],Si:[.6,.38,.9],Fe:[.45,.45,.48]},ex=[.42,.2,.08],tx=[.92,.95,1],fa=n=>({kind:"reaction",id:n,needs:!!Zt[n].blank});function ku(n,e){let t=pn.find(h=>h.id===n),s=[],i=Se.solar_radius.value;t.stages.forEach((h,d)=>{let u=h.reactions.map(fa);e==="genchem"&&d===0&&u.unshift({kind:"card",id:"pressure"}),h.id==="silicon"&&u.push({kind:"card",id:"iron_limit"}),s.push({id:h.id,kind:"stage",stageIndex:d,stage:h,items:u,radiusKm:h.radius.value*i,temp:h.surface_temperature.value,name:B.stages[h.id].name,short:B.stages[h.id].short})});let a=t.ending.remnant,r=(h,d)=>({id:h,kind:h,items:d,name:B.endings[h].name,short:B.endings[h].short,ending:!0});if(a==="white dwarf")s.push(r("nebula",[])),s.push(r("whitedwarf",e==="genchem"?[{kind:"card",id:"pauli"}]:[]));else{s.push(r("collapse",[fa("ec1")]));let h=[fa("d1"),fa("d2"),{kind:"card",id:"lightcurve"}];if(e!=="elements")for(let d of B.halflife.questions)h.push({kind:"halflife",id:d.id,needs:!0});s.push(r("supernova",h)),a==="neutron star"?s.push(r("neutronstar",[{kind:"card",id:"neutronstar"}])):s.push(r("blackhole",[{kind:"card",id:"horizon"},...e==="genchem"?[{kind:"card",id:"clock"}]:[]]))}s.push(r("beyond",[{kind:"card",id:"beyond"},fa("n1"),fa("n2")]));let o=[{kind:"card",id:"summary"}];if(e==="elements")for(let h of B.origin_prompts.questions)o.push({kind:"origin",id:h.id,needs:!0});s.push(r("summary",o));for(let h of s){h.dur=h.kind==="stage"?12+1.6*h.items.length:{nebula:16,whitedwarf:13,collapse:11,supernova:16,neutronstar:13,blackhole:14,beyond:9,summary:6}[h.kind];let d=h.items.length,u=h.kind==="stage"?h.stageIndex===0?.12:.34:h.kind==="supernova"?.42:h.kind==="collapse"?.45:.3;h.items.forEach((p,v)=>{p.at=d===1?u:ql(u,.94,v/(d-1)),p.beat=h,p.key=`${h.id}:${v}`})}let l=s.filter(h=>h.kind==="stage").pop(),c=s[0].radiusKm/1.1;for(let h of s){if(h.K0=c,h.kind==="stage"){let d=h.radiusKm/c;(d<.6||d>1.5)&&(c=h.radiusKm/1.1)}else h.kind==="whitedwarf"?c=wi(t).value/.5:h.kind==="neutronstar"?c=Se.neutron_star_radius.value/.5:h.kind==="blackhole"&&(c=Qs(t)/.42);h.K=c}return{star:t,mode:e,beats:s,lastStage:l}}function Qs(n){let e=n.ending.remnant_mass.value*Se.solar_mass.value;return 2*Se.gravitational_constant.value*e/Se.speed_of_light.value**2/1e3}function kp(n,e,t){let s=n.star.stages,i=s[e].envelope||"H",a=s.slice(0,e+1).map(o=>o.fuel).filter((o,l)=>!(i!=="H"&&o==="H"&&l<e)),r=[{fuel:i,role:"envelope",outer:1,inner:Ar[1],color:i==="H"?ex:(Du[i]||[.8,.8,.8]).map(o=>o*.55)}];return a.forEach((o,l)=>{let c=l===a.length-1,h=Ar[l+1];c&&(h*=t);let d=c?0:Ar[l+2],u=Du[o]||[.8,.8,.8];r.push({fuel:o,role:c?"core":"shell",outer:h,inner:d,color:c?u.map(p=>Math.min(1,p*1.35)):u.map(p=>p*.75)})}),r}var Nu=1e-6,Er=class{constructor(e){this.run=e,this.beat=0,this.p=0,this.playing=!1,this.speed=1,this.held=!1,this.pauseAtEquations=!0,this.cutaway=!0,this.reduceMotion=!1,this.look={yaw:0,pitch:0,zoom:1},this.onHold=null,this.onBeatChange=null,this.onEnd=null,this.out={}}get beats(){return this.run.beats}get current(){return this.run.beats[this.beat]}goto(e,t=0){e=Math.max(0,Math.min(this.beats.length-1,e));let s=e!==this.beat;this.beat=e,this.p=Uu(t),this.held=!1,s&&(this.look.yaw=0,this.look.pitch=0,this.look.zoom=1),s&&this.onBeatChange&&this.onBeatChange(this.beat)}gotoItem(e){let t=this.beats.indexOf(e.beat);this.goto(t,e.at),this.playing=!1,this.held=!0}next(){return this.beat<this.beats.length-1?(this.goto(this.beat+1,0),!0):(this.p=1,this.playing=!1,!1)}prev(){this.goto(this.p<.05&&this.beat>0?this.beat-1:this.beat,0)}get itemIndex(){let e=this.current.items,t=-1;for(let s=0;s<e.length;s++)this.p>=e[s].at-Nu&&(t=s);return t}get item(){let e=this.itemIndex;return e>=0?this.current.items[e]:null}get caption(){let e=this.current;if(e.kind==="stage")return null;let t=B.endings[e.kind].captions,s=t[0][1];for(let[i,a]of t)this.p>=i&&(s=a);return s}get captionPhase(){let e=this.current;if(e.kind==="stage")return this.p<.5?0:1;let t=B.endings[e.kind].captions,s=0;return t.forEach(([i],a)=>{this.p>=i&&(s=a)}),s}frame(e){let t=this.current;if(this.playing){let s=this.p;if(this.p+=e*this.speed/t.dur,this.pauseAtEquations){for(let i of t.items)if(s<i.at-Nu&&this.p>=i.at-Nu){this.p=i.at,this.playing=!1,this.held=!0,this.onHold&&this.onHold(i);break}}this.p>=1&&(this.p=1,this.beat<this.beats.length-1?(this.goto(this.beat+1,0),this.playing=!0):(this.playing=!1,this.onEnd&&this.onEnd()))}return this.pose()}pose(){let e=this.run,t=this.current,s=this.p,i=e.beats,a=i.filter(u=>u.kind==="stage"),r=e.lastStage,o=wi(e.star).value,l={kmPerUnit:t.K,starVisible:!0,starRadius:0,temp:5772,rgb:null,bright:1,cut:this.cutaway?1:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,remnantPoint:!1,earth:!1,earthRadius:Se.earth_radius.value,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,illustration:!1,earthLabel:!1,view:t.kind,layerLabels:!0},c=this.reduceMotion,h=c?s>=.06?1:0:Ft(Et(s,.06,.32));if(t.K0!==t.K&&(l.kmPerUnit=$l(t.K0,t.K,h),s<.5&&(l.zoom={factor:t.K0/t.K})),t.kind==="stage"){let u=t.stageIndex>0?a[t.stageIndex-1]:t,p=c?s>=.06?1:0:Ft(Et(s,.02,.26));l.starRadius=$l(u.radiusKm,t.radiusKm,p),l.temp=$l(u.temp,t.temp,p);let v=t.stageIndex===0||c&&s>=.06?1:c?0:Ft(Et(s,.08,.3));l.layers=kp(e,t.stageIndex,v),l.notToScale=l.cut>0}else if(t.kind==="nebula"){let u=Ft(Et(s,.12,.85));l.starRadius=$l(r.radiusKm,o,u),l.temp=r.temp,l.whiten=Ft(Et(s,.3,.9)),l.cut=0,l.nebula=ql(1,1.65,Ft(Et(s,.05,1)))*(r.radiusKm/l.kmPerUnit),l.nebulaAlpha=Ft(Et(s,.05,.3))*(1-.35*Ft(Et(s,.7,1))),l.illustration=!0,s>.8&&(l.starVisible=!1,l.remnant="wd",l.remnantRadius=l.starRadius,l.remnantAlpha=1)}else if(t.kind==="whitedwarf"){l.starVisible=!1,l.cut=0,l.remnant="wd",l.remnantRadius=o,l.remnantAlpha=1,l.remnantPoint=s<.3,l.nebula=1.65*(r.radiusKm/l.kmPerUnit),l.nebulaAlpha=.65*(1-Ft(Et(s,0,.25)));let u=Ft(Et(s,.3,.5));l.earth=u>.01,l.earthOffset=o*2.6,l.earthLabel=u>.5}else if(t.kind==="collapse"){l.starRadius=r.radiusKm,l.temp=r.temp,l.layers=kp(e,r.stageIndex,1);let u=l.layers[l.layers.length-1];u.role="shell",u.inner=Ar[7];let p=Ft(Et(s,.04,.3)),v=Ft(Et(s,.5,.78));l.layers.push({fuel:"Fe",role:"iron",outer:Ar[7]*p*(1-.97*v),inner:0,color:Du.Fe}),l.bright=1+.6*Ft(Et(s,.85,1)),l.notToScale=l.cut>0}else if(t.kind==="supernova"){l.starRadius=r.radiusKm,l.temp=r.temp,l.starVisible=s<.05,l.cut=0,l.flash=this.reduceMotion?.3*(1-Ft(Et(s,0,.3))):s<.02?s/.02:1-Et(s,.02,.16);let u=Et(s,0,1);l.sn=(.9+.75*Math.pow(u,.6))*(r.radiusKm/l.kmPerUnit),l.snAlpha=Ft(Et(s,0,.05))*(1-.7*Ft(Et(s,.4,1))),l.snHeat=1-Ft(Et(s,.05,.85)),l.glow=0,l.illustration=!0}else if(t.kind==="neutronstar"||t.kind==="blackhole")l.starVisible=!1,l.cut=0,l.glow=0,l.sn=1.65*(r.radiusKm/l.kmPerUnit),l.snAlpha=.3*(1-Ft(Et(s,0,.12))),l.snHeat=0,t.kind==="neutronstar"?(l.remnant="ns",l.remnantRadius=Se.neutron_star_radius.value,l.remnantAlpha=Ft(Et(s,.15,.35)),l.remnantPoint=s<.3):(l.bh=s>.2,l.bhRadius=Qs(e.star),l.illustration=!0);else{let u=i.find(p=>["whitedwarf","neutronstar","blackhole"].includes(p.kind));l.starVisible=!1,l.cut=0,l.glow=0,l.view=u.kind,u.kind==="whitedwarf"?(l.remnant="wd",l.remnantRadius=o,l.remnantAlpha=1,l.earth=!0,l.earthOffset=o*2.6,l.earthLabel=!0):u.kind==="neutronstar"?(l.remnant="ns",l.remnantRadius=Se.neutron_star_radius.value,l.remnantAlpha=1):(l.bh=!0,l.bhRadius=Qs(e.star),l.illustration=!0)}l.rgb=Ai(l.temp);let d=Math.max(1,(l.starRadius||Se.solar_radius.value)/Se.solar_radius.value);return l.cellScale=22-18*Math.min(1,Math.log10(d)/3),l.whiten&&(l.rgb=l.rgb.map((u,p)=>ql(u,tx[p],l.whiten))),this.out=l,l}};function Fp(){let n=pn[0].stages[0],e=n.radius.value*Se.solar_radius.value;return{kmPerUnit:e/1.1,starVisible:!0,starRadius:e,temp:n.surface_temperature.value,rgb:Ai(n.surface_temperature.value),bright:1,cut:0,layers:[],glow:1,nebula:0,nebulaAlpha:0,sn:0,snAlpha:0,remnant:null,remnantRadius:0,remnantAlpha:0,earth:!1,earthRadius:0,earthOffset:0,bh:!1,bhRadius:0,flash:0,zoom:null,notToScale:!1,view:"start"}}var Op={display:{q:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence="true">(</mo><msub><mi>m</mi><mtext>before</mtext></msub><mo>\u2212</mo><msub><mi>m</mi><mtext>after</mtext></msub><mo fence="true">)</mo></mrow><msup><mi>c</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">Q = \\left(m_{\\text{before}} - m_{\\text{after}}\\right)c^{2}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.1141em;vertical-align:-0.25em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">(</span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">before</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">after</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;">)</span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8641em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span></span></span>',molar:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>E</mi><mtext>per\xA0mol</mtext></msub><mo>=</mo><mi>Q</mi><mo>\xD7</mo><msub><mi>N</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">E_{\\text{per mol}} = Q \\times N_{A}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.9694em;vertical-align:-0.2861em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0576em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord mtight">per\xA0mol</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2861em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8778em;vertical-align:-0.1944em;"></span><span class="mord mathnormal">Q</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\xD7</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">A</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>',horizon:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>r</mi><mi>s</mi></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac></mstyle></mrow><annotation encoding="application/x-tex">r_{s} = \\dfrac{2GM}{c^{2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal">c</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7401em;"><span style="top:-2.989em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">2</span><span class="mord mathnormal" style="margin-right:0.109em;">GM</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',wien:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>\u03BB</mi><mi>max</mi><mo>\u2061</mo></msub><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>b</mi><mi>T</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">\\lambda_{\\max} = \\dfrac{b}{T}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8444em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">\u03BB</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mtight">m</span><span class="mtight">a</span><span class="mtight">x</span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">b</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',ideal_gas:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi><mspace width="1em"/><mo>\u21D2</mo><mspace width="1em"/><mi>P</mi><mo>=</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>n</mi><mi>R</mi><mi>T</mi></mrow><mi>V</mi></mfrac></mstyle></mrow><annotation encoding="application/x-tex">PV = nRT \\quad\\Rightarrow\\quad P = \\dfrac{nRT}{V}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">\u21D2</span><span class="mspace" style="margin-right:1em;"></span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.0463em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span>',halflife:'<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><msup><mrow><mo fence="true">(</mo><mstyle scriptlevel="0" displaystyle="false"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo fence="true">)</mo></mrow><mrow><mi>t</mi><mi mathvariant="normal">/</mi><msub><mi>t</mi><mrow><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn></mrow></msub></mrow></msup></mrow><annotation encoding="application/x-tex">\\dfrac{N}{N_{0}} = \\left(\\tfrac{1}{2}\\right)^{t/t_{1/2}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1963em;vertical-align:-0.836em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3603em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">0</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">N</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.836em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.4779em;vertical-align:-0.35em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size1">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size1">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.1279em;"><span style="top:-3.3029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">t</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3448em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5357em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mtight"><span class="mord mtight">1/2</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.3695em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span></span>',clock:`<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mstyle scriptlevel="0" displaystyle="true"><mfrac><mrow><mi>d</mi><mi>\u03C4</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><msqrt><mrow><mn>1</mn><mo>\u2212</mo><mstyle scriptlevel="0" displaystyle="true"><mfrac><msub><mi>r</mi><mi>s</mi></msub><mi>r</mi></mfrac></mstyle></mrow></msqrt></mrow><annotation encoding="application/x-tex">\\dfrac{d\\tau}{dt} = \\sqrt{1 - \\dfrac{r_{s}}{r}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.0574em;vertical-align:-0.686em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal">t</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.1132em;">\u03C4</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.44em;vertical-align:-0.8953em;"></span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.5447em;"><span class="svg-align" style="top:-4.4em;"><span class="pstrut" style="height:4.4em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">\u2212</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.1076em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1514em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">s</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.686em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span><span style="top:-3.5047em;"><span class="pstrut" style="height:4.4em;"></span><span class="hide-tail" style="min-width:1.02em;height:2.48em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="2.48em" viewBox="0 0 400000 2592" preserveAspectRatio="xMinYMin slice"><path d="M424,2478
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
h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.9442em;"><span></span></span></span></span></span></span></span></span>`,luminosity:'<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mi>L</mi><msub><mi>L</mi><mo>\u2299</mo></msub></mfrac><mo>=</mo><msup><mrow><mo fence="true">(</mo><mfrac><mi>R</mi><msub><mi>R</mi><mo>\u2299</mo></msub></mfrac><mo fence="true">)</mo></mrow><mn>2</mn></msup><msup><mrow><mo fence="true">(</mo><mfrac><mi>T</mi><msub><mi>T</mi><mo>\u2299</mo></msub></mfrac><mo fence="true">)</mo></mrow><mn>4</mn></msup></mrow><annotation encoding="application/x-tex">\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^{2}\\left(\\frac{T}{T_\\odot}\\right)^{4}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.3591em;vertical-align:-0.4868em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight">L</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">L</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.004em;vertical-align:-0.65em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size2">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0077em;">R</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:-0.0077em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0077em;">R</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size2">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.354em;"><span style="top:-3.6029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">2</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.1667em;"></span><span class="minner"><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size2">(</span></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1389em;">T</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.2737em;"><span style="top:-2.357em;margin-left:-0.1389em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mbin mtight">\u2299</span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.2025em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1389em;">T</span></span></span></span></span><span class="vlist-s">\u200B</span></span><span class="vlist-r"><span class="vlist" style="height:0.4868em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size2">)</span></span></span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.354em;"><span style="top:-3.6029em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">4</span></span></span></span></span></span></span></span></span></span></span></span>'}};var _n=(n,e=!0)=>Op[e?"display":"inline"][n];function Zl(n,e){let t=Zt[n],s=t.blank;if(!s)return null;let i=t[s.side][s.index];if(e==="elements"){let a=i.s==="n"?"free":s.hide==="A"?"neutrons":"protons",r=wr(i),o=a==="free"?B.elements.question_free_neutron:Le(B.elements["question_"+a],{nuclide:r});return{ask:a,nuclide:r,prompt:o,answer:a==="neutrons"?i.A-i.Z:i.Z,unit:a==="neutrons"?"neutrons":"protons",target:i}}return{ask:s.hide,prompt:B.nuclear["prompt_"+s.hide],answer:s.hide==="A"?i.A:s.hide==="Z"?i.Z:i.s,target:i}}function Bp(n){let e=B.halflife.questions.find(l=>l.id===n),t=Se[e.half_life],s=e.half_lives,i={value:+(t.value*s).toFixed(6),unit:t.unit,source:`${s} \xD7 ${e.half_life}`,status:t.status},a={half_life:t,time:Ti(i),n:s},r,o;return e.ask==="fraction"?(r=[1,2,3,4].map(l=>({text:`1/${2**l} of the sample`,right:l===s})),o=`1/${2**s} of the sample`):(r=[1,2,3,8].map(l=>({text:Ti({value:+(t.value*l).toFixed(6),unit:t.unit}),right:l===s})),o=Ti(i)),{id:n,prompt:Le(e.text,a),options:r,answer:o,why:Le(e.why,{...a,answer:o})}}function zp(n){let e=B.origin_prompts.questions.find(c=>c.id===n),t=Vt[e.element],s=Mi[t.Z],i=s.sources.map(c=>ft.categories[c]),a=ft._about.accept_share||0,r=c=>s.sources[0]===c||s.sources.includes(c)&&(!s.shares||(s.shares[c]||0)>=a),o=Object.entries(ft.categories).filter(([c])=>c!=="none").map(([c,h])=>({key:c,name:h,right:r(c)})),l=o.filter(c=>c.right).map(c=>c.name);return{id:n,element:t,prompt:e.text,options:o,sources:i,accepted:l,right:Le(B.origin_prompts.right,{name:t.name.toLowerCase(),sources:i.join("; ")}),wrong:Le(B.origin_prompts.wrong,{name:t.name.toLowerCase()})}}var Cr=3,sn=(n,e,t)=>{let s=document.createElement(n);return e&&(s.className=e),t!==void 0&&(s.innerHTML=t),s},nx=(n,e)=>"p"in n&&e>0?`+${e}`:qt(e);function sx(n){return"p"in n?B.particles[n.p].symbol:n.s}function ix(n,e,t,s){let i=da(n),a=pa(n),r=sx(n),o=n.n>1?`<span class="coef">${n.n}</span>`:"",l=t==="A"?`<input class="blank num" id="${s}" inputmode="numeric" autocomplete="off" aria-label="Mass number of the missing nucleus">`:`<span aria-hidden="true">${i}</span>`,c=t==="Z"?`<input class="blank num" id="${s}" inputmode="numeric" autocomplete="off" aria-label="Atomic number of the missing nucleus">`:`<span aria-hidden="true">${nx(n,a)}</span>`,h=t==="symbol"?`<input class="blank sym" id="${s}" maxlength="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Symbol of the missing nucleus">`:`<span class="s" aria-hidden="true">${r}</span>`,d;if(t){let p=["missing nucleus"];t!=="A"&&p.push(`mass number ${i}`),t!=="Z"&&p.push(`atomic number ${a}`),t!=="symbol"&&p.push(`symbol ${r}`),d=p.join(", ")}else d=`${n.n>1?n.n+" ":""}${wr(n,{side:e})}, mass number ${i}, atomic number ${qt(a)}`;return`<span class="term${t?" has-blank":""}">${o}<span class="nuc"${t?"":` role="img" aria-label="${se(d)}"`}>${t?`<span class="sr-only">${se(d)}:</span>`:""}<span class="az"${t?"":' aria-hidden="true"'}>${l}${c}</span>${t==="symbol"?h:`<span class="s"${t?"":' aria-hidden="true"'}>${r}</span>`}</span></span>`}function Rr(n,e,t){let s=i=>n[i].map((a,r)=>ix(a,i,e&&e.side===i&&e.index===r?e.hide:null,t)).join('<span class="op" role="img" aria-label="plus">+</span>');return`<div class="eq">${s("lhs")}<span class="op arrow" role="img" aria-label="yields">\u2192</span>${s("rhs")}</div>`}function Hp(n,e,t){let s=(i,a)=>{let r=d=>{let u=0,p=!0;return{text:n[d].map((y,f)=>{let g=e&&e.side===d&&e.index===f&&e.hide===i,x=i==="A"?da(y):pa(y);if(g){if(t===null)return p=!1,y.n>1?`${y.n} \xD7 ?`:"?";x=t}u+=x*y.n;let w=x<0?`(${qt(x)})`:i==="Z"&&"p"in y&&x>0?`(+${x})`:String(x);return y.n>1?`${y.n} \xD7 ${w}`:w}).join(" + "),total:p?u:null}},o=r("lhs"),l=r("rhs"),h=o.total!==null&&l.total!==null?o.total===l.total?`<span class="ok"><span class="sr-only">;</span> ${B.nuclear.balanced}</span>`:`<span class="no"><span class="sr-only">;</span> ${B.nuclear.not_balanced}</span>`:"";return`<div class="sumrow"><span class="lbl">${a}<span class="sr-only">:</span></span> <span class="vs">left</span> <span class="side">${o.text} = ${o.total===null?"?":qt(o.total)}<span class="sr-only">;</span></span> <span class="vs">right</span> <span class="side">${l.text} = ${l.total===null?"?":qt(l.total)}</span>${h}<span class="sr-only">.</span></div>`};return s("A",B.nuclear.check_A)+s("Z",B.nuclear.check_Z)}var Vp=(n,e)=>n[e.side][e.index];function Gp(n){let e=n.lhs.reduce((c,h)=>c+Pu(h),0),t=n.rhs.reduce((c,h)=>c+Pu(h),0),s=e-t,i=s*Se.u_to_MeV.value,a=i*Se.MeV_to_J.value*Se.avogadro.value/1e3,r={value:n.q_MeV,unit:"MeV",source:n.q_note,status:n.q_status},o={value:n.q_kJ_per_mol,unit:"kJ/mol",source:n.q_note,status:n.q_status},l=c=>c.filter(h=>!("p"in h)).map(h=>`${h.n>1?h.n+" \xD7 ":""}${ax(h)} u`).join(" + ");return`<div class="energy">
    <div class="card-label">${B.equation_energy.title}: ${ut(r,{sig:4})} = ${ut(o,{sig:4})}</div>
    <div class="formula">${_n("q",!1)}</div>
    <p class="live">${B.equation_energy.mass_line}: (${l(n.lhs)}) \u2212 (${l(n.rhs)}) = ${Fe(s,6)} u<br>
    Q = ${Fe(s,6)} u \xD7 ${Fe(Se.u_to_MeV.value,9)} MeV/u = ${Fe(i,4)} MeV</p>
    <div class="formula">${_n("molar",!1)}</div>
    <p class="live">${Fe(i,4)} MeV \xD7 ${At(Se.MeV_to_J.value,4)} J/MeV \xD7 ${At(Se.avogadro.value,4)} /mol \xF7 1000 J/kJ = ${At(a,4)} kJ/mol</p>
    <p class="note">${i<0?B.equation_energy.absorb+" "+B.cards.endothermic:B.equation_energy.release} ${se(n.q_note)}</p>
  </div>`}function ax(n){return Sr[n.s==="n"?"n":`${n.s}-${n.A}`].mass_u}function Wp(n,e,t,s){let i=Zt[n.id],a=sn("div","item-body"),r=i.note?`<p class="note">${se(i.note)}</p>`:"";return i.blank?e==="elements"?ox(i,a,t,s,r):rx(i,a,t,s,r,e):(a.innerHTML=`${e==="elements"?`<p class="words">${Cs(Tr(i.lhs,"lhs"))} make ${Tr(i.rhs,"rhs")}.</p>`:""}${Rr(i,null)}<div class="check">${Hp(i,null,null)}</div><p class="note">${B.cards.net}</p>${r}${e==="genchem"?Gp(i):""}`,t.done||(t.done=!0,s(t)),a)}function Fu(){let n=sn("p","feedback");return n.setAttribute("aria-live","polite"),n}function Xl(n){return n.done?"":n.tries?Le(B.tries.tries_left,{n:n.tries}):""}function rx(n,e,t,s,i,a){let r=n.blank,o=Vp(n,r),l=`blank-${n.id}`,c=r.hide==="A"?o.A:r.hide==="Z"?o.Z:o.s;e.innerHTML=`<p class="prompt" id="${l}-prompt">${B.nuclear["prompt_"+r.hide]}</p>${Rr(n,r,l)}`;let h=sn("div","check");h.setAttribute("aria-live","off");let d=sn("div","answer-row"),u=sn("button","btn primary","Check");u.type="button",d.appendChild(u);let p=sn("span","tries muted small");d.appendChild(p);let v=Fu();e.append(d,h,v);let y=sn("div","worked");e.appendChild(y),i&&e.insertAdjacentHTML("beforeend",i);let f=sn("div");e.appendChild(f);let g=e.querySelector("input");g.setAttribute("aria-describedby",`${l}-prompt`);let x=()=>{let m=g.value.trim().replace("\u2212","-");return/^[+-]?\d+$/.test(m)?parseInt(m,10):null},w=()=>{let m=r.hide==="symbol"?null:x();h.innerHTML=Hp(n,r,m)},S=()=>{let m=n[r.side],_=R=>m.reduce((I,N,G)=>I+(G===r.index?0:(R==="A"?da(N):pa(N))*N.n),0),C=Iu(r.side==="rhs"?n.lhs:n.rhs);return r.hide==="A"?Le(B.nuclear.worked_A,{left:C.a,others:_("A"),answer:o.A}):r.hide==="Z"?Le(B.nuclear.worked_Z,{left:qt(C.z),others:qt(_("Z")),answer:o.Z}):Le(B.nuclear.worked_symbol,{answer_z:o.Z,name:Fn(o.s),answer:o.s})},M=m=>{t.done=!0,t.revealed=m,g.value=String(c),g.readOnly=!0,u.disabled=!0,w(),y.innerHTML=`<p class="live">${S()}</p>`,v.innerHTML=m?`<b class="no">${B.tries.revealed}</b>`:`<b class="ok">${B.tries.right}</b>`,a==="genchem"&&(f.innerHTML=Gp(n)),p.textContent="",s(t)},A=()=>{if(t.done)return;let m;if(r.hide==="symbol"){let _=g.value.trim();if(!_){v.textContent=B.tries.empty;return}if(m=_.charAt(0).toUpperCase()+_.slice(1).toLowerCase(),m===c)return M(!1);t.tries++;let C=Vt[m];v.textContent=(C?Le(B.nuclear.wrong_symbol,{guess:m,name:C.name,z:C.Z,needed:o.Z}):Le(B.nuclear.unknown_symbol,{guess:_}))+" "+B.tries.try_again}else{if(m=x(),g.value.trim()===""){v.textContent=B.tries.empty;return}if(m===null){v.textContent=B.tries.whole_number;return}if(m===c)return M(!1);t.tries++;let _=r.hide,C=Iu(r.side==="rhs"?n.lhs:n.rhs),R=n[r.side].reduce((N,G,P)=>N+(P===r.index?m*G.n:(_==="A"?da(G):pa(G))*G.n),0),I={guess:qt(m),left:qt(_==="A"?C.a:C.z),right:qt(R)};r.side==="lhs"&&([I.left,I.right]=[I.right,I.left]),v.textContent=Le(B.nuclear["wrong_"+_],I)+" "+B.tries.try_again}if(t.tries>=Cr)return M(!0);p.textContent=Xl(t),s(t),g.select()};return u.addEventListener("click",A),g.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),A())}),g.addEventListener("input",w),w(),p.textContent=Xl(t),t.done&&M(t.revealed),e}function ox(n,e,t,s,i){let a=n.blank,r=Vp(n,a),o=I=>I.filter(N=>"s"in N),l=I=>o(I).map(N=>({n:N.n,z:N.Z,nn:N.A-N.Z})),c=(I,N)=>{let G=I.map(z=>z.n>1?`${z.n} \xD7 ${z[N]}`:`${z[N]}`),P=I.reduce((z,J)=>z+J.n*J[N],0);return`${G.join(" + ")} = ${P}`},h=l(n.lhs),{ask:d,nuclide:u,answer:p,prompt:v}=Zl(n.id,"elements"),y=`count-${n.id}`;e.innerHTML=`<p class="words">${Cs(Tr(n.lhs,"lhs"))} make ${Tr(n.rhs,"rhs")}.</p>
    <div class="counts"><div class="count-head">${B.elements.before}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(h,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(h,"nn")} neutrons</span></div></div>
    <p class="prompt"><label for="${y}">${v}</label></p>`;let f=sn("div","answer-row");f.innerHTML=`<input class="blank num wide" id="${y}" inputmode="numeric" autocomplete="off"><span class="unit">${d==="neutrons"?"neutrons":"protons"}</span>`;let g=sn("button","btn primary","Check");g.type="button",f.appendChild(g);let x=sn("span","tries muted small");f.appendChild(x);let w=Fu(),S=sn("div","worked");e.append(f,w,S),i&&e.insertAdjacentHTML("beforeend",i);let M=f.querySelector("input"),A=()=>{let I=[];for(let N of n.rhs)N.p==="positron"&&I.push(B.conversions.positron);for(let N of n.rhs)N.p==="electron"&&I.push(B.conversions.electron_emitted);for(let N of n.lhs)N.p==="electron"&&I.push(B.conversions.electron_captured);return[...new Set(I)].join(" ")},m=()=>{if(d==="free")return B.elements.worked_free_neutron;if(d==="neutrons")return Le(B.elements.worked_neutrons,{nuclide:Cs(u),a:r.A,z:r.Z,answer:p});let I=h.reduce((G,P)=>G+P.n*P.z,0),N=n.rhs.reduce((G,P,z)=>G+(z===a.index||!("s"in P)?0:P.n*P.Z),0);return Le(B.elements.worked_protons,{left:I,others:N,conversion:A(),answer:p,name:Fn(r.s)})},_=()=>{let I=l(n.rhs);return`<div class="counts"><div class="count-head">${B.elements.after}</div>
      <div class="count-row"><span class="lbl">Protons</span><span>${c(I,"z")} protons</span></div>
      <div class="count-row"><span class="lbl">Neutrons</span><span>${c(I,"nn")} neutrons</span></div></div>${Rr(n,null)}`},C=I=>{t.done=!0,t.revealed=I,M.value=String(p),M.readOnly=!0,g.disabled=!0;let N=d==="free"?B.elements.right_free_neutron:d==="neutrons"?Le(B.elements.right_neutrons,{a:r.A,z:r.Z,answer:p}):Le(B.elements.right_protons,{answer:p,name:Fn(r.s)});w.innerHTML=I?`<b class="no">${B.tries.revealed}</b>`:`<b class="ok">${N}</b>`,S.innerHTML=`${I?`<p class="live">${m()}</p>`:""}${_()}`,x.textContent="",s(t)},R=()=>{if(t.done)return;let I=M.value.trim();if(!I){w.textContent=B.tries.empty;return}if(!/^\d+$/.test(I)){w.textContent=B.tries.whole_number;return}if(parseInt(I,10)===p)return C(!1);t.tries++;let G=d==="neutrons"?B.elements.hint_neutrons:Le(B.elements.hint_protons,{conversion:A()});if(w.textContent=`${B.tries.try_again} ${d==="free"?"":G}`.trim(),t.tries>=Cr)return C(!0);x.textContent=Xl(t),s(t),M.select()};return g.addEventListener("click",R),M.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),R())}),x.textContent=Xl(t),t.done&&C(t.revealed),e}function Ou({prompt:n,options:e,why:t,wrong:s},i,a){let r=sn("div","item-body"),o=`q-${Math.random().toString(36).slice(2,8)}`;r.innerHTML=`<p class="prompt" id="${o}">${n}</p>`;let l=sn("div","options");l.setAttribute("role","group"),l.setAttribute("aria-labelledby",o);let c=Fu(),h=sn("p","tries muted small");i.order=i.order||e.map((p,v)=>v).sort(()=>Math.random()-.5);let d=i.order.map(p=>{let v=e[p],y=sn("button","opt",v.html);return y.type="button",y.setAttribute("aria-pressed","false"),y._right=!!v.right,y.addEventListener("click",()=>{if(!i.done){if(v.right)return u(!1,y);if(i.tries++,y.disabled=!0,y.dataset.state="wrong",y.setAttribute("aria-pressed","true"),i.wrongs=[...i.wrongs||[],p],c.innerHTML=`<b class="no">${typeof s=="function"?s(v):s}</b> ${B.tries.try_again}`,i.tries>=Cr)return u(!0);h.textContent=Le(B.tries.tries_left,{n:i.tries}),a(i)}}),l.appendChild(y),{btn:y,o:v,i:p}});function u(p,v){i.done=!0,i.revealed=p;for(let y of d)y.btn.disabled=!0,y.o.right&&(y.btn.dataset.state="right",y.btn.setAttribute("aria-pressed",v?"true":"false"));c.innerHTML=`${p?`<b class="no">${B.tries.revealed}</b>`:`<b class="ok">${B.tries.right}</b>`} ${t}`,h.textContent="",a(i)}if(r.append(l,c,h),i.wrongs)for(let p of d)i.wrongs.includes(p.i)&&(p.btn.disabled=!0,p.btn.dataset.state="wrong");return i.done?u(i.revealed,null):i.tries&&(h.textContent=Le(B.tries.tries_left,{n:i.tries})),r}var lx=n=>n.sources.filter((e,t)=>t===0||!n.shares||(n.shares[e]||0)>=(ft._about.letter_share||0)),ma={bigbang:{letter:"B",color:"#74a3e8",pattern:"none"},cosmicray:{letter:"R",color:"#c9a227",pattern:"dots"},lowmass:{letter:"L",color:"#e48d55",pattern:"diag"},massive:{letter:"M",color:"#e8879d",pattern:"cross"},whitedwarf:{letter:"W",color:"#8fc9e8",pattern:"vert"},merger:{letter:"N",color:"#b19ae6",pattern:"rdiag"},none:{letter:"X",color:"#9ea7ae",pattern:"horiz"}};function $p(n){return n===1?[1,1]:n===2?[1,18]:n<=10?[2,n<=4?n-2:n+8]:n<=18?[3,n<=12?n-10:n]:n<=36?[4,n-18]:n<=54?[5,n-36]:n<=86?n>=57&&n<=71?[9,n-54]:[6,n<57?n-54:n-68]:n>=89&&n<=103?[10,n-86]:[7,n<89?n-86:n-100]}function qp(n,{onSelect:e}={}){let t=os.has(ft._about.status);n.innerHTML=`
    <div class="pt-head">
      <button type="button" class="btn toggle" id="pt-origin" aria-pressed="false">Color by origin</button>
      ${t?`<span class="badge draft" id="pt-draft" title="${se(ft._about.source)}">Draft data</span>`:""}
      <span class="muted small pt-key">Number in each cell: atomic number. <span class="mk-made" aria-hidden="true"></span> made by this star \xB7 <span class="mk-rel" aria-hidden="true"></span> released when it dies</span>
    </div>
    <div class="pt-legend" id="pt-legend" hidden></div>
    <div class="pt-scroll"><div class="pt-grid" id="pt-grid" role="group" aria-label="Periodic table. Use the arrow keys to move between elements."></div></div>
    <div class="pt-card" id="pt-card"></div>`;let s=n.querySelector("#pt-grid"),i=n.querySelector("#pt-card"),a=n.querySelector("#pt-legend"),r=n.querySelector("#pt-origin"),o=new Map;for(let M of Si){let[A,m]=$p(M.Z),_=document.createElement("button");_.type="button",_.className="pt-el",_.dataset.z=M.Z,_.style.gridRow=String(A),_.style.gridColumn=String(m);let C=Mi[M.Z].sources[0];_.dataset.origin=C,_.innerHTML=`<span class="z">${M.Z}</span><span class="sym">${M.symbol}</span><span class="code" aria-hidden="true">${lx(Mi[M.Z]).map(R=>ma[R].letter).join("")}</span>`,_.tabIndex=M.Z===1?0:-1,_.addEventListener("click",()=>S(M.Z,!0)),s.appendChild(_),o.set(M.Z,_)}for(let[M,A]of[[6,"57\u201371"],[7,"89\u2013103"]]){let m=document.createElement("span");m.className="pt-gap",m.style.gridRow=String(M),m.style.gridColumn="3",m.textContent=A,m.setAttribute("aria-hidden","true"),s.appendChild(m)}a.innerHTML=Object.entries(ft.categories).map(([M,A])=>`<span class="lg"><i class="sw" data-origin="${M}" aria-hidden="true"></i><b>${ma[M].letter}</b> ${se(A)}</span>`).join("")+`<span class="muted small">Letters in a cell: each source with at least ${Math.round((ft._about.letter_share||0)*100)}% of the element, largest first. Fill: main source.${ft._about.status==="sourced"?" Shares measured from the chart; see About.":""}${t?" Draft data: written from memory of the published chart, not yet checked.":""}</span>`;let l=new Map(Si.map(M=>[M.Z,$p(M.Z)]));function c(M,A,m,_){let C=null,R=1e9;for(let[I,[N,G]]of l){if(m&&Math.sign(N-M)!==m||_&&(N!==M||Math.sign(G-A)!==_))continue;let P=m?Math.abs(N-M)*100+Math.abs(G-A):Math.abs(G-A);P<R&&(R=P,C=I)}return C}s.addEventListener("keydown",M=>{let A=Number(M.target.dataset&&M.target.dataset.z);if(!A)return;let[m,_]=l.get(A),C=null;M.key==="ArrowRight"?C=c(m,_,0,1)||(A<118?A+1:null):M.key==="ArrowLeft"?C=c(m,_,0,-1)||(A>1?A-1:null):M.key==="ArrowDown"?C=c(m,_,1,0):M.key==="ArrowUp"?C=c(m,_,-1,0):M.key==="Home"?C=1:M.key==="End"&&(C=118),C&&(M.preventDefault(),h(C))});function h(M){for(let m of o.values())m.tabIndex=-1;let A=o.get(M);A.tabIndex=0,A.focus()}let d=new Map,u=new Set,p=new Set,v=!1,y=null;r.addEventListener("click",()=>f(!v));function f(M){v=M,r.setAttribute("aria-pressed",String(M)),n.classList.toggle("by-origin",M),a.hidden=!M}function g(M){let A=d.get(M.symbol),m=Mi[M.Z].sources.map(C=>ft.categories[C]).join("; "),_=A?Le(B.periodic.made_at,{stage:A}):u.has(M.symbol)?B.periodic.released_at_end:B.periodic.not_made;return`${M.name}, ${M.symbol}, atomic number ${M.Z}. ${_} Origin: ${m}.`}function x(){for(let M of Si){let A=o.get(M.Z);A.classList.toggle("made",d.has(M.symbol)),A.classList.toggle("released",!d.has(M.symbol)&&u.has(M.symbol)),A.setAttribute("aria-label",g(M))}y&&w(y)}function w(M){let A=Si[M-1],m=Mi[M],_=d.get(A.symbol),C=_?Le(B.periodic.made_at,{stage:_}):u.has(A.symbol)?B.periodic.released_at_end:B.periodic.not_made,R=t&&js()?` <span class="rv">${se(ft._about.status)}: ${se(ft._about.source)}</span>`:"";i.innerHTML=`<div class="pt-card-in">
      <div class="big-sym"><span class="z">${A.Z}</span>${A.symbol}</div>
      <div><h3>${se(A.name)}</h3>
      <p>Atomic number ${A.Z}: ${A.Z} ${A.Z===1?"proton":"protons"} in each nucleus.</p>
      <p>${C}${p.has(A.symbol)?" "+B.periodic.fuel_note:""}</p>
      <p>Cosmic origin, main source first${t?' <span class="badge draft">Draft data</span>':""}:</p>
      <ul class="origin-list">${m.sources.map(I=>`<li><i class="sw" data-origin="${I}" aria-hidden="true"></i><b>${ma[I].letter}</b> ${se(ft.categories[I])}${m.sources.length>1&&m.shares?` <span class="muted">(${Np(m.shares[I])})</span>`:""}</li>`).join("")}</ul>${m.note?`<p class="small muted">${se(m.note)}</p>`:""}${R}</div></div>`}function S(M,A){y=M;for(let m of o.values())m.classList.toggle("selected",Number(m.dataset.z)===M);w(M),e&&e(M,A)}return{set(M,A,m){d=M,u=A,p=m||new Set,x()},select:S,setOrigin:f,get originOn(){return v},bySymbol:M=>Vt[M]}}var Zp="http://www.w3.org/2000/svg",Xt=(n,e={},t)=>{let s=document.createElementNS(Zp,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},ls=(n,e,t,s,i={})=>{let a=Xt("text",{x:e,y:t,...i},n);return a.textContent=s,a},_t={grid:"#2A323A",axis:"#8B949C",ink:"#ECE8DF",ink2:"#A7AFB6",curve:"#E3A535",curve2:"#6FA8E8",surface:"#12161A",neg:"#E0816A"};function cx(n){let e=Math.LN2/Se.ni56_half_life.value,t=Math.LN2/Se.co56_half_life.value,s=Zt.d1.q_MeV,i=Zt.d2.q_MeV,a=Math.exp(-e*n),r=e/(t-e)*(Math.exp(-e*n)-Math.exp(-t*n));return(e*a*s+t*r*i)/(e*s)}function Bu(n){let l=Le(B.lightcurve.description,{days:"400 days"}),c=Xt("svg",{viewBox:"0 0 380 210",role:"img","aria-label":l},n),h=-3,d=0,u=f=>52+f/400*314,p=f=>14+(d-Math.log10(Math.max(f,1e-6)))/(d-h)*156;for(let f=h;f<=d;f++)Xt("line",{x1:52,x2:366,y1:p(10**f),y2:p(10**f),stroke:_t.grid},c),ls(c,46,p(10**f)+4,f===0?"1":`10${Wl(f)}`,{"text-anchor":"end","font-size":12,fill:_t.axis});for(let f=0;f<=400;f+=100)Xt("line",{x1:u(f),x2:u(f),y1:p(10**h),y2:p(10**h)+4,stroke:_t.axis},c),ls(c,u(f),188,`${f}`,{"text-anchor":"middle","font-size":12,fill:_t.axis});ls(c,418/2,204,B.lightcurve.x,{"text-anchor":"middle","font-size":12,fill:_t.ink2});let v="";for(let f=0;f<=200;f++){let g=f/200*400;v+=`${f?"L":"M"}${u(g).toFixed(1)} ${p(cx(g)).toFixed(1)}`}Xt("path",{d:v,fill:"none",stroke:_t.curve,"stroke-width":2.2},c);for(let[f,g]of[["ni56_half_life","Ni-56"],["co56_half_life","Co-56"]]){let x=Se[f].value,w=u(x);Xt("line",{x1:w,x2:w,y1:14,y2:p(10**h),stroke:_t.curve2,"stroke-dasharray":"3 3"},c),ls(c,w+4,26+(g==="Co-56"?14:0),`${g} half-life, ${Fe(x)} ${Se[f].unit}`,{"font-size":11,fill:_t.curve2})}let y=document.createElement("p");return y.className="muted small",y.textContent=`${B.lightcurve.y}. ${l}`,n.appendChild(y),c}function zu(n){let e={w:372,h:200,l:36,r:14,t:16,b:40,xMax:200},t=Math.log10(e.xMax),s=f=>f<=1?0:Math.sqrt(1-1/f),i=f=>e.l+Math.log10(Math.max(1,Math.min(e.xMax,f)))/t*(e.w-e.l-e.r),a=f=>e.t+(1-f)*(e.h-e.t-e.b),r=f=>Math.pow(10,Math.min(1,Math.max(0,(f-e.l)/(e.w-e.l-e.r)))*t),o=Xt("svg",{viewBox:`0 0 ${e.w} ${e.h}`,role:"slider",tabindex:"0","aria-label":`${B.clockplot.description} Use the left and right arrow keys to read values.`,"aria-valuemin":1,"aria-valuemax":e.xMax,"aria-orientation":"horizontal"},n);for(let f of[0,.5,1])Xt("line",{x1:e.l,x2:e.w-e.r,y1:a(f),y2:a(f),stroke:_t.grid},o),ls(o,e.l-8,a(f)+4,f===.5?"0.5":String(f),{"text-anchor":"end","font-size":12,fill:_t.axis});for(let f of[1,2,5,10,20,50,100,200])Xt("line",{x1:i(f),x2:i(f),y1:a(0),y2:a(0)+4,stroke:_t.axis},o),ls(o,i(f),e.h-e.b+18,String(f),{"text-anchor":"middle","font-size":12,fill:_t.axis});ls(o,(e.l+e.w-e.r)/2,e.h-6,B.clockplot.x,{"text-anchor":"middle","font-size":12,fill:_t.ink2});let l="";for(let f=0;f<=140;f++){let g=f/140,x=Math.pow(10,t*g*g);l+=`${f?"L":"M"}${i(x).toFixed(2)} ${a(s(x)).toFixed(2)}`}Xt("path",{d:l,fill:"none",stroke:_t.curve,"stroke-width":2,"stroke-linejoin":"round"},o);let c=Xt("g",{visibility:"hidden"},o),h=Xt("line",{y1:e.t,y2:a(0),stroke:"#5B6672"},c),d=Xt("circle",{r:4,fill:_t.ink,stroke:_t.surface,"stroke-width":2},c),u=document.createElement("p");u.className="live",u.textContent=`${B.clockplot.y}: move over the plot, or focus it and use the arrow keys.`,n.appendChild(u);let p=10;function v(f){p=Math.min(e.xMax,Math.max(1,f));let g=s(p),x=i(p);c.setAttribute("visibility","visible"),h.setAttribute("x1",x),h.setAttribute("x2",x),d.setAttribute("cx",x),d.setAttribute("cy",a(g)),u.textContent=`At ${Fe(p,3)} horizon radii: a clock runs at ${g.toFixed(3)} seconds per second of a distant clock (\u221A(1 \u2212 1/${Fe(p,3)}) = ${g.toFixed(3)}).`,o.setAttribute("aria-valuenow",Fe(p,3)),o.setAttribute("aria-valuetext",`${Fe(p,3)} horizon radii: a clock runs at ${g.toFixed(3)} seconds per second of a distant clock`)}let y=f=>{let g=o.getBoundingClientRect();return r((f.clientX-g.left)/g.width*e.w)};return o.addEventListener("pointermove",f=>v(y(f))),o.addEventListener("focus",()=>v(p)),o.addEventListener("keydown",f=>{let g=f.shiftKey?.1:.02;f.key==="ArrowLeft"&&(v(Math.pow(10,Math.log10(p)-g)),f.preventDefault()),f.key==="ArrowRight"&&(v(Math.pow(10,Math.log10(p)+g)),f.preventDefault())}),o}function Xp(n,e){let t=[];for(let S of e.stages)for(let M of S.reactions)Zt[M].kind!=="net"&&t.push({st:S,r:Zt[M]});let s=380,i=220,a=44,r=8,o=12,l=46,c=Math.max(...t.map(S=>S.r.q_MeV)),h=Math.min(0,...t.map(S=>S.r.q_MeV)),d=Math.ceil(c/2)*2,u=Math.floor(h/2)*2,p=S=>o+(d-S)/(d-u)*(i-o-l),v=(s-a-r)/t.length,y=t.filter(S=>S.r.q_MeV<0).map(S=>S.r.id).join(", "),f=`Bar chart of ${t.length} reaction energies in MeV, by stage. Most are positive (energy released); ${y?`these absorb energy: ${y}`:"none absorb energy"}.`,g=Xt("svg",{viewBox:`0 0 ${s} ${i}`,role:"img","aria-label":f},n);for(let S=u;S<=d;S+=2)Xt("line",{x1:a,x2:s-r,y1:p(S),y2:p(S),stroke:S===0?_t.axis:_t.grid},g),ls(g,a-6,p(S)+4,`${qt(S)}`,{"text-anchor":"end","font-size":11,fill:_t.axis});ls(g,10,o+(i-o-l)/2,"MeV",{"font-size":11,fill:_t.ink2,transform:`rotate(-90 10 ${o+(i-o-l)/2})`,"text-anchor":"middle"});let x=null;t.forEach((S,M)=>{let A=S.r.q_MeV,m=a+M*v;Xt("rect",{x:m+1,width:Math.max(1,v-2),y:Math.min(p(A),p(0)),height:Math.abs(p(A)-p(0)),fill:A<0?_t.neg:_t.curve},g).appendChild(Object.assign(document.createElementNS(Zp,"title"),{textContent:`${S.r.id}: ${Fe(A,4)} MeV`})),S.st!==x&&(x=S.st,Xt("line",{x1:m,x2:m,y1:p(u),y2:i-l+6,stroke:_t.grid},g),ls(g,m+2,i-l+18,B.stages[S.st.id].short,{"font-size":10.5,fill:_t.ink2}))});let w=document.createElement("p");return w.className="muted small",w.textContent=f,n.appendChild(w),g}var cs=n=>document.getElementById(n),ux=n=>n.map(e=>Fn(e)),Yp=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`;function Jp(n,e){let t=new Map;n.beats.forEach((a,r)=>{if(!(a.kind!=="stage"||r>e))for(let o of a.stage.products)t.has(o)||t.set(o,B.stages[a.stage.id].name.toLowerCase())});let s=n.beats.findIndex(a=>a.kind==="nebula"||a.kind==="supernova"),i=new Set;if(e>=s)for(let a of ft.elements)a.sources.includes(n.star.origin_category)&&!t.has(a.symbol)&&i.add(a.symbol);return{made:t,released:i,fuel:new Set([n.star.stages[0].fuel])}}function Kp({mode:n,onGoto:e,onChange:t,reachedEnd:s=()=>!1}){let i=document.querySelector(".panel"),a=["star","eq","table","hr"].concat(n==="genchem"?["energy","light"]:[]);for(let D of["energy","light"]){let k=cs("tab-"+D);k&&(k.hidden=!a.includes(D))}let r="star",o=!1;function l(D,k=!1){r=D;for(let Z of a){let $=Z===D,ee=cs("tab-"+Z);ee.setAttribute("aria-selected",$?"true":"false"),ee.tabIndex=$?0:-1,cs("panel-"+Z).hidden=!$,$&&k&&ee.focus()}}a.forEach((D,k)=>{let Z=cs("tab-"+D);Z.addEventListener("click",()=>{o=!0,l(D)}),Z.addEventListener("keydown",$=>{$.key==="ArrowRight"&&(o=!0,l(a[(k+1)%a.length],!0),$.preventDefault()),$.key==="ArrowLeft"&&(o=!0,l(a[(k+a.length-1)%a.length],!0),$.preventDefault())})}),l("star");let c=qp(cs("panel-table")),h=null,d=null,u=null,p=-1,v=null,y=()=>h.state,f=D=>{let k=h.state.get(D.key);return k||(k={tries:0,done:!1,revealed:!1},h.state.set(D.key,k)),k},g=cs("eq-now"),x=cs("eq-list");function w(D){let k=D.beat,Z=k.items.indexOf(D)+1,$=k.items.length,ee=`${k.name} \xB7 ${Z} of ${$}`;return D.kind==="reaction"?{where:ee,title:Zt[D.id].label}:D.kind==="card"?{where:ee,title:D.id==="summary"?B.endings.summary.name:B.cards[D.id].title}:D.kind==="halflife"?{where:ee,title:"Half-life"}:{where:ee,title:"Where it came from"}}function S(D,k){u=D;let Z=f(D),$=document.createElement("div");$.className="card"+(k?" focus":""),$.dataset.key=D.key;let{where:ee,title:ve}=w(D);$.innerHTML=`<div class="card-where muted small">${se(ee)}</div><h3 class="card-label">${se(ve)}</h3>`;let H=document.createElement("div");H.className="after-actions";let ae=()=>{if(H.replaceChildren(),!D.needs||!Z.done||!s()||D.beat===h.beats[h.beats.length-1])return;let fe=m().filter(Ee=>Ee.needs&&Ee!==D&&!(h.state.get(Ee.key)||{}).done),He=fe[0]||h.beats[h.beats.length-1].items[0],lt=document.createElement("button");lt.type="button",lt.className="btn small-btn",lt.textContent=fe.length?`Next open item (${fe.length} left): ${w(He).where}: ${w(He).title}`:"All done: back to the summary",lt.addEventListener("click",()=>{e&&e(He)}),H.appendChild(lt)},me=()=>{A(),ae(),t&&t(D,Z)},ge;D.kind==="reaction"?ge=Wp(D,n,Z,me):D.kind==="card"?ge=_(D,Z,me):D.kind==="halflife"?ge=R(D,Z,me):ge=I(D,Z,me),$.appendChild(ge),$.appendChild(H),ae(),g.replaceChildren($),A()}function M(D){if(!D){u&&u.beat!==d.current&&(u=null,g.innerHTML=`<p class="muted">${se(B.cards.no_item)}</p>`);return}if(D===u){let Z=g.firstElementChild;Z&&Z.classList.toggle("focus",!0);return}let k=g.firstElementChild;if(k&&u&&k.contains(document.activeElement)&&!f(u).done){v=D;return}v=null,S(D,!0),o||l("eq")}document.addEventListener("focusout",()=>setTimeout(()=>{if(v&&!g.contains(document.activeElement)){let D=v;v=null,S(D,D===d.item)}},0));function A(){if(!h)return;let D=[];for(let k of h.beats){if(!k.items.length)continue;let Z=k.items.map($=>{let ee=h.state.get($.key),ve=ee&&ee.done,H=$.needs?ve?ee.revealed?"shown":"done":"to do":ve?"read":"not yet",{title:ae}=w($);return`<li><button type="button" class="itembtn${$===u?" current":""}" data-key="${$.key}"><span class="st st-${H.replace(" ","")}">${H}<span class="sr-only">:</span></span>${se(ae)}</button></li>`}).join("");D.push(`<li class="grp"><span class="grp-name">${se(k.name)}</span><ul>${Z}</ul></li>`)}x.innerHTML=`<ul class="itemlist">${D.join("")}</ul>`}x.addEventListener("click",D=>{let k=D.target.closest(".itembtn");if(!k)return;let Z=m().find($=>$.key===k.dataset.key);Z&&e&&e(Z)});let m=()=>h.beats.flatMap(D=>D.items);function _(D,k,Z){let $=document.createElement("div");$.className="item-body";let ee=B.cards[D.id],ve=h.star;if(D.id==="summary")$.innerHTML=N(),G($);else{if($.innerHTML=`<p>${Le(ee.text,{},{html:!0})}</p>`,D.id==="pressure"&&$.insertAdjacentHTML("beforeend",`<div class="formula">${_n("ideal_gas")}</div><p class="note">${Le(ee.after,{},{html:!0})}</p>`),D.id==="pauli"&&$.insertAdjacentHTML("beforeend",`<p class="note">${Le(ee.after,{},{html:!0})}</p><p class="live">Limit: ${ut(Se.chandrasekhar_limit)}. This white dwarf: ${ut(ve.ending.remnant_mass)}.</p>`),D.id==="iron_limit"&&n==="genchem"){let H=document.createElement("div");H.className="chart",H.innerHTML=`<h4 class="card-label">${se(B.cards.iron_chart.title)}</h4><p class="note">${se(B.cards.iron_chart.text)}</p>`,Xp(H,ve),$.appendChild(H)}if(D.id==="lightcurve"){let H=document.createElement("div");H.className="chart",Bu(H),$.appendChild(H)}if(D.id==="horizon"&&$.insertAdjacentHTML("beforeend",C()),D.id==="neutronstar"&&$.insertAdjacentHTML("beforeend",`<p class="live">Mass: ${ut(ve.ending.remnant_mass)}. Radius: about ${ut(Se.neutron_star_radius)}.</p>`),D.id==="clock"){$.insertAdjacentHTML("beforeend",`<div class="formula">${_n("clock")}</div>`);let H=document.createElement("div");H.className="chart plot",zu(H),$.appendChild(H)}}return(!k.done||D.id==="summary")&&(k.done=!0,setTimeout(Z,0)),$}function C(){let D=h.star,k=D.ending.remnant_mass,Z=Qs(D),$=Se.gravitational_constant,ee=Se.speed_of_light,ve=Se.solar_mass;return`<div class="formula">${_n("horizon")}</div>
      <p class="live">M = ${ut(k)} \xD7 ${At(ve.value,6)} kg = ${At(k.value*ve.value,4)} kg<br>
      r<sub>s</sub> = 2 \xD7 ${At($.value,5)} m<sup>3</sup> kg<sup>\u22121</sup> s<sup>\u22122</sup> \xD7 ${At(k.value*ve.value,4)} kg \xF7 (${Fe(ee.value,9)} m/s)<sup>2</sup> = ${Fe(Z*1e3,4)} m = ${Fe(Z,3)} km</p>
      <p class="note">Check: ${ut(Se.horizon_radius_per_solar_mass)} \xD7 ${Fe(k.value)} = ${Fe(Se.horizon_radius_per_solar_mass.value*k.value,3)} km.</p>`}function R(D,k,Z){let $=Bp(D.id),ee=$.options.map(H=>({html:se(H.text),right:H.right})),ve=Ou({prompt:se($.prompt),options:ee,why:$.why,wrong:"Not quite."},k,Z);return ve.insertAdjacentHTML("afterbegin",`<div class="formula">${_n("halflife")}</div>`),ve}function I(D,k,Z){let $=zp(D.id),ee=$.options.map(ae=>({html:`<i class="sw" data-origin="${ae.key}" aria-hidden="true"></i><b>${ma[ae.key].letter}</b> ${se(ae.name)}`,right:ae.right})),ve=os.has(ft._about.status)?' <span class="badge draft">Draft data</span>':"";return Ou({prompt:se($.prompt)+ve,options:ee,why:$.right,wrong:$.wrong},k,Z)}function N(){let{made:D,released:k}=Jp(h,h.beats.length),Z=[...D.keys()],$=[...k],ee=new Map;for(let ge of ft.elements){if(D.has(ge.symbol)||k.has(ge.symbol)||ge.sources.length===1&&ge.sources[0]==="none")continue;let fe=ge.sources[0];ee.has(fe)||ee.set(fe,[]),ee.get(fe).push(ge.symbol)}let ve=ge=>`<span class="chip-el" title="${se(Vt[ge].name)}">${ge}</span>`,H=os.has(ft._about.status)?' <span class="badge draft">Draft data</span>':"",ae=m().filter(ge=>ge.needs&&!(h.state.get(ge.key)||{}).done),me=ae.length?`<div class="open"><p><b>${ae.length} ${ae.length===1?"item is":"items are"} still open.</b> Finish ${ae.length===1?"it":"them"} to complete this star:</p><ul>${ae.slice(0,5).map(ge=>`<li><button type="button" class="btn small-btn" data-goto="${ge.key}">${se(w(ge).where)}: ${se(w(ge).title)}</button></li>`).join("")}</ul>${ae.length>5?`<p class="small muted">and ${ae.length-5} more, listed under \u201CEverything in this run\u201D.</p>`:""}</div>`:"";return`<p>${se(B.summary.made)}</p><p class="chips">${Z.map(ve).join("")}</p>
      <p class="muted small">${se(Yp(ux(Z)))}.</p>
      <p>${Le(B.summary.released,{category:se(ft.categories[h.star.origin_category])})}${H}</p><p class="chips">${$.map(ve).join("")}</p>
      <p>${se(B.summary.cannot)}${H}</p>
      ${[...ee.entries()].map(([ge,fe])=>`<div class="grp-cannot"><span class="lg"><i class="sw" data-origin="${ge}" aria-hidden="true"></i><b>${ma[ge].letter}</b> ${se(ft.categories[ge])}</span><p class="chips">${fe.map(ve).join("")}</p></div>`).join("")}
      <p class="muted small">${se(B.summary.none_category)}</p>
      ${me}<div id="finish-note"></div>`}function G(D){D.addEventListener("click",k=>{let Z=k.target.closest("[data-goto]");if(!Z)return;let $=m().find(ee=>ee.key===Z.dataset.goto);$&&e&&e($)})}function P(D){let k=h.star,Z=cs("star-info"),$=`${se(k.label)}: ${se(k.like)}`;if(D.kind==="stage"){let ee=D.stage,ve=Vt[ee.fuel],H=Se.keV_to_K.value,ae=ee.core_temperature.value/H,me=ee.radius.value*Se.solar_radius.value;Z.innerHTML=`<div class="card focus-able" data-focus="stage">
        <div class="card-where muted small">${$}</div>
        <h3 class="card-label">${se(D.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Fuel</span><span class="num">${se(ve.name)} (${ve.symbol})</span></div>
          <div class="row"><span class="name">Products</span><span class="num">${se(Yp(ee.products.map(ge=>Vt[ge].name)))}</span></div>
          <div class="row"><span class="name">Core temperature</span><span class="num">${ut(ee.core_temperature)}</span></div>
          <div class="row"><span class="name">Time spent in this stage</span><span class="num">${ut(ee.duration)}</span></div>
          <div class="row"><span class="name">Radius of the star</span><span class="num">${ut(ee.radius)}</span></div>
          <div class="row"><span class="name">Surface temperature</span><span class="num">${ut(ee.surface_temperature)}</span></div>
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        <p class="live">Radius: ${Fe(ee.radius.value)} \xD7 ${ut(Se.solar_radius)} = ${Fe(me,4)} km</p>
        ${n==="genchem"?`<p class="live">Core temperature as an energy: ${Fe(ee.core_temperature.value,3)} K \xF7 ${ut(Se.keV_to_K)} = ${Fe(ae,3)} keV</p>`:""}
        <p class="note">${se(ee.remark||B.stages[ee.id].remark)}${ee.note?" "+se(ee.note):""}</p>
      </div>`}else{let ee=k.ending,ve="";if(["whitedwarf","beyond","summary","nebula"].includes(D.kind)&&ee.remnant==="white dwarf"&&(ve=`<div class="row"><span class="name">Radius</span><span class="num">${ut(wi(k))}</span></div><div class="row"><span class="name">Earth's radius, for size</span><span class="num">${ut(Se.earth_radius)}</span></div>`),ee.remnant==="neutron star"&&["neutronstar","beyond","summary"].includes(D.kind)&&(ve=`<div class="row"><span class="name">Radius</span><span class="num">${ut(Se.neutron_star_radius)}</span></div>`),ee.remnant==="black hole"&&["blackhole","beyond","summary"].includes(D.kind)&&(ve=`<div class="row"><span class="name">Horizon radius</span><span class="num">${Fe(Qs(k),3)} km</span></div>`),Z.innerHTML=`<div class="card">
        <div class="card-where muted small">${$}</div>
        <h3 class="card-label">${se(D.name)}</h3>
        <div class="rows">
          <div class="row"><span class="name">Ending</span><span class="num">${se(Cs(ee.event))}, leaving a ${se(ee.remnant)}${os.has(ee.status)&&js()?` <span class="rv">${ee.status}: ${se(ee.source)}</span>`:""}</span></div>
          <div class="row"><span class="name">Mass of the remnant</span><span class="num">${ut(ee.remnant_mass)}</span></div>
          ${ve}
          <div class="row"><span class="name">Scale of the view</span><span class="num" id="scale-text">\u2026</span></div>
        </div>
        ${ee.remnant==="black hole"&&["blackhole","beyond","summary"].includes(D.kind)?C():""}
      </div>`,ee.remnant!=="white dwarf"&&["supernova","neutronstar","blackhole","beyond","summary"].includes(D.kind)){let H=document.createElement("div");H.className="card",H.innerHTML=`<h3 class="card-label">${se(B.cards.lightcurve.title)}</h3><p class="note">${Le(B.cards.lightcurve.text,{},{html:!0})}</p>`;let ae=document.createElement("div");ae.className="chart",Bu(ae),H.appendChild(ae),Z.appendChild(H)}if(n==="genchem"&&ee.remnant==="black hole"&&["blackhole","beyond","summary"].includes(D.kind)){let H=document.createElement("div");H.className="card",H.innerHTML=`<h3 class="card-label">${se(B.cards.clock.title)}</h3><p class="note">${se(B.cards.clock.text)}</p><div class="formula">${_n("clock")}</div>`;let ae=document.createElement("div");ae.className="chart plot",zu(ae),H.appendChild(ae),Z.appendChild(H)}}cs("scale-text").textContent=z}let z="\u2026";function J(D){if(D===z)return;z=D;let k=cs("scale-text");k&&(k.textContent=D)}function X(){let D=d.beat,{made:k,released:Z,fuel:$}=Jp(h,D);c.set(k,Z,$)}return{periodic:c,showTab:l,setScale:J,setRun(D,k){h=D,d=k,u=null,p=-1,v=null,h.state||(h.state=new Map),g.innerHTML="",A()},update(){d.beat!==p&&(p=d.beat,o=!1,P(d.current),X()),M(d.item)},beatChanged(){o=!1},currentDone(){let D=d.item;return!D||!D.needs||f(D).done},focusAnswer(){l("eq");let D=g.querySelector("input:not([readonly]), .opt:not([disabled])");D&&D.focus()},showItem(D){S(D,D===d.item),l("eq")},allDone(){return m().every(D=>!D.needs||f(D).done)},refreshSummary(){u&&u.kind==="card"&&u.id==="summary"&&S(u,!0)},get tab(){return r}}}var hx=.1;function jp(n,{onPick:e}){let t=null,s=[],i=[];function a(c){t=c;let d=t.beats.filter(y=>y.kind==="stage").map(y=>Math.log10(Up(y.stage.duration)/hx));n.innerHTML=`<div class="tl-row"><div class="tl-stages" role="group" aria-label="Stages, widths on a log scale of time"></div><div class="tl-ends" role="group" aria-label="The ending"></div></div>
      <div class="tl-key muted small"><span class="tl-decade" aria-hidden="true"></span><span>Stage widths are on a log scale: the bracket is a factor of 10 in time. The ending is not on the time scale.</span></div>`;let u=n.querySelector(".tl-stages"),p=n.querySelector(".tl-ends");s=[],i=[],t.beats.forEach((y,f)=>{let g=document.createElement("button");g.type="button",g.className="tl-seg"+(y.kind==="stage"?"":" end");let x=y.kind==="stage"?Ti(y.stage.duration):"",w=y.kind==="stage"&&os.has(y.stage.duration.status)&&js()?"\u2691 ":"";g.innerHTML=`<span class="fill" aria-hidden="true"></span><span class="t">${se(y.short)}</span>${x?`<span class="d">${w}${se(x)}</span>`:""}`,g.setAttribute("aria-label",`${y.name}${x?`, ${x}`:""}`),g.addEventListener("click",()=>e(f)),y.kind==="stage"?(g.style.flexGrow=String(d[y.stageIndex]),u.appendChild(g)):p.appendChild(g),s.push(g),i.push(g.querySelector(".fill"))});let v=()=>{let y=u.firstElementChild,f=n.querySelector(".tl-decade");f&&y&&y.clientWidth&&(f.style.width=`${Math.max(6,y.getBoundingClientRect().width/d[0])}px`)};requestAnimationFrame(v),n._ro||(n._ro=new ResizeObserver(()=>n._sizeKey&&n._sizeKey()),n._ro.observe(n)),n._sizeKey=v}let r=-1,o=-1;function l(c,h){c!==r&&(s.forEach((u,p)=>{u.classList.toggle("done",p<c),u.classList.toggle("current",p===c),p===c?u.setAttribute("aria-current","step"):u.removeAttribute("aria-current"),i[p].style.transform=`scaleX(${p<c?1:0})`}),r=c,o=-1);let d=Math.round(h*200)/200;d!==o&&(o=d,i[c].style.transform=`scaleX(${d})`)}return{build:a,update:l}}function Qp(n,e,t){let s=n.sampleRate,i=s*4,a=n.createBuffer(1,i,s),r=a.getChannelData(0),o=()=>(t=t*16807%2147483647)/2147483647*2-1,l=0,c=0;for(let d=0;d<i;d++){let u=o();e==="brown"?(l=(l+.02*u)/1.02,r[d]=l):r[d]=u,c=Math.max(c,Math.abs(r[d]))}for(let d=0;d<i;d++)r[d]/=c;let h=Math.round(s*.05);for(let d=0;d<h;d++){let u=d/h;r[d]=r[d]*u+r[i-h+d]*(1-u)}return a}var dx={hydrogen:55,helium:61.7,carbon:69.3,neon:77.8,oxygen:87.3,silicon:98,collapse:98,nebula:49,whitedwarf:220,supernova:41.2,neutronstar:196,blackhole:32.7,beyond:110,summary:110};function ef(){let n=null,e=null,t=null,s=null,i=null,a={},r="",o=-1,l={on:!1,ready:!1,async enable(){let u=window.AudioContext||window.webkitAudioContext;return u?(n||d(new u),n.state==="suspended"&&await n.resume().catch(()=>{}),l.ready=n.state==="running",l.ready):!1},update(u,p,v,y){if(!n)return;let f=n.currentTime,g=u==="stage"?y:u,x=(m,_,C=.3)=>m.setTargetAtTime(_,f,C);x(e.gain,l.on?.9:0,.1);let w=dx[g]||55;x(a.humA.frequency,w,.8),x(a.humB.frequency,w*1.5*1.003,.8);let S=["hydrogen","helium","carbon","neon","oxygen","silicon"].indexOf(g);x(a.trem.frequency,S>=0?.25+.35*S:.2,1),x(a.humFilter.frequency,S>=0?220+80*S:260,1);let M=v?1:.55,A=u==="stage"||u==="collapse";x(a.hum.gain,(A?.32:u==="blackhole"?.4:u==="neutronstar"||u==="whitedwarf"?.08:u==="nebula"?.18:.12)*M),x(a.rumble.gain,(A?.22:u==="blackhole"?.3:.05)*M*(u==="collapse"?1+2*Math.max(0,p-.45):1)),x(a.wind.gain,u==="nebula"?.2*Math.sin(Math.PI*Math.min(1,p))*M:u==="supernova"?.25*(1-p)*M:0,.5),u==="collapse"&&p>.5&&x(a.humA.frequency,w*(1-.6*Math.min(1,(p-.5)/.3)),.2),u==="supernova"&&p<.05&&r!=="supernova"&&l.on&&h(),u!==r&&(r=u)},beat(){},hold(){c([660,990],.09,.5,"sine")},right(){c([660],.1,.16,"sine"),setTimeout(()=>c([880],.1,.25,"sine"),110)},wrong(){c([196],.12,.22,"triangle")},reveal(){c([523],.1,.4,"sine")}};function c(u,p,v,y){if(!n||!l.on||n.state!=="running")return;let f=n.currentTime;for(let g of u){let x=n.createOscillator(),w=n.createGain();x.type=y,x.frequency.value=g,w.gain.setValueAtTime(0,f),w.gain.linearRampToValueAtTime(p,f+.01),w.gain.exponentialRampToValueAtTime(1e-4,f+v),x.connect(w),w.connect(t),x.start(f),x.stop(f+v+.05)}}function h(){if(!n||n.state!=="running")return;let u=n.currentTime;if(u-o<2)return;o=u;let p=n.createBufferSource();p.buffer=i;let v=n.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(900,u),v.frequency.exponentialRampToValueAtTime(60,u+3.5);let y=n.createGain();y.gain.setValueAtTime(0,u),y.gain.linearRampToValueAtTime(.9,u+.04),y.gain.exponentialRampToValueAtTime(.001,u+4),p.connect(v),v.connect(y),y.connect(e),p.start(u),p.stop(u+4.2)}function d(u){n=u;let p=n.createDynamicsCompressor();p.threshold.value=-16,p.ratio.value=4,p.connect(n.destination),e=n.createGain(),e.gain.value=0,e.connect(p),t=n.createGain(),t.gain.value=1,t.connect(e),s=Qp(n,"white",777),i=Qp(n,"brown",4242);let v=(m,_=1)=>{let C=n.createBufferSource();return C.buffer=m,C.loop=!0,C.playbackRate.value=_,C.start(),C},y=(m,_,C=.7)=>{let R=n.createBiquadFilter();return R.type=m,R.frequency.value=_,R.Q.value=C,R},f=(m=0)=>{let _=n.createGain();return _.gain.value=m,_},g=(...m)=>{for(let _=0;_<m.length-1;_++)m[_].connect(m[_+1]);return m[m.length-1]};a.humA=n.createOscillator(),a.humA.type="triangle",a.humA.frequency.value=55,a.humB=n.createOscillator(),a.humB.type="sine",a.humB.frequency.value=82.5,a.humFilter=y("lowpass",240);let x=f(.75);a.trem=n.createOscillator(),a.trem.frequency.value=.25;let w=f(.25);a.trem.connect(w),w.connect(x.gain),a.trem.start(),a.hum=f(),a.humA.connect(a.humFilter),a.humB.connect(a.humFilter),g(a.humFilter,x,a.hum,e),a.humA.start(),a.humB.start(),a.rumble=f(),g(v(i,.7),y("lowpass",120),a.rumble,e);let S=y("bandpass",500,.8),M=n.createOscillator();M.frequency.value=.11;let A=f(180);M.connect(A),A.connect(S.frequency),M.start(),a.wind=f(),g(v(s,.95),S,a.wind,e)}return l}var px="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Hu(n){n=(n||"").trim().toLowerCase().replace(/ /g,"");let e=n.indexOf("@");return e>=0?n.slice(0,e):n}function fx(n){let e=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),t=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),s=n.length,i=s+9+63>>6<<6,a=new Uint8Array(i);a.set(n),a[s]=128;let r=s*8,o=new DataView(a.buffer);o.setUint32(i-4,r>>>0),o.setUint32(i-8,Math.floor(r/4294967296));let l=new Uint32Array(64),c=(d,u)=>d>>>u|d<<32-u;for(let d=0;d<i;d+=64){for(let S=0;S<16;S++)l[S]=o.getUint32(d+S*4);for(let S=16;S<64;S++){let M=c(l[S-15],7)^c(l[S-15],18)^l[S-15]>>>3,A=c(l[S-2],17)^c(l[S-2],19)^l[S-2]>>>10;l[S]=l[S-16]+M+l[S-7]+A>>>0}let[u,p,v,y,f,g,x,w]=t;for(let S=0;S<64;S++){let M=w+(c(f,6)^c(f,11)^c(f,25))+(f&g^~f&x)+e[S]+l[S]>>>0,A=(c(u,2)^c(u,13)^c(u,22))+(u&p^u&v^p&v)>>>0;w=x,x=g,g=f,f=y+M>>>0,y=v,v=p,p=u,u=M+A>>>0}t[0]=t[0]+u>>>0,t[1]=t[1]+p>>>0,t[2]=t[2]+v>>>0,t[3]=t[3]+y>>>0,t[4]=t[4]+f>>>0,t[5]=t[5]+g>>>0,t[6]=t[6]+x>>>0,t[7]=t[7]+w>>>0}let h=new Uint8Array(32);for(let d=0;d<8;d++)new DataView(h.buffer).setUint32(d*4,t[d]);return h}function mx(n,e,t,s){let i=s&&s.length?"|"+s.join("|"):"",a=fx(new TextEncoder().encode(e+"|"+Hu(t)+i)),r=0n;for(let l=0;l<5;l++)r=r<<8n|BigInt(a[l]);let o="";for(let l=0;l<8;l++)o+=px[Number(r>>BigInt(35-5*l)&31n)];return`${n}-${o.slice(0,4)}-${o.slice(4)}`}var tf=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function nf(n,e,t,s,i){return mx(n,e,t,[n,Math.round(s*2),i])}var Nn=n=>document.getElementById(n);function sf({progress:n}){let e=!!Ln.features.completion_code,t=Nn("codedlg"),s=null;function i(a){if(!e)return;s=a;let r=Ln.modes[a],o=r.extra_credit_points;t.innerHTML=`<div class="dlg">
      <div class="eyebrow accent">${se(r.label)}</div>
      <h2 id="code-title">Completion code</h2>
      <p>You finished all ${Es.length} stars in this mode: ${o} ${o===1?"point":"points"} of extra credit.</p>
      <label for="code-user">Your course username (the one you sign in with, not your email):</label>
      <div class="answer-row"><input id="code-user" class="blank wide code-user" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="btn primary" id="code-go">Show my code</button></div>
      <p id="code-err" class="no" aria-live="polite"></p>
      <div id="code-out" hidden aria-live="polite">
        <p>Your code for <b id="code-name"></b>:</p>
        <p class="code-val" id="code-val"></p>
        <p class="muted" id="code-meta"></p>
        <p>Enter your course username and this code in the course assignment.</p>
      </div>
      ${Ln.features.code_registered?"":'<p class="warnbox">This tool\u2019s code is not registered in the instructor\u2019s checker yet.</p>'}
      <p class="small muted">Your username is used only to make the code on this page. It is not saved or sent anywhere.</p>
      <button type="button" class="btn" id="code-close">Close</button>
    </div>`;let l=Nn("code-user"),c=()=>{let h=l.value.trim(),d=Hu(h);if(d.length<2){Nn("code-err").textContent="Type your course username first.",Nn("code-out").hidden=!0;return}Nn("code-err").textContent="";let u=tf(new Date);Nn("code-val").textContent=nf(r.code_prefix,r.code_secret,d,o,u),Nn("code-name").textContent=d,Nn("code-meta").textContent=`${o} ${o===1?"point":"points"} \xB7 ${u}`,Nn("code-out").hidden=!1};Nn("code-go").addEventListener("click",c),l.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),c())}),Nn("code-close").addEventListener("click",()=>t.close()),t.addEventListener("close",()=>{t.innerHTML=""},{once:!0}),t.showModal?t.showModal():t.setAttribute("open",""),l.focus()}return{enabled:e,open:i,allDone:a=>Es.every(r=>n[a].includes(r.id)),note(a,r,o){let l=Nn("finish-note");if(!l)return;if(!r){l.innerHTML="";return}let c=Es.filter(p=>n[o].includes(p.id)).length,h=c===Es.length,d=a.star.optional?" This is an extra star: the completion code does not need it.":"";l.innerHTML=`<p><b class="ok">This star is finished in this mode.</b>${d} Stars finished in this mode${d?" that the code needs":""}: ${c} of ${Es.length}.</p>
        ${h&&e?'<button type="button" class="btn primary" id="btn-code">Get your completion code</button>':""}
        ${h?"":'<p class="small muted">Pick another star in the top bar to go on.</p>'}`;let u=Nn("btn-code");u&&u.addEventListener("click",()=>i(o))}}}var gx="http://www.w3.org/2000/svg",an=(n,e={},t)=>{let s=document.createElementNS(gx,n);for(let i in e)s.setAttribute(i,e[i]);return t&&t.appendChild(s),s},Ei=(n,e,t,s,i={})=>{let a=an("text",{x:e,y:t,...i},n);return a.textContent=s,a},vx=n=>"#"+n.map(e=>Math.round(255*Math.min(1,Math.max(0,e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)))).map(e=>e.toString(16).padStart(2,"0")).join("");function af({host:n,light:e}){let t=null,s=-1,i=null;function a(){let h=Zt.ppnet,d=h.lhs[0].n,u=Se.hydrogen_fusion_energy.value,p=u*Se.MeV_to_J.value*Se.avogadro.value/1e3,v=d*Se.hydrogen_molar_mass.value,y=p/v,f=Se.h2_combustion_molar.value/Se.h2_molar_mass.value,g=y/f,x=B.energy;n.innerHTML=`<p>${se(x.intro)}</p>
      <div class="card"><h3 class="card-label">${se(x.fusion_title)}</h3>
        <p class="small muted">${se(x.equation_line)}:</p>${Rr(h,null)}
        <p>${Le(x.fusion_step1,{},{html:!0})}</p>
        <p>${se(x.fusion_step2)}</p>
        <div class="formula">${_n("molar")}</div>
        <p class="live">${Fe(u,4)} MeV \xD7 ${At(Se.MeV_to_J.value,10)} J/MeV \xD7 ${At(Se.avogadro.value,9)} /mol \xF7 1000 J/kJ<br>= ${At(p,4)} kJ per mole of helium-4</p>
        <p class="small">${se(x.data_says)} ${ut(Se.hydrogen_fusion_per_mol_he)}.</p>
        <p>${Le(x.fusion_step3,{n:d})}</p>
        <p class="live">${d} \xD7 ${ut(Se.hydrogen_molar_mass)} = ${Fe(v,6)} g of hydrogen per mole of helium-4<br>
          ${At(p,4)} kJ \xF7 ${Fe(v,6)} g = ${At(y,4)} kJ/g</p>
        <p class="small">${se(x.data_says)} ${ut(Se.hydrogen_fusion_per_g_h)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${se(x.burn_title)}</h3>
        <p>${Le(x.burn_step1,{},{html:!0})}</p>
        <p>${Le(x.burn_step2,{},{html:!0})}</p>
        <p class="live">${Fe(Se.h2_combustion_molar.value,4)} kJ/mol \xF7 ${Fe(Se.h2_molar_mass.value,6)} g/mol = ${Fe(f,4)} kJ/g</p>
        <p class="small">${se(x.data_says)} ${ut(Se.h2_combustion_per_g)}.</p>
      </div>
      <div class="card"><h3 class="card-label">${se(x.ratio_title)}</h3>
        <p>${se(x.ratio)}</p>
        <p class="live">${At(y,4)} kJ/g \xF7 ${Fe(f,4)} kJ/g = ${At(g,3)}: fusion releases about ${At(g,2)} times more energy per gram</p>
        <p class="small">${se(x.data_says)} ${ut(Se.fusion_to_combustion_ratio)}.</p>
        <p class="note">${se(x.note)}</p>
      </div>`}function r(){e.innerHTML=`<p>${se(B.light.intro)}</p>
      <div class="card" id="lt-wien"></div>
      <div class="card" id="lt-spec"></div>`,c(e.querySelector("#lt-spec"))}function o(h){let d=e.querySelector("#lt-wien"),u=h.surface_temperature,p=u.value,v=Se.wien_constant.value,y=v/p,f=y*1e9,[g,x]=Se.visible_range.value,w=Ai(p).map(S=>Math.pow(S,2.1));d.innerHTML=`<h3 class="card-label">${se(B.stages[h.id].name)}: color and temperature</h3>
      <div class="swatch-row"><span class="swatch" style="background:${vx(w)}" aria-hidden="true"></span>
      <p>Surface temperature: ${ut(u)}</p></div>
      <p>${se(B.light.wien)}</p>
      <div class="formula">${_n("wien")}</div>
      <p class="live">\u03BB<sub>max</sub> = ${At(v,10)} m K \xF7 ${Fe(p,5)} K = ${At(y,3)} m = ${Fe(f,3)} nm</p>
      ${f<g||f>x?`<p class="note">${Le(B.light.outside_visible,{},{html:!0})}</p>`:""}
      <div class="chart" id="lt-planck"></div>`,l(d.querySelector("#lt-planck"),p,f)}function l(h,d,u){let[M,A]=Se.visible_range.value,m=z=>14+(z-100)/2400*352,_=0,C=[];for(let z=0;z<=240;z++){let J=100+2400*z/240,X=Lu(J,d);C.push([J,X]),X>_&&(_=X)}let R=z=>14+(1-z/_)*136,I=Le(B.light.planck_description,{temp:`${Fe(d,5)} K`,from:"100 nm",to:`${Fe(2500)} nm`,peak:`${Fe(u,3)} nm`}),N=an("svg",{viewBox:"0 0 380 190",role:"img","aria-label":I},h),G=an("linearGradient",{id:"vis-grad",x1:0,x2:1,y1:0,y2:0},an("defs",{},N));for(let[z,J]of B.light.spectrum_colors)an("stop",{offset:(z-M)/(A-M),"stop-color":J},G);an("rect",{x:m(M),y:14,width:m(A)-m(M),height:136,fill:"url(#vis-grad)",opacity:.35},N),an("line",{x1:14,x2:366,y1:150,y2:150,stroke:"#8B949C"},N);for(let z of[500,1e3,1500,2e3,2500])an("line",{x1:m(z),x2:m(z),y1:150,y2:154,stroke:"#8B949C"},N),Ei(N,m(z),167,`${Fe(z)}`,{"text-anchor":"middle","font-size":11.5,fill:"#8B949C"});Ei(N,380/2,185,"Wavelength (nm)",{"text-anchor":"middle","font-size":12,fill:"#A7AFB6"}),an("path",{d:C.map(([z,J],X)=>`${X?"L":"M"}${m(z).toFixed(1)} ${R(J).toFixed(1)}`).join(""),fill:"none",stroke:"#E3A535","stroke-width":2},N),u>=100&&u<=2500?(an("line",{x1:m(u),x2:m(u),y1:14,y2:150,stroke:"#ECE8DF","stroke-dasharray":"3 3"},N),Ei(N,Math.min(276,m(u)+4),26,`peak ${Fe(u,3)} nm`,{"font-size":11.5,fill:"#ECE8DF"})):Ei(N,18,26,`peak ${Fe(u,3)} nm, left of this plot`,{"font-size":11.5,fill:"#ECE8DF"});let P=document.createElement("p");P.className="muted small",P.textContent=`${B.light.planck_title}. ${I}`,h.appendChild(P)}function c(h){let d=[...Mr.lines].sort((_,C)=>_.nm-C.nm),u=[...new Set(d.map(_=>_.element))],[p,v]=Se.visible_range.value,y=380,f=92,g=10,x=10,w=_=>g+(_-p)/(v-p)*(y-g-x);h.innerHTML=`<h3 class="card-label">${se(B.light.match_title)}</h3><p>${se(B.light.spectrum)}</p><div class="chart" id="lt-spec-svg"></div>
      <p class="small muted">${se(B.light.spectrum_note)} Source of the wavelengths: ${se(Mr._about.source)}${js()?` <span class="rv">${se(Mr._about.status)}</span>`:""}</p>
      <ol class="linelist" id="lt-lines"></ol>
      <h4 class="card-label">${se(B.light.table_title)}</h4>
      <table class="ltable"><thead><tr><th>Element</th><th>Lines (nm)</th></tr></thead><tbody>${u.slice().sort().map(_=>`<tr><td>${se(Vt[_].name)} (${_})</td><td>${Mr.lines.filter(C=>C.element===_).map(C=>`${C.nm.toFixed(1)} nm`).join(", ")}</td></tr>`).join("")}</tbody></table>`;let S=`An absorption spectrum from ${p} nm to ${v} nm with ${d.length} dark lines, numbered from short to long wavelength: ${d.map((_,C)=>`line ${C+1} at ${_.nm.toFixed(1)} nm`).join(", ")}.`,M=an("svg",{viewBox:`0 0 ${y} ${f}`,role:"img","aria-label":S},h.querySelector("#lt-spec-svg")),A=an("linearGradient",{id:"spec-grad",x1:0,x2:1,y1:0,y2:0},an("defs",{},M));for(let[_,C]of B.light.spectrum_colors)an("stop",{offset:(_-p)/(v-p),"stop-color":C},A);an("rect",{x:g,y:20,width:y-g-x,height:38,fill:"url(#spec-grad)"},M),d.forEach((_,C)=>{let R=w(_.nm);an("line",{x1:R,x2:R,y1:20,y2:58,stroke:"#000","stroke-width":1.6},M),Ei(M,R,C%2?7:16,String(C+1),{"text-anchor":"middle","font-size":10.5,fill:"#ECE8DF"})});for(let _ of[400,500,600,700])Ei(M,w(_),74,`${_}`,{"text-anchor":"middle","font-size":11,fill:"#8B949C"});Ei(M,y/2,89,"Wavelength (nm)",{"text-anchor":"middle","font-size":11.5,fill:"#A7AFB6"});let m=h.querySelector("#lt-lines");d.forEach((_,C)=>{let R=document.createElement("li"),I=`line-${C}`;R.innerHTML=`<label for="${I}">${Le(B.light.line_prompt,{n:C+1,nm:`${_.nm.toFixed(1)} nm`})}</label>
        <select id="${I}"><option value="">Choose</option>${u.map(z=>`<option value="${z}">${se(Vt[z].name)}</option>`).join("")}</select>
        <span class="feedback" aria-live="polite"></span>`;let N=R.querySelector("select"),G=R.querySelector(".feedback"),P=0;N.addEventListener("change",()=>{if(N.value){if(N.value===_.element){G.innerHTML=`<b class="ok">${se(Le(B.light.right,{element:Vt[_.element].name,nm:`${_.nm.toFixed(1)} nm`}))}</b>`,N.disabled=!0;return}if(P++,P>=Cr){N.value=_.element,N.disabled=!0,G.innerHTML=`<b class="no">${se(B.tries.revealed)}</b> ${se(Le(B.light.right,{element:Vt[_.element].name,nm:`${_.nm.toFixed(1)} nm`}))}`;return}G.textContent=`${Le(B.light.wrong,{element:Vt[N.value].name})} ${Le(B.tries.tries_left,{n:P})}`}}),m.appendChild(R)})}return{setRun(h){t=h,s=-1,i=null,a(),r()},update(h){if(h.beat===s)return;s=h.beat;let d=h.current,u=d.kind==="stage"?d.stage:t.lastStage.stage;u.id!==i&&(i=u.id,o(u))}}}var yx=[["m25",5,.6],["m15","supernova",.3],["m1","nebula",.5],["m60","blackhole",.6]],ga=["low","medium","high"],rf=n=>{let e=[...n].sort((t,s)=>t-s);return e.length?e[Math.floor(e.length/2)]:NaN},of=(n,e)=>{let t=[...n].sort((s,i)=>s-i);return t.length?t[Math.min(t.length-1,Math.floor(t.length*e))]:NaN},Ir=n=>Number.isFinite(n)?n.toFixed(1):"\u2013",Yl=n=>Number.isFinite(n)&&n>0?Math.round(1e3/n):"\u2013",_x=n=>new Promise(e=>setTimeout(e,n)),Jl=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function lf(n){let{renderer:e}=n,t=e.getContext(),s="",i="";try{let m=t.getExtension("WEBGL_debug_renderer_info");s=String(t.getParameter(m?m.UNMASKED_RENDERER_WEBGL:t.RENDERER)),i=String(t.getParameter(m?m.UNMASKED_VENDOR_WEBGL:t.VENDOR))}catch{s="not reported"}let a=e.capabilities,r=[],o=0,l=null,c=m=>{if(requestAnimationFrame(c),o&&!document.hidden){let _=m-o;_<500&&(r.push(_),r.length>120&&r.shift(),l&&l(_))}o=m};requestAnimationFrame(c);let h=document.createElement("section");h.className="perf",h.setAttribute("aria-labelledby","perf-title"),h.innerHTML=`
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
    </div>`,document.body.appendChild(h);let d=m=>h.querySelector("#"+m),u=d("perf-fold"),p=d("perf-body");u.addEventListener("click",()=>{let m=p.hidden;p.hidden=!m,u.textContent=m?"Hide":"Show",u.setAttribute("aria-expanded",String(m))});let v=null,y=[];function f(){let m=n.state(),_=e.domElement,C=e.info.render,R=rf(r),I=of(r,.95);return[["Frame rate",`${Yl(r.length?r.reduce((N,G)=>N+G,0)/r.length:NaN)} frames per second`],["Frame time",`median ${Ir(R)} ms \xB7 slowest 5 %: ${Ir(I)} ms`],["Graphics",`${n.tiers[m.tier].label}${m.auto?" (Auto)":""} \xB7 render scale ${m.scale.toFixed(2)}`],["Drawn",`${_.width} \xD7 ${_.height} pixels for a ${_.clientWidth} \xD7 ${_.clientHeight} view \xB7 device pixel ratio ${window.devicePixelRatio||1}`],["Per frame",`${C.calls} draw calls \xB7 ${C.triangles.toLocaleString("en-US")} triangles \xB7 ${C.points.toLocaleString("en-US")} points`],["Start check",m.benchMs?`${Ir(m.benchMs)} ms per frame (${Yl(m.benchMs)} frames per second)`:"not run (setting chosen by hand or in the address)"],["Graphics chip",`${s}${i&&!s.includes(i)?` (${i})`:""}`],["WebGL",`${a.isWebGL2?"2":"1"} \xB7 largest texture ${a.maxTextureSize} pixels \xB7 shader precision ${a.precision}`],["Device",`${navigator.hardwareConcurrency||"?"} processor threads \xB7 ${navigator.deviceMemory?navigator.deviceMemory+" GB memory":"memory not reported"} \xB7 screen ${screen.width} \xD7 ${screen.height}`]]}function g(){p.hidden||(d("perf-live").innerHTML=f().map(([m,_])=>`<dt>${Jl(m)}</dt><dd>${Jl(_)}</dd>`).join(""))}setInterval(g,500),g();function x(){if(!v)return"";let m=`<tr><th scope="col">View</th>${ga.map(C=>`<th scope="col">${Jl(n.tiers[C].label)}</th>`).join("")}</tr>`,_=y.map(C=>`<tr><th scope="row">${Jl(C)}</th>${ga.map(R=>{let I=v[R]&&v[R][C];return`<td>${I?`${Ir(I.med)} ms <span class="muted">(${Yl(I.med)} per second)</span>`:"\u2013"}</td>`}).join("")}</tr>`).join("");return`<table class="perf-table"><caption class="small">Median time per frame in each view</caption><thead>${m}</thead><tbody>${_}</tbody></table>
      <p class="small muted">A display that refreshes 60 times a second never shows a frame faster than 16.7 ms, so a setting at that figure has time to spare. The tool lowers its setting by itself in Auto when it stays below 30 frames per second.</p>`}function w(){let m=n.state(),_=[`${n.title}: device check, ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC`,location.href,navigator.userAgent,""];for(let[C,R]of f())_.push(`${C}: ${R}`);if(v){_.push("","Median time per frame (frames per second)"),_.push(["View".padEnd(34),...ga.map(C=>n.tiers[C].label.padEnd(16))].join(""));for(let C of y)_.push([C.padEnd(34),...ga.map(R=>{let I=v[R]&&v[R][C];return(I?`${Ir(I.med)} ms (${Yl(I.med)})`:"\u2013").padEnd(16)})].join(""));_.push(`Afterwards: ${n.tiers[m.tier].label}${m.auto?" (Auto)":""}`)}return _.join(`
`)}function S(m,_){return new Promise(C=>{let R=[],I=performance.now(),N=()=>{l=null,clearTimeout(G),C(R)},G=setTimeout(N,_);l=P=>{performance.now()-I>0&&R.push(P),R.length>=m&&N()}})}let M=!1;async function A(m={}){if(M||n.busy())return null;let _=m.frames||60,C=m.settle||500,R=m.limit||6e3;M=!0;let I=d("perf-test"),N=d("perf-status");I.disabled=!0,v={};let G=n.begin(),P=yx.map(([J,X,D])=>n.makePose(J,X,D));y=P.map(J=>J.label);let z=0;try{for(let J of ga){n.setTier(J),v[J]={};for(let X=0;X<P.length;X++){z++,N.textContent=`Timing ${n.tiers[J].label}: ${y[X]} (${z} of ${ga.length*P.length})\u2026`,n.pose(P[X]),await _x(X===0?C*2:C);let D=await S(_,R);v[J][y[X]]={med:rf(D),p95:of(D,.95),n:D.length}}}}finally{n.pose(null),G(),M=!1,I.disabled=!1}return d("perf-results").innerHTML=x(),d("perf-text").value=w(),N.textContent="Done. The table is below; the setting is back to what it was.",v}return d("perf-test").addEventListener("click",()=>A()),d("perf-copy").addEventListener("click",async()=>{let m=w(),_=d("perf-text");_.value=m;let C=d("perf-status");try{await navigator.clipboard.writeText(m),C.textContent="Copied. Paste it into an email or a document."}catch{_.closest("details").open=!0,_.focus(),_.select(),C.textContent="This browser would not copy it. The text below is selected: copy it with the keyboard or the menu."}}),{runTest:A,reportText:w,get results(){return v}}}var Kl=()=>Se.sun_surface_temperature.value,ya=(n,e)=>n*n*(e/Kl())**4,Lr=n=>n.stages.map(e=>({id:e.id,t:e.surface_temperature.value,r:e.radius.value,l:ya(e.radius.value,e.surface_temperature.value)})),va=400,us=300,ni=66,Pr=12,ti=12,si=46,Vu=[Math.log10(4e5),Math.log10(2500)],jl=[Math.log10(.3),Math.log10(3e6)],xn=n=>ni+(Vu[0]-Math.log10(n))/(Vu[0]-Vu[1])*(va-ni-Pr),fn=n=>us-si-(Math.log10(n)-jl[0])/(jl[1]-jl[0])*(us-ti-si),xx=(n,e)=>n>=ni-.5&&n<=va-Pr+.5&&e>=ti-.5&&e<=us-si+.5,Nr=n=>n>=100?Pn(Number(n.toPrecision(2))):Fe(Number(n.toPrecision(2))),uf=n=>Le(B.hr.times_sun,{n:Nr(n)}),Dr=n=>`${Pn(n,{sig:ha(n)})} K`,hf=n=>`${Fe(n)} ${n===1?"solar radius":"solar radii"}`,rn=n=>n.toFixed(1),ei=(n,e,t,s,i="")=>`<text x="${rn(n)}" y="${rn(e)}" class="${s}"${i}>${se(t)}</text>`,cf=n=>n.map(e=>`${rn(xn(e.t))},${rn(fn(e.l))}`).join(" ");function df({mine:n=null,clip:e="hr-clip",label:t=""}={}){let s=[];s.push(`<svg viewBox="0 0 ${va} ${us}" class="hr-svg" role="img" aria-label="${se(t)}">`),s.push(`<defs><clipPath id="${e}"><rect x="${ni}" y="${ti}" width="${va-ni-Pr}" height="${us-ti-si}"/></clipPath></defs>`);for(let a of[3e3,5e3,1e4,3e4,1e5,3e5])s.push(`<line x1="${rn(xn(a))}" x2="${rn(xn(a))}" y1="${ti}" y2="${us-si}" class="hr-grid"/>`),s.push(ei(xn(a),us-si+16,a>=1e5?`${a/1e3},000`:Pn(a),"hr-tick",' text-anchor="middle"'));for(let a=0;a<=6;a++){let r=10**a;s.push(`<line x1="${ni}" x2="${va-Pr}" y1="${rn(fn(r))}" y2="${rn(fn(r))}" class="hr-grid"/>`),s.push(ei(ni-6,fn(r)+4,a===6?"1 million":Pn(r),"hr-tick",' text-anchor="end"'))}s.push(ei((ni+va-Pr)/2,us-8,B.hr.x,"hr-axis",' text-anchor="middle"')),s.push(ei(13,(ti+us-si)/2,B.hr.y,"hr-axis",` text-anchor="middle" transform="rotate(-90 13 ${(ti+us-si)/2})"`)),s.push(`<g clip-path="url(#${e})">`);for(let a of[.1,1,10,100,1e3]){s.push(`<line x1="${rn(xn(4e5))}" y1="${rn(fn(ya(a,4e5)))}" x2="${rn(xn(2500))}" y2="${rn(fn(ya(a,2500)))}" class="hr-radius"/>`);let r=2500,o=ya(a,r);fn(o)<ti+10&&(o=10**(jl[1]-.12),r=Kl()*(o/(a*a))**.25);let l=xn(r),c=fn(o);xx(l,c)&&s.push(ei(l-4,c+12,a===1?B.hr.radius_line_one:Le(B.hr.radius_line,{r:Fe(a)}),"hr-radius-label",' text-anchor="end"'))}let i=pn.map(a=>Lr(a)[0]).sort((a,r)=>r.t-a.t);s.push(`<polyline points="${cf(i)}" class="hr-ms"/>`),s.push(ei(xn(i[0].t)+8,fn(i[0].l)-8,B.hr.main_sequence,"hr-ms-label"));for(let a of[...pn.filter(r=>r.id!==n),...pn.filter(r=>r.id===n)]){let r=Lr(a);s.push(`<g class="hr-track${a.id===n?" on":""}" data-star="${a.id}"><polyline points="${cf(r)}"/>`);for(let o of r)s.push(`<circle cx="${rn(xn(o.t))}" cy="${rn(fn(o.l))}" r="2"/>`);s.push(`${ei(xn(r[0].t)-6,fn(r[0].l)+4,Fe(a.mass_solar),"hr-mass",' text-anchor="end"')}</g>`)}return s.push(`<circle cx="${rn(xn(Kl()))}" cy="${rn(fn(1))}" r="4" class="hr-sun"/>`),s.push(ei(xn(Kl())+7,fn(1)+14,B.hr.sun,"hr-sun-label")),s.push('<circle r="9" class="hr-ring" opacity="0"/><circle r="5" class="hr-dot" opacity="0"/>'),s.push("</g></svg>"),s.join("")}function pf(n){n.innerHTML=`<section class="hr">
    <h3 class="card-label">${se(B.hr.title)}</h3>
    <p class="small">${se(B.hr.intro)}</p>
    <div class="chart plot" id="hr-chart"></div>
    <p class="small muted">${se(B.hr.others)}</p>
    <p class="small">${se(B.hr.how)}</p>
    <div class="formula">${_n("luminosity")}</div>
    <p class="small muted" id="hr-gone" hidden>${se(B.hr.gone)}</p>
    <table class="hr-table"><caption class="small">${se(B.hr.table_caption)}</caption>
      <thead><tr><th scope="col">${se(B.hr.col_stage)}</th><th scope="col">${se(B.hr.col_temp)}</th><th scope="col">${se(B.hr.col_lum)}</th><th scope="col">${se(B.hr.col_radius)}</th></tr></thead>
      <tbody id="hr-rows"></tbody></table>
  </section>`;let e=n.querySelector("#hr-chart"),t=null,s=null,i=null,a=null,r="",o=-1;function l(){e.innerHTML=df({mine:a?a.star.id:null,clip:"hr-clip"}),t=e.querySelector("svg"),i=t.querySelector(".hr-ring"),s=t.querySelector(".hr-dot"),r=""}function c(h){if(!a)return;let d=a.star,u=Lr(d),p=d.stages[d.stages.length-1],v=Le(B.hr.description,{mass:d.label,t0:Dr(u[0].t),l0:Nr(u[0].l),last:B.stages[p.id].name.toLowerCase(),t1:Dr(u[u.length-1].t),l1:Nr(u[u.length-1].l)}),y=h&&h.current;if(y&&y.kind==="stage"){let f=u[y.stageIndex];v+=" "+Le(B.hr.description_now,{stage:y.name.toLowerCase(),t:Dr(f.t),l:Nr(f.l)})}t.setAttribute("aria-label",v)}return{setRun(h){a=h,l();let d=Lr(a.star);n.querySelector("#hr-rows").innerHTML=a.star.stages.map((u,p)=>`<tr><th scope="row">${se(B.stages[u.id].name)}</th><td>${se(Dr(d[p].t))}</td><td>${se(uf(d[p].l))}</td><td>${se(hf(u.radius.value))}</td></tr>`).join(""),o=-1,c(null)},update(h,d){if(!a||!t)return;d&&d.beat!==o&&(o=d.beat,c(d));let u=d&&d.current,p=!!h&&h.starVisible&&u&&(u.kind==="stage"||u.kind==="collapse");if(n.querySelector("#hr-gone").hidden=p||!u||u.kind==="stage",!p){r!=="off"&&(s.setAttribute("opacity",0),i.setAttribute("opacity",0),r="off");return}let v=h.starRadius/Se.solar_radius.value,y=ya(v,h.temp),f=xn(h.temp).toFixed(1),g=fn(y).toFixed(1),x=`${f},${g}`;if(x!==r){r=x;for(let w of[s,i])w.setAttribute("cx",f),w.setAttribute("cy",g),w.setAttribute("opacity",1)}}}}var Be=n=>document.getElementById(n),Ii=new URLSearchParams(location.search),bf=Object.keys(Ln.modes),Pt=bf.includes(Ii.get("mode"))?Ii.get("mode"):null,Kn=pn.some(n=>n.id===Ii.get("star"))?Ii.get("star"):pn[0].id;Ep(Ii.get("review")==="1");var ai=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};ai.addEventListener&&ai.addEventListener("change",()=>{_e&&(_e.reduceMotion=ai.matches)});var bx=n=>n.length<2?n.join(""):`${n.slice(0,-1).join(", ")} and ${n[n.length-1]}`,Gr={get(n,e){try{let t=localStorage.getItem(n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}},Sf="s2bh.prefs",Mf="s2bh.progress",wt=Object.assign({pause:!0,sound:!1,tier:"auto"},Gr.get(Sf,{})),Ta=Object.assign({elements:[],nuclear:[],genchem:[]},Gr.get(Mf,{})),th=()=>Gr.set(Sf,wt),Sx=()=>Gr.set(Mf,Ta);if(document.fonts&&document.fonts.load)for(let n of['400 16px "Barlow Semi Condensed"','500 16px "Barlow Semi Condensed"','600 16px "Barlow Semi Condensed"','400 16px "IBM Plex Mono"','500 16px "IBM Plex Mono"',"16px KaTeX_Main","italic 16px KaTeX_Math","16px KaTeX_Size1","16px KaTeX_Size2"])document.fonts.load(n).catch(()=>{});document.title=Ln.title;for(let n of document.querySelectorAll("[data-title]"))n.textContent=Ln.title;if(!cp())throw document.body.classList.add("no-webgl"),Be("nowebgl").hidden=!1,new Error("WebGL is not available");var Mx=Be("gl"),ln=Be("viewport"),ri=up(Mx),nh=Ii.get("perf")==="1";ri.info.autoReset=!nh;var on=yp(ri),Rs=on.camera,On="medium",Bn=!0,Ri=1;function zn(n){On=n,Ri=nn[n].scale,on.setTier(nn[n]),Aa(),oi()}function Aa(){let n=Math.max(1,ln.clientWidth),e=Math.max(1,ln.clientHeight),t=nn[On];ri.setPixelRatio(Math.min(window.devicePixelRatio||1,t.maxDpr)*Ri),ri.setSize(n,e,!1),on.resize(n,e,ri.getPixelRatio()),Rs.aspect=n/e,Rs.fov=Math.max(40,Jn.radToDeg(2*Math.atan(Math.tan(Jn.degToRad(26))/Rs.aspect))),Rs.updateProjectionMatrix()}new ResizeObserver(()=>Aa()).observe(ln);var Ps="";function oi(){for(let n of document.querySelectorAll(".tierbar")){if(!n.childElementCount)for(let e of["auto","high","medium","low"]){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.tier=e,t.textContent=e==="auto"?"Auto":nn[e].label,t.addEventListener("click",()=>wx(e)),n.appendChild(t)}n.querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.tier===(Bn?"auto":On))))}for(let n of document.querySelectorAll(".tier-status"))n.textContent=Ps}function wx(n){if(wt.tier=n,th(),n==="auto"){Bn=!0,zn("medium"),Tf(!1);return}Bn=!1,zn(n),Ps=`Graphics: ${nn[n].label} (chosen by hand)`,oi()}var Or=[],Sa=!1,wf=0,ec=n=>new Promise(e=>setTimeout(e,n));async function Gu(n){Or.length=0,Sa=!0;let e=performance.now();for(;Or.length<n;){if(performance.now()-e>Js.timeout){if(Sa=!1,Or.length<15)return null;break}await ec(50)}Sa=!1;let t=[...Or].sort((s,i)=>s-i);return t[Math.floor(t.length*.5)]*.5+t.reduce((s,i)=>s+i,0)/t.length*.5}async function Tf(n){Yu(!1),Ps="Checking graphics\u2026",oi(),await ec(n?700:300);let e=await Gu(Js.frames);if(e!==null&&Bn){if(e<Js.fast){zn("high"),await ec(600);let t=await Gu(Js.frames);t===null||t>Js.keepHigh?zn("medium"):e=t}else if(e>Js.slow){zn("low"),await ec(600);let t=await Gu(Js.frames);t!==null&&(e=t)}}wf=e||0,Ps=e===null?`Graphics: ${nn[On].label} (could not measure the frame rate)`:`Graphics: ${nn[On].label} (${Math.round(1e3/e)} frames per second measured)`,oi(),Yu(!0)}var sh=Be("start");function Tx(){let n=Be("start-modes");n.innerHTML=bf.map(t=>{let s=Ln.modes[t],i=Es.filter(r=>Ta[t].includes(r.id)).length,a=Ln.features.completion_code?` \xB7 ${s.extra_credit_points} ${s.extra_credit_points===1?"point":"points"} of extra credit`:"";return`<div class="mode-card${Pt===t?" chosen":""}">
      <button type="button" class="btn mode-btn${!Pt||Pt===t?" primary":""}" data-mode="${t}" disabled><span class="mode-name">${se(s.label)}</span><span class="mode-for">${se(s.for)}</span></button>
      <p class="small muted">${i} of ${Es.length} stars finished${a} \xB7 <a href="prelab/?mode=${t}">Pre-lab for this mode</a></p>
      ${zr.enabled&&zr.allDone(t)?`<button type="button" class="btn small-btn" data-code="${t}">Get your completion code</button>`:""}
    </div>`}).join(""),n.querySelectorAll(".mode-btn").forEach(t=>t.addEventListener("click",()=>ih(t.dataset.mode,Kn))),n.querySelectorAll("[data-code]").forEach(t=>t.addEventListener("click",()=>zr.open(t.dataset.code)));let e=Be("start-stars");e.innerHTML=pn.map(t=>`<button type="button" class="chip" data-star="${t.id}" aria-pressed="${t.id===Kn}">${se(t.label)} <small>${se(t.like)}${t.optional?" \xB7 extra":""}</small></button>`).join(""),e.querySelectorAll("button").forEach(t=>t.addEventListener("click",()=>{Kn=t.dataset.star,e.querySelectorAll("button").forEach(s=>s.setAttribute("aria-pressed",String(s===t)))})),Be("start-prelab").href=Pt?`prelab/?mode=${Pt}`:"prelab/"}var Ax=!1;function Yu(n){if(Ax=n,document.querySelectorAll(".mode-btn").forEach(e=>{e.disabled=!n;let t=e.querySelector(".mode-name");t.textContent=n?Ln.modes[e.dataset.mode].label:"Checking graphics\u2026"}),n&&Pt){let e=document.querySelector(`.mode-btn[data-mode="${Pt}"]`);e&&sh.contains(document.activeElement)===!1&&e.focus({preventScroll:!0})}}var mt=null,_e=null,Yt=null,Br=null,Ju=null,Af=jp(Be("timeline"),{onPick:n=>{_e.goto(n,0),_e.playing=!0,Dn()}}),Sn=ef(),zr=sf({progress:Ta,store:Gr});function ih(n,e){Pt=n,Kn=e;let t=new URL(location.href);t.searchParams.set("mode",Pt),t.searchParams.set("star",Kn),history.replaceState(null,"",t),mt=ku(Kn,Pt),_e=new Er(mt),_e.pauseAtEquations=wt.pause,_e.reduceMotion=ai.matches,_e.onHold=Ex,_e.onBeatChange=()=>{Yt&&Yt.beatChanged(),Sn.beat(_e.current.kind)},Yt||(Yt=Kp({mode:Pt,onGoto:Rx,onChange:Cx,reachedEnd:()=>!!mt&&Ma>=mt.beats.length-1}),Pt==="genchem"&&(Br=af({host:Be("panel-energy"),light:Be("panel-light")})),Ju=pf(Be("panel-hr"))),Yt.setRun(mt,_e),Br&&Br.setRun(mt),Ju.setRun(mt),Af.build(mt),document.body.classList.remove("starting"),sh.hidden=!0,Be("mode-label").textContent=Ln.modes[Pt].label,Be("prelab-link").href=`prelab/?mode=${Pt}`,document.querySelectorAll("#star-pick button").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.star===Kn))),Ma=0,xa="",ju="",Qu="",_e.playing=!0,Dn(),Aa(),Be("btn-play").focus({preventScroll:!0})}var Ma=0,ff=-1,rc="pointer";window.addEventListener("keydown",()=>{rc="key"},!0);window.addEventListener("pointerdown",()=>{rc="pointer"},!0);function Ex(n){Dn(),Sn.hold(),rc==="key"&&n.needs&&(document.activeElement===Be("btn-play")||document.activeElement===document.body)&&setTimeout(()=>Yt.focusAnswer(),30)}function Cx(n,e){e.done&&n.needs?(Sn[e.revealed?"reveal":"right"](),_e.held&&_e.item===n&&rc==="key"&&setTimeout(()=>(document.querySelector("#eq-now .after-actions button")||Be("btn-play")).focus({preventScroll:!0}),60)):n.needs&&e.tries&&Sn.wrong(),Ef(),Dn()}function Rx(n){_e.gotoItem(n),Yt.showItem(n),Dn()}function Ef(){if(!mt)return;let n=mt.beats.length-1;if(Ma<n||!Yt.allDone()){zr.note(mt,!1);return}let e=Ta[Pt];e.includes(Kn)||(e.push(Kn),Sx()),zr.note(mt,!0,Pt)}var Hr=Be("btn-play"),Cf=' <button type="button" class="linkbtn narrow-only" data-goto-now>Go to the card</button>',Ix="Paused on a new item. Work it in the panel card marked <b>Now</b>, then press <b>Continue</b>."+Cf,Px="Answer the card marked <b>Now</b> to go on. After three tries the worked answer is shown."+Cf;document.addEventListener("click",n=>{if(!n.target.closest("[data-goto-now]"))return;Yt.showTab("eq");let e=document.querySelector("#eq-now .card");if(e){e.scrollIntoView({block:"start",behavior:ai.matches?"auto":"smooth"});let t=e.querySelector("input:not([readonly]), .opt:not([disabled])");t&&t.focus({preventScroll:!0})}});var sc=!1;function Rf(){if(_e){if(_e.playing){_e.playing=!1,Dn();return}if(_e.held&&!Yt.currentDone()){sc=!0,Yt.focusAnswer(),Dn();return}sc=!1,!(_e.p>=1&&_e.beat===mt.beats.length-1)&&(_e.held=!1,_e.playing=!0,Dn())}}function wa(n){_e&&(n>0?_e.next():_e.prev(),_e.playing=!0,sc=!1,Dn())}Hr.addEventListener("click",Rf);Be("btn-back").addEventListener("click",()=>wa(-1));Be("btn-fwd").addEventListener("click",()=>wa(1));Be("btn-prev-stage").addEventListener("click",()=>wa(-1));Be("btn-next-stage").addEventListener("click",()=>wa(1));Be("btn-cut").addEventListener("click",()=>{_e&&(_e.cutaway=!_e.cutaway,Dn())});function Dn(){if(!_e)return;let n=_e.held&&!_e.playing;Be("ico-play").toggleAttribute("hidden",_e.playing),Be("ico-pause").toggleAttribute("hidden",!_e.playing),Hr.classList.toggle("held",n),Hr.setAttribute("aria-label",_e.playing?"Pause":n?"Continue":"Play"),Hr.querySelector(".label").textContent=_e.playing?"Pause":n?"Continue":"Play",Be("btn-cut").setAttribute("aria-pressed",String(_e.cutaway));let e=_e.current;Be("beat-count").textContent=e.kind==="stage"?`Stage ${e.stageIndex+1} of ${mt.beats.filter(t=>t.kind==="stage").length}`:"The ending",Be("beat-name").textContent=e.name,Be("btn-holds").setAttribute("aria-pressed",String(_e.pauseAtEquations))}var If=Be("btn-holds");function Pf(){If.setAttribute("aria-pressed",String(wt.pause)),Be("ico-hold-on").toggleAttribute("hidden",!wt.pause),Be("ico-hold-off").toggleAttribute("hidden",wt.pause)}If.addEventListener("click",()=>{wt.pause=!wt.pause,th(),Pf(),_e&&(_e.pauseAtEquations=wt.pause)});Pf();Be("star-pick").innerHTML='<span class="star-pick-lbl" aria-hidden="true">Solar masses</span>'+pn.map(n=>`<button type="button" class="chip" data-star="${n.id}" aria-pressed="false" aria-label="${se(n.label)}" title="${se(Cs(n.label))}: ${se(n.like)}">${Fe(n.mass_solar)}</button>`).join("");for(let n of document.querySelectorAll("#star-pick button"))n.addEventListener("click",()=>{!Pt||mt&&n.dataset.star===Kn||mt&&mt.beats.flatMap(t=>t.items).some(t=>{let s=mt.state.get(t.key)||{};return t.needs&&(s.done||s.tries)})&&!Ta[Pt].includes(Kn)&&!window.confirm("Start this star? Your answers for the current star are not kept.")||ih(Pt,n.dataset.star)});var Ku=Be("btn-sound"),Lf=0;function Nf(){Ku.setAttribute("aria-pressed",String(wt.sound)),Ku.querySelector("span").textContent=wt.sound?"Sound on":"Sound off"}Ku.addEventListener("click",async()=>{wt.sound=!wt.sound,th(),Nf(),wt.sound&&(await Sn.enable(),Lf=performance.now()+7e3),Sn.on=wt.sound});Sn.on=!1;Nf();window.addEventListener("pointerdown",()=>{wt.sound&&!Sn.ready&&Sn.enable().then(()=>{Sn.on=wt.sound})},{once:!0});window.addEventListener("keydown",()=>{wt.sound&&!Sn.ready&&Sn.enable().then(()=>{Sn.on=wt.sound})},{once:!0});var ah=n=>{n.showModal?n.showModal():n.setAttribute("open","");let e=n.querySelector("h2");e&&(e.tabIndex=-1,e.focus({preventScroll:!0})),n.scrollTop=0;let t=n.querySelector("form");t&&(t.scrollTop=0)};Be("btn-about").addEventListener("click",()=>ah(Be("about")));Be("btn-graphics").addEventListener("click",()=>ah(Be("graphics")));Be("start-about").addEventListener("click",()=>ah(Be("about")));Gx();document.addEventListener("keydown",n=>{if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey||!_e||!sh.hidden)return;let e=n.target;e.closest&&e.closest("input, textarea, select, button, dialog, [role=tab], a, svg, .pt-grid")||(n.key===" "||n.key==="k"?(Rf(),n.preventDefault()):n.key==="n"?wa(1):n.key==="p"?wa(-1):n.key==="c"&&Be("btn-cut").click())});var bn=Be("val-pop"),tc=null;document.addEventListener("click",n=>{let e=n.target.closest(".val");if(e){Lx(e),n.preventDefault();return}!bn.hidden&&!bn.contains(n.target)&&oc(!1)});function Lx(n){let e=Lp(Number(n.dataset.vref));if(!e)return;tc=n;let t={sourced:"sourced: taken from the source named",calculated:"calculated from other values in the data","to-verify":"to verify: a typical figure waiting for a check against its source",draft:"draft: a placeholder or a first version, not yet checked"}[e.status]||e.status;bn.innerHTML=`<div class="pop-head"><b>About this value</b><button type="button" class="pop-close" aria-label="Close">\xD7</button></div>
    <p class="pop-val">${n.innerHTML.replace(/<span class="rv-mark".*?<\/span>/,"")}</p>
    <p><span class="muted">Source:</span> ${se(e.source||"not given")}</p>
    <p><span class="muted">Status:</span> ${se(t)}</p>${e.note?`<p class="muted small">${se(e.note)}</p>`:""}`,bn.hidden=!1;let s=n.getBoundingClientRect(),i=Math.min(340,window.innerWidth-24);bn.style.width=`${i}px`,bn.style.left=`${Math.max(12,Math.min(window.innerWidth-i-12,s.left))}px`;let a=s.bottom+8+bn.offsetHeight<window.innerHeight;bn.style.top=`${a?s.bottom+8:Math.max(8,s.top-bn.offsetHeight-8)}px`,bn.querySelector(".pop-close").addEventListener("click",()=>oc(!0)),bn.querySelector(".pop-close").focus()}function oc(n){bn.hidden=!0,n&&tc&&tc.focus(),tc=null}bn.addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),oc(!0))});window.addEventListener("scroll",()=>{bn.hidden||oc(!1)},!0);var Df={yaw:0,pitch:0,zoom:1},Is=new Map,Vr=0,nc=(n,e,t)=>Math.min(t,Math.max(e,n)),rh=()=>_e?_e.look:Df;ln.addEventListener("pointerdown",n=>{if(!n.target.closest("button, a, .hud-controls")&&(Is.set(n.pointerId,{x:n.clientX,y:n.clientY}),ln.setPointerCapture(n.pointerId),ln.classList.add("dragging"),Is.size===2)){let[e,t]=[...Is.values()];Vr=Math.hypot(e.x-t.x,e.y-t.y)}});ln.addEventListener("pointermove",n=>{let e=Is.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,s=n.clientY-e.y;e.x=n.clientX,e.y=n.clientY;let i=rh();if(Is.size===1)i.yaw=nc(i.yaw-t*.006,-3,3),i.pitch=nc(i.pitch+s*.004,-.8,.8);else if(Is.size===2){let[a,r]=[...Is.values()],o=Math.hypot(a.x-r.x,a.y-r.y);Vr>0&&(i.zoom=nc(i.zoom*(Vr/Math.max(o,1)),.6,1.8)),Vr=o}});var Uf=n=>{Is.delete(n.pointerId),Vr=0,Is.size||ln.classList.remove("dragging")};ln.addEventListener("pointerup",Uf);ln.addEventListener("pointercancel",Uf);ln.addEventListener("wheel",n=>{if(!_e)return;n.preventDefault();let e=rh();e.zoom=nc(e.zoom*Math.exp(n.deltaY*.0012),.6,1.8)},{passive:!1});ln.addEventListener("dblclick",()=>{let n=rh();n.yaw=0,n.pitch=0,n.zoom=1});function Wu(n,e){let t=ai.matches?0:Math.sin(e*.05)*.12,s=Math.PI/4+n.yaw+t,i=.32+n.pitch,a=5.2*n.zoom;Rs.position.set(Math.sin(s)*Math.cos(i)*a,Math.sin(i)*a,Math.cos(s)*Math.cos(i)*a),Rs.lookAt(0,0,0)}var kf=Be("labels"),$u=Be("badges"),mf=Be("scalebar"),qu=Be("flash"),ba=new Map,ic=document.createElement("div");ic.className="sun-marker";kf.appendChild(ic);var lc=document.createElementNS("http://www.w3.org/2000/svg","svg");lc.setAttribute("class","leaders");lc.setAttribute("aria-hidden","true");Be("labels").appendChild(lc);var gf="";function Nx(n){let e=n.map(t=>t.map(s=>s.toFixed(0)).join(",")).join(";");e!==gf&&(gf=e,lc.innerHTML=n.map(([t,s,i,a])=>`<circle cx="${t.toFixed(1)}" cy="${s.toFixed(1)}" r="2.6"/><polyline points="${t.toFixed(1)},${s.toFixed(1)} ${(i-10).toFixed(1)},${a.toFixed(1)} ${i.toFixed(1)},${a.toFixed(1)}"/>`).join(""))}function Ur(n,e){let t=ba.get(n);return t||(t=document.createElement("div"),t.className="tag",kf.appendChild(t),ba.set(n,t),t._text=""),t._text!==e&&(t._text=e,t.textContent=e,t._w=0),t._used=!0,t}var ii=new V;function vf(n){let e=Math.floor(Math.log10(n)),t=n/10**e;return(t>=5?5:t>=2?2:1)*10**e}var ac="";function Dx(n,e,t){let s=on.pixelsPerUnit(t),i=n.kmPerUnit/s,a=Se.solar_radius.value,r=i*120,o,l="";if(r>=a){let w=vf(r/a);r=w*a,o=`${Fe(w)} ${w===1?"solar radius":"solar radii"}`,l=` (${Pn(r)} km)`}else r=vf(r),o=`${Pn(r)} km`;let c=r/i;mf.querySelector(".bar").style.width=`${c.toFixed(1)}px`;let h=o+l;h!==ac&&(ac=h,mf.querySelector(".lbl").textContent=h,Yt&&Yt.setScale(`bar = ${h}`));let d=[];if(n.zoom){let w=n.zoom.factor,S=w>1,M=S?w:1/w,A=M>=1e6?Pn(Number(M.toPrecision(2))):Fe(Number(M.toPrecision(2)));d.push(`<span class="badge zoom">${se(Le(S?B.view.zoom_in:B.view.zoom_out,{factor:"\xD7"+A}))}</span>`)}n.notToScale&&d.push(`<span class="badge">${se(B.view.not_to_scale)}</span>`),n.illustration&&d.push(`<span class="badge">${se(B.view.illustration)}</span>`),performance.now()<Lf&&d.push(`<span class="badge">${se(B.view.sound_note)}</span>`);let u=d.join("");$u._html!==u&&($u._html=u,$u.innerHTML=u);let p=Math.round(n.flash*100)/100;qu._f!==p&&(qu._f=p,qu.style.opacity=String(p));for(let w of ba.values())w._used=!1,w._fixed=null;let v=[];if(mt&&n.cut>.5&&n.layers&&n.layers.length&&n.starVisible){let w=[];n.layers.forEach((A,m)=>{if(A.outer<.02)return;let _=A.role==="envelope"?A.fuel==="He"?B.view.layer_envelope_he:B.view.layer_envelope:A.role==="iron"?B.view.layer_iron:Le(A.role==="core"?B.view.layer_core:B.view.layer_shell,{fuel:Cs(Fn(A.fuel))}),C=on.project(on.layerAnchor(m,A.inner,A.outer,ii),e,t);C&&w.push({key:"layer"+m,name:_,anchor:C,order:A.role==="iron"?1e3:m})}),w.sort((A,m)=>A.order-m.order);let S=on.project(on.starCenter(ii),e,t),M=n.starRadius/n.kmPerUnit*s;if(S&&e>=520){let A=w.map(I=>{let N=Ur(I.key,I.name);return N._w||(N._w=N.offsetWidth,N._h=N.offsetHeight),N}),m=Math.max(...A.map(I=>I._w)),_=(A[0]?A[0]._h:24)+5,C=S.x+M*.98+26;C+m>e-8&&(C=Math.max(8,e-m-8));let R=S.y-(w.length-1)*_/2;R=Math.max(52,Math.min(t-70-w.length*_,R)),w.forEach((I,N)=>{let G=A[N];G._fixed={x:C,y:R+N*_},v.push([I.anchor.x,I.anchor.y,C,R+N*_+G._h/2])})}else w.forEach(A=>{let m=Ur(A.key,A.name);m._x=A.anchor.x,m._y=A.anchor.y})}Nx(v);let y=n.layout,f=!1;if(mt&&y&&y.sun!==null&&n.starVisible){let w=on.project(on.sunCenter(ii),e,t);if(w){let S=Ur("sun",y.sunDraw?B.view.sun_label:B.view.sun_tiny_label);S.classList.add("sun-tag"),S._w||(S._w=S.offsetWidth,S._h=S.offsetHeight);let M=y.sunDraw?y.sunR*s:7;S._fixed={x:Math.max(6,Math.min(e-S._w-6,w.x-S._w/2)),y:Math.max(56,w.y-M-10-S._h)},y.sunDraw||(f=!0,ic.style.transform=`translate(${(w.x-7).toFixed(1)}px, ${(w.y-7).toFixed(1)}px)`)}}if(ic.style.opacity=f?"1":"0",n.earthLabel){ii.set(1,0,0).applyQuaternion(Rs.quaternion).multiplyScalar(n.earthOffset/n.kmPerUnit),ii.addScaledVector(new V(0,1,0).applyQuaternion(Rs.quaternion),n.earthRadius/n.kmPerUnit*1.25);let w=on.project(ii,e,t);if(w){let S=Ur("earth",B.view.earth_label);S._x=w.x,S._y=w.y-6}}if(n.remnant&&n.remnantAlpha>.5&&mt){let w=n.remnant==="wd"?B.endings.whitedwarf.name:B.endings.neutronstar.name;ii.set(0,1,0).applyQuaternion(Rs.quaternion).multiplyScalar(n.remnantRadius/n.kmPerUnit*1.6+.12);let S=on.project(ii,e,t);if(S){let M=Ur("remnant",w);M._x=S.x,M._y=S.y-6}}let g=[];for(let w of ba.values())!w._used||!w._fixed||(g.push({x:w._fixed.x,y:w._fixed.y,w:w._w,h:w._h}),w.style.transform=`translate(${w._fixed.x.toFixed(1)}px, ${w._fixed.y.toFixed(1)}px)`,w.style.opacity="1");let x=[...ba.values()].filter(w=>w._used&&!w._fixed).sort((w,S)=>w._y-S._y);for(let w of x){w._w||(w._w=w.offsetWidth,w._h=w.offsetHeight);let S=w._x+10,M=w._y-w._h/2;S=Math.min(e-w._w-6,Math.max(6,S));for(let A=0;A<6;A++){let m=g.find(_=>S<_.x+_.w+4&&S+w._w+4>_.x&&M<_.y+_.h+2&&M+w._h+2>_.y);if(!m)break;M=m.y+m.h+3}g.push({x:S,y:M,w:w._w,h:w._h}),w.style.transform=`translate(${S.toFixed(1)}px, ${M.toFixed(1)}px)`,w.style.opacity="1"}for(let w of ba.values())w._used||(w.style.opacity="0")}var ju="",xa="",Qu="",yf=0,Ux=Be("caption"),_f=Be("view-desc"),kx=Be("view-desc-visible");function Ff(){let n=mt.star;return{remnant_mass:n.ending.remnant_mass,white_dwarf_radius:wi(n),horizon_radius:{value:Number(Qs(n).toPrecision(3)),unit:"km",status:"calculated"}}}function Fx(){let n=_e.current;if(n.kind==="stage"){let e=n.stage;return _e.captionPhase===0?Le(B.stage_caption,{stage:n.name,core_temperature:e.core_temperature,fuel:Fn(e.fuel),products:bx(e.products.map(Fn))}):`${Le(B.stage_duration,{duration:e.duration})} ${e.remark||B.stages[e.id].remark}${e.note?" "+e.note:""}`}return Le(_e.caption,Ff())}function Ox(n){let e=_e.current,t=mt.star,s=n.zoom?" "+Le(n.zoom.factor>1?B.view.zoom_in:B.view.zoom_out,{factor:"\xD7"+Fe(Number((n.zoom.factor>1?n.zoom.factor:1/n.zoom.factor).toPrecision(2)))})+".":"",i;if(e.kind==="stage"||e.kind==="collapse"){let a=e.kind==="stage"?e.stage:mt.lastStage.stage;i=Le(B.view.star,{mass:t.label,stage:e.kind==="stage"?e.name:B.endings.collapse.name,color:Dp(a.surface_temperature.value),radius:a.radius}),n.cut>.5&&(i+=" "+Le(B.view.cutaway,{layers:n.layers.map(r=>r.role==="envelope"?r.fuel==="He"?B.view.layer_envelope_he:B.view.layer_envelope:r.role==="iron"?B.view.layer_iron:Le(r.role==="core"?B.view.layer_core:B.view.layer_shell,{fuel:Fn(r.fuel)})).join("; ")})),e.kind==="collapse"&&(i+=" "+B.view.collapse),n.layout&&e.kind==="stage"&&n.layout.sunOn&&(i+=" "+(a.radius.value<1?B.view.sun_bigger:Le(n.layout.sunDraw?B.view.sun:B.view.sun_tiny,{ratio:Fe(a.radius.value)})))}else i=Le(B.view[n.view]||B.view.summary,{...Ff(),remnant:t.ending.remnant});return`${i}${s} Scale bar: ${ac}.`}var Bx=Ai(Se.sun_surface_temperature.value),_a=0;function zx(n,e){if(_e.current.kind!=="stage"||!n.starVisible)return;let s=ln.clientWidth,i=ln.clientHeight,a=n.cut>.5&&s>=520?190:0;_a=ai.matches?a:_a+(a-_a)*Math.min(1,e*5),Math.abs(_a-a)<.5&&(_a=a);let r=on.pixelsPerUnit(i),o=n.starRadius/n.kmPerUnit*r,l=n.starRadius/Se.solar_radius.value,c=l>=2||l<.9,h=18,d=14,u=24,p=s-2*u-_a,v=p*.94,y=c?(v-h)/(2*o*(1+1/l)):v/(2*o);c&&2*o*y/l<d&&(y=(v-h-d)/(2*o)),y=Math.max(.05,Math.min(1,y));let f=c?Math.max(d,2*o*y/l):0,g=2*o*y+(c?h+f:0),x=u+(p-g)/2,w=M=>(M-s/2)/r;n.kmPerUnit/=y;let S=Se.solar_radius.value/n.kmPerUnit;n.layout={main:w(x+(c?f+h:0)+o*y),sun:c?w(x+f/2):null,sunR:S,sunDraw:2*S*r>=3,sunRgb:Bx,sunOn:c}}var eh=performance.now(),kr=0,Ql=0,Zu=0,xf=60,Fr=0;function Hx(n){if(Ql+=n,Zu++,Ql>.5&&(xf=Zu/Ql,Ql=0,Zu=0),!Bn||!_e||!_e.playing||Sa){Fr=0;return}if(xf<vr.fps?Fr+=n:Fr=0,Fr>vr.seconds){Fr=0;let e=nn[On];Ri-vr.step>=e.minScale-1e-6?(Ri-=vr.step,Aa()):Ol.indexOf(On)>0&&(zn(Ol[Ol.indexOf(On)-1]),Ps=`Graphics: ${nn[On].label} (lowered automatically)`,oi())}}var oh={freeze:!1},Ci=null;function Of(n){requestAnimationFrame(Of);let e=Math.max(0,(n-eh)/1e3),t=Math.min(.1,e);if(eh=n,oh.freeze)return;Sa&&!document.hidden&&e<.5&&Or.push(e*1e3),kr+=t*(ai.matches?.35:1),!document.hidden&&e<.5&&Hx(e);let s;Ci?(s=Ci.frame(0),Wu(Ci.look,kr)):_e?(s=_e.frame(t),_e.beat>Ma&&(Ma=_e.beat,Ma===mt.beats.length-1&&Ef()),_e.beat!==ff&&(ff=_e.beat,Dn()),Wu(_e.look,kr),zx(s,t)):(s=Fp(),Wu(Df,kr)),on.update(t,kr,s),nh&&ri.info.reset(),on.render();let i=ln.clientWidth,a=ln.clientHeight;if(Dx(s,i,a),_e){Yt.update(),Af.update(_e.beat,_e.p);let r=_e.held&&!_e.playing,o=r?sc&&!Yt.currentDone()?Px:Ix:Fx();o!==ju&&(ju=o,Ux.innerHTML=r?o:se(o));let l=Ci?xa:Ox(s);l!==xa&&(xa=l,kx.textContent=l,yf=n);let c=`${_e.beat}|${_e.cutaway}|${s.view||""}`;c!==Qu&&!s.zoom&&!Ci&&n-yf>700&&(Qu=c,_f.textContent!==l&&(_f.textContent=l)),!_e.playing&&Hr.getAttribute("aria-label")==="Pause"&&Dn(),Sn.update(_e.current.kind,_e.p,_e.playing,_e.current.kind==="stage"?_e.current.stage.id:null),Br&&Br.update(_e),Yt.tab==="hr"&&!Ci&&Ju.update(s,_e)}else{let r=`${B.view.start} Scale bar: ${ac}.`;r!==xa&&(xa=r,Be("start-desc").textContent=r)}}Tx();document.body.classList.add("starting");Aa();var Xu=Ii.get("tier");nn[Xu]?(Bn=!1,zn(Xu),Ps=`Graphics: ${nn[Xu].label} (chosen in the address)`):nn[wt.tier]?(Bn=!1,zn(wt.tier),Ps=`Graphics: ${nn[wt.tier].label} (chosen by hand)`):zn("medium");oi();requestAnimationFrame(n=>{eh=n,Of(n)});Bn?Tf(!0):Yu(!0);oi();if("serviceWorker"in navigator&&(location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname))){let n=()=>navigator.serviceWorker.register("sw.js").catch(()=>{});document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}var Vx=nh?lf({renderer:ri,title:Ln.title,tiers:nn,state:()=>({tier:On,auto:Bn,scale:Ri,status:Ps,benchMs:wf}),busy:()=>Sa,begin(){let n={tier:On,auto:Bn,scale:Ri,playing:!!_e&&_e.playing};return Bn=!1,_e&&(_e.playing=!1),()=>{zn(n.tier),Ri=n.scale,Aa(),Bn=n.auto,_e&&(_e.playing=n.playing,Dn()),oi()}},setTier:zn,pose(n){Ci=n},makePose(n,e,t){let s=new Er(ku(n,"nuclear"));return s.goto(typeof e=="number"?e:s.beats.findIndex(i=>i.kind===e),t),s.playing=!1,s.label=`${pn.find(i=>i.id===n).label}: ${s.current.name}`,s}}):null;function Gx(){let n=new Set,e=t=>{if(Array.isArray(t))t.forEach(e);else if(t&&typeof t=="object"){typeof t.source=="string"&&t.status&&n.add(t.source);for(let s in t)s!=="source"&&e(t[s])}};e(pn),e(Se),Be("about-list").innerHTML=B.about.map(t=>`<li>${se(t)}</li>`).join(""),Be("about-sources").innerHTML=[...n].sort().map(t=>`<li>${se(t)}</li>`).join("")+`<li>Atomic masses: ${se(Sr._about.source)}</li><li>Origin of the elements: ${se(ft._about.source)} ${se(ft._about.license)}</li>`}function Wx(n){if(!Zt[n.id])return null;let e=Zl(n.id,Pt);return e?e.answer:null}Object.defineProperties(oh,Object.getOwnPropertyDescriptors({get director(){return _e},get run(){return mt},get panel(){return Yt},setTier:zn,TIERS:nn,renderer:ri,view:on,startRun:ih,get tier(){return On},get status(){return Ps},progress:Ta,answer:Wx,perf:Vx}));window.__sim=oh;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
